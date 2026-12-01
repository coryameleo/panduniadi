/* The Lost Light v0.2.0 — Path of Light map extension.
 * Standalone static map art and its EXPLICIT, local collision metadata.
 * Original village renderer/assets are intentionally untouched.
 */
(function(){
'use strict';
const W=768,H=528;
const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
const rect=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(x|0,y|0,w|0,h|0)};
const seeded=n=>{const k=Math.sin(n*123.71+8.39)*41731.71;return k-Math.floor(k)};
const houses=[
 {id:'self',label:'House of Self',x:70,y:118,w:164,h:104,doorX:152,doorY:234,roof:'#c78565',blurb:'Cermin ajaib di dalam rumah ini masih tertutup. Quest 04: The Mirror of Self akan hadir di ekspansi berikutnya.'},
 {id:'future',label:'House of Future',x:535,y:118,w:164,h:104,doorX:617,doorY:234,roof:'#9b7b9e',blurb:'Jejak-jejak masa depan menantimu. Quest 05: Crossroads of Choices akan hadir di ekspansi berikutnya.'},
 {id:'courage',label:'House of Courage',x:70,y:325,w:164,h:104,doorX:152,doorY:440,roof:'#b77951',blurb:'Uji keberanianmu akan dimulai di sini. Quest 06: The Courage Trial sedang dipersiapkan.'},
 {id:'mystery',label:'The Sealed Archive',x:535,y:325,w:164,h:104,doorX:617,doorY:440,roof:'#818f88',blurb:'Sebuah arsip misterius dari zaman sebelum cahaya menghilang. Belum ada quest wajib di sini.'}
];
function tree(x,y,r){
 rect(x-5,y,10,26,'#72543e');rect(x-3,y+2,3,18,'#a07a51');
 ctx.fillStyle='#407e53';ctx.beginPath();ctx.arc(x,y-9,r,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#6da766';ctx.beginPath();ctx.arc(x-7,y-16,r*.62,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#89bc71';ctx.beginPath();ctx.arc(x+8,y-18,r*.52,0,Math.PI*2);ctx.fill();
}
function cabin(h){
 const {x,y,w,roof}=h;
 rect(x+7,y+96,w,12,'#71995b');
 rect(x,y+24,w,80,'#dec6a1');
 for(let i=30;i<104;i+=19)rect(x+7,y+i,w-14,2,'#c8ac86');
 ctx.fillStyle=roof;ctx.beginPath();ctx.moveTo(x-10,y+31);ctx.lineTo(x+w/2,y-14);ctx.lineTo(x+w+10,y+31);ctx.fill();
 rect(x-9,y+29,w+18,9,'#885d46');
 for(const wx of [x+19,x+w-44]){
  rect(wx-3,y+49,31,30,'#926a4b');
  rect(wx,y+51,25,24,'#91c4c1');
  rect(wx+11,y+51,3,24,'#f0ddbb');rect(wx,y+62,25,3,'#f0ddbb');
 }
 rect(x+w/2-13,y+70,26,34,'#644b3b');
 rect(x+w/2-10,y+72,20,32,'#947452');
 rect(x+w/2+5,y+89,3,3,'#fae4a0');
 // porch marker, entirely outside collision box
 rect(x+w/2-21,y+108,42,4,'#c6b395');
}
function label(text,x,y){
 const w=Math.max(94,Math.ceil(text.length*7)+16);
 rect(x-w/2,y-14,w,19,'#243d32');
 ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.fillStyle='#fff2cf';ctx.fillText(text,x,y);
}
function base(){
 rect(0,0,W,H,'#87b77a');
 for(let y=0;y<H;y+=16)for(let x=0;x<W;x+=16){
  const n=seeded(x*17+y*29);
  if(n>.28)rect(x+4,y+7,3,3,n>.8?'#b7d88d':'#6ba568');
  if(n>.9)rect(x+11,y+4,4,4,'#f3cf86');
 }
 // Two rows of woodland houses around a long central road.
 rect(350,0,68,528,'#769d69');
 rect(356,0,56,528,'#d7c5a0');
 rect(30,242,708,42,'#d7c5a0');
 rect(30,450,708,35,'#d7c5a0');
 for(let y=0;y<H;y+=16){rect(357,y+13,54,2,'#bcae92');rect(374+(y%32),y+4,11,3,'#e8d9b8')}
 for(let x=40;x<739;x+=30){rect(x,270,21,2,'#bcae92');rect(x+12,462,15,2,'#bcae92')}
 for(const [x,y,r] of [[27,47,22],[134,62,19],[265,62,19],[505,57,23],[645,56,19],[744,55,24],[24,202,22],[744,203,21],[22,305,19],[746,314,23],[20,477,22],[261,486,21],[508,494,23],[747,480,23]]){
  tree(x,y,r)
 }
 for(const h of houses)cabin(h);
 // The portal is the objective at the far northern end, but cannot be entered yet.
 rect(333,25,102,88,'#526a61');
 rect(341,31,86,77,'#ab9f81');
 rect(351,43,66,61,'#5c566c');
 rect(360,47,48,53,'#7098a7');
 rect(365,51,38,45,'#9ec9c5');
 rect(373,62,23,32,'#b6e1d4');
 for(const [x,y] of [[340,42],[420,53],[350,85],[414,87],[383,29]])rect(x,y,5,6,'#e4dc9a');
 rect(349,112,70,14,'#443d4c');
 label('SEALED PORTAL',384,122);
 for(const h of houses)label(h.label,h.x+h.w/2,h.y+123);
 rect(329,492,109,26,'#283f36');ctx.textAlign='center';ctx.fillStyle='#ffebbc';ctx.font='bold 12px sans-serif';ctx.fillText('VILLAGE  ↓',384,510);
}
base();
window.TLLPathWorld=Object.freeze({
 houses,
 draw(ctx,active=false){
  ctx.drawImage(canvas,0,0);
  if(active){
   // Visual-only overlay: the already-existing portal remains in the same position.
   const pulse=0.65+0.22*Math.sin(Date.now()/650);
   ctx.save();ctx.globalAlpha=pulse;
   ctx.fillStyle='#bff6e4';ctx.fillRect(374,53,20,42);
   ctx.fillStyle='#fff5b3';for(const [x,y] of [[350,39],[416,48],[366,94],[403,85],[387,30]])ctx.fillRect(x,y,5,5);
   ctx.restore();
   ctx.fillStyle='#163f3d';ctx.fillRect(333,109,102,20);
   ctx.fillStyle='#f9edb0';ctx.font='bold 12px sans-serif';ctx.textAlign='center';ctx.fillText('PORTAL ACTIVE',384,123);
  }
 },
 blocked(x,y){return x<22||x>746||y<40||y>504||houses.some(h=>x>h.x-10&&x<h.x+h.w+10&&y>h.y-11&&y<h.y+105)},
 nearbyHouse(x,y){return houses.find(h=>Math.hypot(x-h.doorX,y-h.doorY)<57)||null},
 portalNear(x,y){return Math.hypot(x-384,y-133)<83}
});
})();