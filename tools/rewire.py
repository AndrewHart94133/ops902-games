import re,os,sys,shutil,subprocess
src,out,addin_id,store,storetype=sys.argv[1:6]
work='rw'; shutil.rmtree(work,ignore_errors=True); shutil.copytree(src,work)
special={'5.2':'5-2/tab-tamer/','5.4':'5-4/tab-watch/','5.5':'5-5/promo-patrol/'}
wb=open(f'{work}/xl/workbook.xml').read(); rels=open(f'{work}/xl/_rels/workbook.xml.rels').read()
rmap={}
for m in re.finditer(r'<Relationship [^>]*>',rels):
    a=dict(re.findall(r'(\w+)="([^"]*)"',m.group(0))); rmap[a['Id']]=a['Target']
n=0; log=[]
for name,rid in re.findall(r'<sheet name="([^"]+)" sheetId="\d+"[^>]*r:id="(rId\d+)"',wb):
    sp='xl/'+rmap[rid].replace('/xl/','').lstrip('/')
    srel=open(f'{work}/'+sp.replace('worksheets/','worksheets/_rels/')+'.rels').read()
    dname=re.search(r'Target="\.\./drawings/(drawing\d+\.xml)"',srel).group(1)
    dx=open(f'{work}/xl/drawings/{dname}').read(); drel=open(f'{work}/xl/drawings/_rels/{dname}.rels').read()
    frames=re.findall(r'<xdr:graphicFrame macro=""><xdr:nvGraphicFramePr><xdr:cNvPr id="\d+" name="([^"]*)".*?<we:webextensionref[^>]*r:id="(rId\d+)"',dx,re.S)
    d=name.replace('.','-')
    for fname,r in frames:
        tgt=re.search(r'Id="%s"[^>]*Target="([^"]+)"'%r,drel) or re.search(r'Target="([^"]+)"[^>]*Id="%s"'%r,drel)
        wp=os.path.normpath(os.path.join(f'{work}/xl/drawings',tgt.group(1)))
        page=(d+'/') if fname.startswith('Last Call') else (d+'/check-in/') if fname.startswith('Check-In') else (d+'/chalkboard/') if fname.startswith('Chalkboard') else (special.get(name,d+'/shift-lab/'))
        we=open(wp).read()
        we=re.sub(r'<we:reference [^>]*/>',f'<we:reference id="{addin_id}" version="1.0.0.0" store="{store}" storeType="{storetype}"/>',we)
        we=re.sub(r'<we:properties\s*/>|<we:properties>.*?</we:properties>',f'<we:properties><we:property name="page" value="&quot;{page}&quot;"/></we:properties>',we,flags=re.S)
        open(wp,'w').write(we); n+=1; log.append((name,fname,page))
assert n in (117,138,207),n
if os.path.exists(out): os.remove(out)
subprocess.check_call(['zip','-q','-X','-r',os.path.abspath(out),'[Content_Types].xml','_rels','docProps','xl'],cwd=work)
print(n,log[:3],log[-2:])
