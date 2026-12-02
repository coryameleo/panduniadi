/* The Lost Light multiplayer v0.0.8 — live presence + persistent participant standings.
 * Prototype only: client-reported progress is NOT trusted grading data.
 */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const status=$('roomStatus'),counter=$('roomCount'),roomInput=$('roomCode'),joinButton=$('joinRoom'),
  makeButton=$('newRoom'),copyButton=$('copyRoom');
const API={ready:false,peers:[],room:null,uid:null,participants:[],submitResult:null};
window.TLLMultiplayer=API;
const say=(message,error=false)=>{status.textContent=message;status.classList.toggle('danger',error)};
const valid=code=>/^[A-Z0-9-]{6,24}$/.test(code);
const randomRoom=()=>{const arr=new Uint8Array(6);crypto.getRandomValues(arr);const symbols='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return 'LIGHT-'+Array.from(arr,n=>symbols[n%symbols.length]).join('')};
const requested=new URLSearchParams(location.search).get('room');
if(requested&&valid(requested.toUpperCase()))roomInput.value=requested.toUpperCase();
makeButton.onclick=()=>{roomInput.value=randomRoom();say('Room baru siap. Klik Join Room.')};
copyButton.onclick=async()=>{
 const code=roomInput.value.trim().toUpperCase();
 if(!valid(code)){say('Isi kode room terlebih dahulu.',true);return}
 const url=new URL(location.href);url.searchParams.set('room',code);
 try{await navigator.clipboard.writeText(url.toString());say('Link room tersalin. Bagikan ke teman.') }
 catch(e){say('Salin link room ini: '+url.toString())}
};
let database=null,auth=null,playersRef=null,myPresence=null,myStanding=null,connectionRef=null;
let joining=false,joined=false,connected=false,joinCode='',lastPosition='',lastStanding='',lastStandAt=0,lastPosAt=0,finishing=false;
function getState(){return window.TLLGame&&window.TLLGame.started()?window.TLLGame.getState():null}
function emitStandings(list){API.participants=list;window.dispatchEvent(new CustomEvent('tll:leaderboard',{detail:list}))}
function cleanStatus(p){return p&&p.finished?'Selesai':'Bermain'}
function syncStanding(force=false){
 if(!joined||!connected||!myStanding)return;
 const state=getState();if(!state)return;
 const record={name:state.name.slice(0,18),score:Math.min(10000,Math.max(0,Math.floor(state.lp||0))),
  progress:Math.max(0,Math.min(15,Math.floor(state.progress||0))),finished:!!state.finished};
 const signature=JSON.stringify(record);
 if(!force&&signature===lastStanding)return;
 if(!force&&Date.now()-lastStandAt<1100)return;
 lastStandAt=Date.now();lastStanding=signature;
 const payload={...record,updatedAt:firebase.database.ServerValue.TIMESTAMP};
 if(record.finished)payload.finishedAt=firebase.database.ServerValue.TIMESTAMP;
 myStanding.update(payload).catch(e=>{lastStanding='';say('Gagal sinkronisasi skor: '+e.message,true)})
}
function syncPosition(force=false){
 if(!joined||!connected||!myPresence)return;
 const state=getState();if(!state)return;
 const x=Math.round(state.x),y=Math.round(state.y);
 const signature=[x,y,state.scene,state.avatar].join(':');
 if(!force&&(signature===lastPosition||Date.now()-lastPosAt<250))return;
 lastPosition=signature;lastPosAt=Date.now();
 myPresence.update({x,y,scene:state.scene,avatar:state.avatar,updatedAt:firebase.database.ServerValue.TIMESTAMP})
 .catch(e=>{lastPosition='';say('Koneksi posisi terganggu: '+e.message,true)})
}
async function publishPresence(){
 const state=getState();if(!state||!myPresence)return;
 await myPresence.onDisconnect().remove();
 await myPresence.set({name:state.name.slice(0,18),avatar:state.avatar,x:Math.round(state.x),y:Math.round(state.y),scene:state.scene,updatedAt:firebase.database.ServerValue.TIMESTAMP});
 lastPosition='';lastStanding='';syncStanding(true)
}
if(!(window.TLL_FIREBASE_CONFIG&&window.TLL_FIREBASE_CONFIG.apiKey&&window.TLL_FIREBASE_CONFIG.databaseURL)){
 say('Firebase belum dikonfigurasi. Mode single-player tetap tersedia.',true);joinButton.disabled=true
}else if(!window.firebase){say('Firebase SDK gagal dimuat.',true);joinButton.disabled=true}
else{try{firebase.initializeApp(window.TLL_FIREBASE_CONFIG);database=firebase.database();auth=firebase.auth();say('Firebase siap. Pilih room dan klik Join Room.')}
catch(e){say('Firebase tidak dapat dimulai: '+e.message,true);joinButton.disabled=true}}
joinButton.onclick=async()=>{
 if(joining||joined)return;
 const state=getState();if(!state){say('Klik Begin Adventure terlebih dahulu.',true);return}
 const code=roomInput.value.trim().toUpperCase();
 if(!valid(code)){say('Kode room harus 6–24 karakter (A–Z, angka, atau -).',true);return}
 joining=true;joinButton.disabled=true;say('Menghubungkan ke '+code+'...');
 try{
  const user=auth.currentUser||((await auth.signInAnonymously()).user);
  API.uid=user.uid;API.room=code;joinCode=code;
  playersRef=database.ref('rooms/'+code+'/players');
  myPresence=playersRef.child(user.uid);
  myStanding=database.ref('rooms/'+code+'/standings/'+user.uid);
  const snapshot=await playersRef.once('value');
  if(!snapshot.hasChild(user.uid)&&snapshot.numChildren()>=40)throw Error('Room penuh (40 pemain).');
  joined=true;API.ready=true;
  playersRef.on('value',snap=>{
   const data=snap.val()||{};
   API.peers=Object.entries(data).filter(([id,p])=>id!==API.uid&&p&&typeof p.name==='string'&&Number.isFinite(p.x)&&Number.isFinite(p.y))
   .map(([id,p])=>({id,name:p.name.slice(0,18),avatar:Math.min(7,Math.max(0,Number(p.avatar)||0)),x:p.x,y:p.y,scene:['interior','path','village','school','house-self','house-future','house-courage','house-mystery'].includes(p.scene)?p.scene:'village'}));
   counter.textContent=Object.keys(data).length+' / 40 online';
  },e=>say('Gagal membaca pemain: '+e.message,true));
  database.ref('rooms/'+code+'/standings').on('value',snap=>{
   const rows=Object.entries(snap.val()||{}).filter(([id,r])=>r&&typeof r.name==='string'&&Number.isFinite(r.score))
   .map(([id,r])=>({uid:id,name:r.name.slice(0,18),score:Math.max(0,Math.floor(r.score)),progress:Math.max(0,Math.min(15,Number(r.progress)||0)),finished:!!r.finished,finishedAt:Number(r.finishedAt)||0,updatedAt:Number(r.updatedAt)||0}));
   emitStandings(rows)
  },e=>say('Gagal membaca leaderboard: '+e.message,true));
  connectionRef=database.ref('.info/connected');
  connectionRef.on('value',snap=>{
   connected=snap.val()===true;
   if(connected){publishPresence().then(()=>say('Terhubung ke '+joinCode+' ✓')).catch(e=>say('Gagal menyambungkan kembali: '+e.message,true))}
   else say('Koneksi terputus sementara. Mencoba menyambungkan lagi...',true)
  });
  const address=new URL(location.href);address.searchParams.set('room',code);history.replaceState(null,'',address.toString());
  roomInput.disabled=true;makeButton.disabled=true;joinButton.textContent='Connected ✓';joinButton.disabled=true;
  window.setInterval(()=>{syncPosition();syncStanding()},300);
  window.addEventListener('tll:completed',()=>syncStanding(true));
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){syncPosition(true);syncStanding(true)}});
  window.addEventListener('pageshow',()=>{syncPosition(true);syncStanding(true)});
  API.submitResult=async()=>{
   if(finishing||!joined)return;
   finishing=true;
   try{syncStanding(true);await new Promise(resolve=>setTimeout(resolve,300))}finally{finishing=false}
  };
 }catch(e){
  say('Gagal masuk room: '+e.message,true);joining=false;joined=false;API.ready=false;API.room=null;joinButton.disabled=false
 }
};
function autoJoin(){if(roomInput.value&&getState()&&!joined&&!joining&&!joinButton.disabled)joinButton.click()}
window.addEventListener('tll:game-ready',autoJoin);
setTimeout(autoJoin,0);
})();