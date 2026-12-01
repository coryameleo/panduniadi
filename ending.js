/* The Lost Light — end-of-prototype celebration and live-room leaderboard. */
(function(){
'use strict';
const panel=document.getElementById('endingScreen');
const board=document.getElementById('endingBoard');
const confetti=document.getElementById('confettiLayer');
const back=document.getElementById('endingBack');
const again=document.getElementById('endingAgain');
const heading=document.getElementById('endingHeading');
const points=document.getElementById('endingPoints');
const title=document.getElementById('endingTitle');
const note=document.getElementById('endingNote');
const reopen=document.getElementById('reopenEnding');
let state=null,rows=[],celebrated=false;
function label(score){return score>=300?'Guardian of Light':score>=200?'Light Keeper':'Brave Explorer'}
function element(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=String(txt);return e}
function paint(){
if(!state)return;
heading.textContent='SELAMAT, '+state.name+'!';
points.textContent=state.lp+' Light Points';
title.textContent=label(state.lp);
const online=window.TLLMultiplayer&&window.TLLMultiplayer.ready;
note.textContent=online?'Leaderboard room ini menampilkan pemain yang sudah menyelesaikan quest prototype. Urutan dapat berubah saat teman lain selesai.':'Kamu bermain tanpa room online. Bergabung ke room untuk membandingkan hasil bersama teman.';
board.replaceChildren();
const data=online?rows.slice():[];
if(!data.length)data.push({name:state.name,score:state.lp,finishedAt:Date.now(),uid:'local'});
data.sort((a,b)=>b.score-a.score||a.finishedAt-b.finishedAt||a.name.localeCompare(b.name));
const myUid=window.TLLMultiplayer&&window.TLLMultiplayer.uid;
data.slice(0,15).forEach((row,i)=>{
const item=element('div','ending-rank');
item.append(element('span','ending-position',i===0?'🥇':i===1?'🥈':i===2?'🥉':'#'+(i+1)));
const nam=element('span','ending-player',row.name+(myUid&&row.uid===myUid?' (kamu)':''));item.append(nam);
item.append(element('strong','ending-score',row.score+' LP'));board.append(item)
});
if(online&&(!rows.length||!rows.some(p=>p.uid===myUid))){
const tip=element('p','ending-muted','Skormu sedang disinkronkan ke room.');board.append(tip)
}
}
function burst(){
confetti.replaceChildren();if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const colors=['#e8c575','#83bb8f','#be83c3','#f5a77d','#87b3df'];
for(let i=0;i<95;i++){const p=element('span','confetti-piece');p.style.left=(Math.random()*100)+'%';p.style.background=colors[i%colors.length];p.style.animationDelay=(Math.random()*.9)+'s';p.style.animationDuration=(2.3+Math.random()*2.3)+'s';p.style.setProperty('--drift',(Math.random()*230-115)+'px');confetti.append(p)}
}
function show(data){
if(data)state={name:String(data.name||'Petualang'),lp:Math.max(0,Number(data.lp)||0)};
if(!state)return;
panel.classList.remove('hidden');reopen.classList.remove('hidden');
paint();if(!celebrated){burst();celebrated=true}else burst();
}
function finish(detail){
state={name:String(detail.name||'Petualang'),lp:Math.max(0,Number(detail.lp)||0)};
reopen.classList.remove('hidden');if(window.TLLMultiplayer&&window.TLLMultiplayer.submitResult)window.TLLMultiplayer.submitResult(state);
}
back.onclick=()=>panel.classList.add('hidden');
again.onclick=()=>{celebrated=false;show()};
reopen.onclick=()=>show();
window.addEventListener('tll:completed',e=>finish(e.detail||{}));
window.addEventListener('tll:leaderboard',e=>{rows=Array.isArray(e.detail)?e.detail:[];if(!panel.classList.contains('hidden'))paint()});
window.TLLEnding={show,finish};
})();
