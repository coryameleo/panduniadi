/* The Lost Light v0.0.8: victory and live classroom standings. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const panel=$('endingScreen'),board=$('endingBoard'),confetti=$('confettiLayer'),back=$('endingBack'),again=$('endingAgain'),
 heading=$('endingHeading'),points=$('endingPoints'),title=$('endingTitle'),note=$('endingNote'),
 reopen=$('reopenEnding'),browse=$('leaderboardOpen'),summary=$('leaderboardSummary'),eyebrow=$('endingEyebrow'),
 subtitle=$('endingSubtitle'),award=$('endingAward');
let state=null,rows=[],displayMode='board',initialStandingsSeen=false,knownCompleted=new Set(),noticeTimeout=null,lastBoardSignature='';
function getLocal(){const g=window.TLLGame;return g&&g.started()?g.getState():null}
function label(s){return s>=300?'Guardian of Light':s>=200?'Light Keeper':'Brave Explorer'}
function endingStory(){return state?.endingType&&window.TLLSchoolStory?.endings?.[state.endingType]||null}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=String(text);return n}
function sorted(){
 const local=getLocal(),list=rows.slice();
 const multiplayer=window.TLLMultiplayer,uid=multiplayer?.uid;
 // My own state is authoritative on my device while Firebase catches up.
 // Do not display a stale Quest 03 entry next to a completed 15/15 ending.
 if(local){
  const own={uid:uid&&multiplayer?.ready?uid:'local',name:local.name,
   score:Math.max(0,Number(local.lp)||0),progress:Number(local.progress)||0,
   finished:!!local.finished,finishedAt:0,localPending:!!(multiplayer?.ready&&!multiplayer.standingSynced)};
  const index=list.findIndex(r=>r.uid===own.uid);
  if(index>=0)list[index]={...list[index],...own};
  else list.push(own)
 }
 return list.sort((a,b)=>b.score-a.score||Number(b.finished)-Number(a.finished)||a.finishedAt-b.finishedAt||a.name.localeCompare(b.name))
}
function paint(){
 const local=getLocal();
 const victory=displayMode==='victory'&&state;
 heading.textContent=victory?'SELAMAT, '+state.name+'!':'HALL OF LIGHT';
 eyebrow.textContent=victory?'THE LOST LIGHT · ADVENTURE COMPLETE':'THE LOST LIGHT · CLASSROOM LEADERBOARD';
 subtitle.textContent=victory?(endingStory()?.story||'Kamu telah menemukan cahaya dalam dirimu dan membantu SMAN 1 Cilegon.'):'Pantau progres teman-teman dalam satu room. Ranking dapat berubah selama petualangan.';
 award.classList.toggle('hidden',!victory);again.classList.toggle('hidden',!victory);
 if(victory){points.textContent=state.lp+' Light Points';title.textContent=endingStory()?.title||label(state.lp);eyebrow.textContent=endingStory()?'THE LOST LIGHT · '+endingStory().subtitle.toUpperCase():'THE LOST LIGHT · ADVENTURE COMPLETE'}
 const online=window.TLLMultiplayer&&window.TLLMultiplayer.ready;
 const ranks=sorted(),finished=ranks.filter(x=>x.finished).length;
 summary.textContent=finished+' selesai · '+ranks.length+' peserta tercatat';
 const sync=window.TLLMultiplayer;
 note.textContent=!online?'Belum tergabung ke room online. Ini hasil lokal perangkatmu.':
 sync?.syncError?'⚠ Skor lokalmu belum tersimpan di Firebase: '+sync.syncError+' · Periksa koneksi dan Firebase Rules.':
 sync?.standingSynced?'Skor dan progresmu telah dikirim ke room. Siswa offline tetap tercantum.':
 'Skor lokalmu ditampilkan sementara. Sedang menunggu konfirmasi sinkronisasi Firebase.';
 const nextBoardSignature=JSON.stringify(ranks.map(r=>[r.uid,r.name,r.score,r.progress,r.finished,r.localPending]));
 if(nextBoardSignature===lastBoardSignature)return;
 lastBoardSignature=nextBoardSignature;
 board.replaceChildren();
 if(!ranks.length){board.append(el('p','ending-muted','Belum ada peserta. Bergabung ke room agar leaderboard muncul.'));return}
 const myUid=window.TLLMultiplayer&&window.TLLMultiplayer.uid;
 ranks.slice(0,40).forEach((r,i)=>{
  const item=el('div','ending-rank');item.append(el('span','ending-position',i===0?'🥇':i===1?'🥈':i===2?'🥉':'#'+(i+1)));
  const who=el('div','ending-player');who.append(el('strong','',r.name+(r.uid===myUid||r.uid==='local'?' (kamu)':'')));
  who.append(el('small','ending-muted',(r.finished?'✓ Quest selesai':('Quest '+r.progress+'/15 · Dalam proses'))+(r.localPending?' · ⏳ sinkronisasi':'') ));
  item.append(who);item.append(el('strong','ending-score',r.score+' LP'));board.append(item)
 });
 if(online&&local&&!ranks.some(r=>r.uid===myUid)){board.append(el('p','ending-muted','Datamu sedang disinkronkan. Periksa koneksi room jika belum muncul.'))}
}
function burst(){
 confetti.replaceChildren();if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const colors=['#e8c575','#83bb8f','#be83c3','#f5a77d','#87b3df'];
 for(let i=0;i<95;i++){const p=el('span','confetti-piece');p.style.left=Math.random()*100+'%';p.style.background=colors[i%colors.length];p.style.animationDelay=Math.random()*.9+'s';p.style.animationDuration=(2.3+Math.random()*2.3)+'s';p.style.setProperty('--drift',(Math.random()*230-115)+'px');confetti.append(p)}
}
function show(data){
 if(data)state={name:String(data.name||'Petualang'),lp:Math.max(0,Number(data.lp)||0),endingType:typeof data.endingType==='string'?data.endingType:null};
 displayMode=state?'victory':'board';
 panel.classList.remove('hidden');if(state)reopen.classList.remove('hidden');
 paint();if(state)burst();else confetti.replaceChildren();
}
function showBoard(){displayMode='board';panel.classList.remove('hidden');confetti.replaceChildren();paint()}
function finish(detail){state={name:String(detail.name||'Petualang'),lp:Math.max(0,Number(detail.lp)||0),endingType:typeof detail.endingType==='string'?detail.endingType:null};reopen.classList.remove('hidden');if(window.TLLMultiplayer&&window.TLLMultiplayer.submitResult)window.TLLMultiplayer.submitResult(state)}
back.onclick=()=>panel.classList.add('hidden');
again.onclick=()=>{if(state)show(state)};
reopen.onclick=()=>show();
browse.onclick=showBoard;
window.addEventListener('tll:completed',e=>finish(e.detail||{}));
window.addEventListener('tll:standing-sync',()=>{if(!panel.classList.contains('hidden'))paint()});
window.addEventListener('tll:leaderboard',e=>{
 const next=Array.isArray(e.detail)?e.detail:[];
 if(initialStandingsSeen){
  const mine=window.TLLMultiplayer&&window.TLLMultiplayer.uid;
  const newlyFinished=next.find(p=>p.finished&&p.uid!==mine&&!knownCompleted.has(p.uid));
  if(newlyFinished){
   let toast=document.getElementById('roomAchievementToast');
   if(!toast){toast=el('div','room-toast');toast.id='roomAchievementToast';toast.setAttribute('role','status');document.body.append(toast)}
   toast.textContent='🏆 '+newlyFinished.name+' menyelesaikan petualangan!';
   toast.classList.add('visible');if(noticeTimeout)clearTimeout(noticeTimeout);
   noticeTimeout=setTimeout(()=>toast.classList.remove('visible'),4500)
  }
 }
 rows=next;knownCompleted=new Set(next.filter(p=>p.finished).map(p=>p.uid));initialStandingsSeen=true;
 if(!panel.classList.contains('hidden'))paint();
 const count=rows.filter(p=>p.finished).length;
 browse.textContent='🏆 Leaderboard'+(count?' ('+count+' selesai)':'')
});
window.TLLEnding={show,showBoard,finish};
})();