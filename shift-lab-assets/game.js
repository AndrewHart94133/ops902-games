(()=>{'use strict';
const cfg=JSON.parse(document.querySelector('#scenario').textContent),q=id=>document.getElementById(id),mk=(tag,text,cl)=>{const e=document.createElement(tag);if(cl)e.className=cl;if(text)e.textContent=text;return e};
const names={scope:'Plan the pull',measure:'Get the number',check:'Check the claim',detour:'Side work'}, essentials=['scope','measure','check'],BUDGET=6;
let round,used,left,score,done,order,feedback;
const current=()=>cfg.rounds[round];
function drawOrder(){order=current().moves.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}
function start(reset){if(reset){round=0;score=0}used=[];left=BUDGET;done=false;feedback='Pick work for your crew. You need three evidence slips before you sign off.';drawOrder();render()}
function choose(index){const move=current().moves[index];if(done||left<move.cost||used.includes(index))return;left-=move.cost;used.push(index);const kinds=new Set(used.map(i=>current().moves[i].kind));const remaining=current().moves.filter((m,i)=>!used.includes(i)&&m.kind!=='detour').reduce((n,m)=>n+m.cost,0);feedback=essentials.every(k=>kinds.has(k))?'Evidence ready. Sign off on the shift plan.':remaining>left?'Not enough credits to finish the evidence. Reset this shift and try a different plan.':move.kind==='detour'?'That work used time but didn’t fill an evidence slot.':'Evidence added to the shift log.';render();q('status').focus()}
function closeShift(){if(done||used.length===0)return;const kinds=new Set(used.map(i=>current().moves[i].kind));const got=essentials.filter(k=>kinds.has(k)).length;const earned=got===3?(kinds.has('detour')?2:3):0;score+=earned;done=true;feedback=earned?earned+' / 3 stars. Your evidence supports a decision.':'0 / 3 stars. You signed off without enough evidence.';render();q('status').focus()}
function replay(){start(true);q('status').focus()}
function render(){const r=current(),kinds=new Set(used.map(i=>r.moves[i].kind));
q('shift').textContent=(round+1)+' / '+cfg.rounds.length;q('credits').textContent=left;q('score').textContent=score+' / '+(cfg.rounds.length*3);
q('roundname').textContent=r.name;q('mission').textContent=r.mission;q('status').textContent=feedback;
const act=q('actions');act.replaceChildren();
for(const index of order){const m=r.moves[index],b=mk('button','', 'move');b.type='button';b.disabled=done||used.includes(index)||m.cost>left;b.append(mk('span',m.label),mk('span',used.includes(index)?'Done':m.cost+' cr','chip'));b.addEventListener('click',()=>choose(index));act.append(b)}
const slips=q('slips');slips.replaceChildren(...essentials.map(k=>mk('div',(kinds.has(k)?'✓ ':'○ ')+names[k],'slip'+(kinds.has(k)?' on':''))));
const log=q('ledger');log.replaceChildren();if(!used.length)log.append(mk('p','Your evidence will appear here.','summary'));
for(const i of used){let m=r.moves[i],li=mk('p','', 'item '+m.kind);li.append(mk('b',names[m.kind]+': '),document.createTextNode(m.reveal));log.append(li)}
const reset=q('reset');reset.disabled=done||used.length===0;
const commit=q('commit');commit.textContent=done?(round+1===cfg.rounds.length?'Play again':'Next shift'):'Sign off';commit.disabled=!done&&!used.length;
q('lesson').hidden=!done;q('lessonText').textContent=cfg.takeaway;
if(done&&round+1===cfg.rounds.length)q('status').textContent=feedback+' Final score: '+score+' / '+(cfg.rounds.length*3)+'.'
}
q('title').textContent=cfg.title;document.title=cfg.title+' · '+cfg.tab;q('number').textContent='OPS 902 · '+cfg.tab+' · Behind the bar';q('setup').textContent=cfg.setup;
q('reset').addEventListener('click',()=>{start(false);q('status').focus()});q('commit').addEventListener('click',()=>{if(!done)return closeShift();if(round+1===cfg.rounds.length)return replay();round++;start(false);q('status').focus()});start(true);
})();