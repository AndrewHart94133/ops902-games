(()=>{'use strict';
const cfg=JSON.parse(document.querySelector('#scenario').textContent), q=x=>document.getElementById(x),make=(t,txt,cl)=>{const n=document.createElement(t);if(txt)n.textContent=txt;if(cl)n.className=cl;return n};
let i=0,score=0,picked=-1;
const isFinal=()=>i===cfg.quiz.questions.length;
const answer=n=>{if(isFinal()||picked!==-1)return;picked=n;let item=cfg.quiz.questions[i];if(n===item.answer)score++;render();q('next').focus()};
const next=()=>{if(isFinal()){i=0;score=0;picked=-1}else if(picked!==-1){i++;picked=-1}else return;render();q('question').focus()};
function render(){
 const end=isFinal(),item=cfg.quiz.questions[i];q('card').hidden=end;
 q('question').textContent=end?'Quiz complete':item.prompt;
 q('round').textContent=end?'Final score':'Question '+(i+1)+' of '+cfg.quiz.questions.length;
 q('score').textContent=score+' / '+cfg.quiz.questions.length+' right';
 q('progress').replaceChildren(...cfg.quiz.questions.map((_,j)=>make('span','',j<=i?'filled':'')));
 q('choices').replaceChildren();
 if(!end)for(const [j,option] of item.options.entries()){
  const b=make('button','',picked===-1?'':j===item.answer?'correct':j===picked?'miss':'other');
  b.type='button';b.disabled=picked!==-1;
  b.append(make('span',String(j+1),'key'),make('span',option));b.addEventListener('click',()=>answer(j));q('choices').append(b)
 }
 q('feedback').textContent=end?(score===cfg.quiz.questions.length?'You got them all.':'Replay to practice the ideas you missed.'):(picked===-1?'Pick an answer, or press 1, 2, or 3. No timer.':(picked===item.answer?'Right. ':'Not quite. ')+item.why)
 q('next').textContent=end?'Play again':i===cfg.quiz.questions.length-1?'Show score':'Next question';q('next').hidden=!end&&picked===-1;
}
q('title').textContent=cfg.quiz.title;q('label').textContent='OPS 902 · EXERCISE '+cfg.tab;
q('next').addEventListener('click',next);
document.addEventListener('keydown',e=>{if(!e.altKey&&!e.metaKey&&!e.ctrlKey&&/^[123]$/.test(e.key)){e.preventDefault();answer(+e.key-1)}});
render();
})();