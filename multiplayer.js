/* Firebase realtime presence / positions for The Lost Light v0.0.6.
   Requires Firebase config in firebase-config.js and Rules from firebase.rules.json.
   Do not use this prototype for sensitive counseling answers. */
(function(){
'use strict';
const status=document.getElementById('roomStatus');
const playersCount=document.getElementById('roomCount');
const roomInput=document.getElementById('roomCode');
const roomPanel=document.getElementById('roomPanel');
const joinButton=document.getElementById('joinRoom');
const makeButton=document.getElementById('newRoom');
const copyButton=document.getElementById('copyRoom');
const API={ready:false,peers:[],room:null,uid:null,submitResult:null};
window.TLLMultiplayer=API;
function setStatus(t,err=false){status.textContent=t;status.classList.toggle('danger',err)}
function validateRoom(v){return /^[A-Z0-9-]{6,24}$/.test(v)}
function randomRoom(){const b=new Uint8Array(6);crypto.getRandomValues(b);const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return 'LIGHT-'+Array.from(b,n=>alphabet[n%alphabet.length]).join('')}
const urlRoom=new URLSearchParams(location.search).get('room');
if(urlRoom&&validateRoom(urlRoom.toUpperCase()))roomInput.value=urlRoom.toUpperCase();
makeButton.onclick=()=>{roomInput.value=randomRoom();setStatus('Room code baru dibuat. Klik Join Room untuk masuk.')};
copyButton.onclick=async()=>{const code=roomInput.value.trim().toUpperCase();if(!validateRoom(code)){setStatus('Masukkan room code yang valid terlebih dahulu.',true);return}const url=new URL(location.href);url.searchParams.set('room',code);try{await navigator.clipboard.writeText(url.toString());setStatus('Link room disalin. Kirim ke siswa atau buka di HP.')}catch(e){setStatus('Salin link ini: '+url.toString())}};
let database,auth,playerRef,roomRef,listener,timer,lastSent=0,lastSignature='',joining=false,unloadBound=false,resultsRef=null,resultsListener=null;
const hasConfig=()=>!!(window.TLL_FIREBASE_CONFIG&&window.TLL_FIREBASE_CONFIG.apiKey&&window.TLL_FIREBASE_CONFIG.databaseURL&&window.TLL_FIREBASE_CONFIG.projectId);
if(!hasConfig()){setStatus('Multiplayer belum aktif: Firebase belum dikonfigurasi. Single-player tetap bisa dimainkan.',true);joinButton.disabled=true}
else if(!window.firebase){setStatus('Firebase SDK gagal dimuat. Periksa koneksi internet.',true);joinButton.disabled=true}
else{try{firebase.initializeApp(window.TLL_FIREBASE_CONFIG);database=firebase.database();auth=firebase.auth();setStatus('Firebase tersedia. Buat atau masukkan room code, lalu Join Room.')}catch(e){setStatus('Konfigurasi Firebase salah: '+e.message,true);joinButton.disabled=true}}
joinButton.onclick=async()=>{
if(joining||API.ready)return;
if(!window.TLLGame||!window.TLLGame.started()){setStatus('Klik Begin Adventure terlebih dahulu, lalu Join Room.',true);return}
const code=roomInput.value.trim().toUpperCase();
if(!validateRoom(code)){setStatus('Room code harus 6–24 karakter, huruf kapital, angka, atau tanda -.',true);return}
joining=true;joinButton.disabled=true;setStatus('Menghubungkan ke room '+code+'...');
try{
const credential=auth.currentUser||((await auth.signInAnonymously()).user);
API.uid=credential.uid;API.room=code;
roomRef=database.ref('rooms/'+code+'/players');
playerRef=roomRef.child(credential.uid);
const snap=await roomRef.once('value');
if(!snap.hasChild(credential.uid)&&snap.numChildren()>=40)throw Error('Room penuh (maksimal 40 pemain untuk prototype).');
const profile=window.TLLGame.getState();
await playerRef.onDisconnect().remove();
await playerRef.set({name:profile.name.slice(0,18),avatar:profile.avatar,x:Math.round(profile.x),y:Math.round(profile.y),scene:profile.scene,updatedAt:firebase.database.ServerValue.TIMESTAMP});
listener=snapshot=>{
const data=snapshot.val()||{};
API.peers=Object.entries(data).filter(([id,p])=>id!==API.uid&&p&&typeof p.name==='string'&&typeof p.x==='number'&&typeof p.y==='number').map(([id,p])=>({id,name:p.name.slice(0,18),avatar:Math.min(7,Math.max(0,Number(p.avatar)||0)),x:p.x,y:p.y,scene:p.scene==='interior'?'interior':'village'}));
playersCount.textContent=Object.keys(data).length+' / 40 online';
};
roomRef.on('value',listener,e=>setStatus('Gagal membaca room: '+e.message,true));
resultsRef=database.ref('rooms/'+code+'/results');
resultsListener=snapshot=>{
 const result=snapshot.val()||{};
 const rows=Object.entries(result).filter(([id,r])=>r&&typeof r.name==='string'&&Number.isFinite(r.score)&&Number.isFinite(r.finishedAt)).map(([id,r])=>({uid:id,name:r.name.slice(0,18),score:Math.max(0,Math.floor(r.score)),finishedAt:r.finishedAt}));
 window.dispatchEvent(new CustomEvent('tll:leaderboard',{detail:rows}));
};
resultsRef.on('value',resultsListener,e=>setStatus('Leaderboard belum tersedia: '+e.message,true));
API.submitResult=async({name,lp})=>{
 if(!resultsRef||!API.uid)return;
 const mine=resultsRef.child(API.uid);
 try{
  const result=await mine.transaction(current=>current||{name:String(name).slice(0,18),score:Math.min(10000,Math.max(0,Math.floor(lp))),finishedAt:firebase.database.ServerValue.TIMESTAMP},undefined,false);
  if(!result.committed)setStatus('Skor akhir sudah pernah dikirim untuk room ini.');
 }catch(e){setStatus('Skor belum tersimpan: '+e.message,true)}
};
API.ready=true;roomInput.disabled=true;makeButton.disabled=true;joinButton.textContent='Connected ✓';joinButton.disabled=true;
const url=new URL(location.href);url.searchParams.set('room',code);history.replaceState(null,'',url.toString());
setStatus('Terhubung ke '+code+'. Bagikan link room untuk bermain bersama.');
const currentState=window.TLLGame.getState();if(currentState.finished)API.submitResult({name:currentState.name,lp:currentState.lp});
timer=setInterval(()=>{
if(!API.ready||!window.TLLGame.started())return;
const p=window.TLLGame.getState(),signature=[Math.round(p.x),Math.round(p.y),p.scene,p.avatar].join(':');
if(signature===lastSignature||Date.now()-lastSent<250)return;
lastSent=Date.now();lastSignature=signature;
playerRef.update({x:Math.round(p.x),y:Math.round(p.y),scene:p.scene,avatar:p.avatar,updatedAt:firebase.database.ServerValue.TIMESTAMP}).catch(e=>setStatus('Koneksi terganggu: '+e.message,true))
},250);
if(!unloadBound){window.addEventListener('pagehide',()=>{if(playerRef)playerRef.remove().catch(()=>{})});unloadBound=true}
}catch(e){setStatus('Gagal bergabung: '+e.message,true);if(playerRef)await playerRef.onDisconnect().cancel().catch(()=>{});API.ready=false;API.room=null;joining=false;joinButton.disabled=false;playerRef=null}
};
})();
