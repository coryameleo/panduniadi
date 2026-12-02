/* The Lost Light v0.5 — SMAN 1 Cilegon condensed campus.
 * Layout adapted from the supplied 2026/27 ground-floor SAS room map.
 * This is a playable schematic, NOT an architectural/safety plan.
 */
(()=>{'use strict';
const W=768,H=528,c=document.createElement('canvas');c.width=W;c.height=H;
const g=c.getContext('2d');
const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
const txt=(s,x,y,size=10,color='#264238')=>{g.fillStyle=color;g.font='bold '+size+'px sans-serif';g.textAlign='center';g.fillText(s,x,y)};
const rooms=[
 // West buildings and classrooms, following the provided map.
 {name:'AULA',x:37,y:111,w:94,h:121,type:'building'},
 {name:'KANTIN KIRI',x:15,y:228,w:25,h:79,type:'utility'},
 {name:'PERPUSTAKAAN',x:145,y:170,w:99,h:75,type:'quest',quest:9},
 {name:'R. PANITIA',x:144,y:263,w:94,h:42,type:'utility'},
 {name:'R.14',x:135,y:62,w:56,h:40,type:'class'},
 {name:'LAB BIOLOGI',x:211,y:60,w:64,h:50,type:'utility'},
 {name:'R.15',x:286,y:66,w:51,h:38,type:'class'},
 {name:'R.16',x:341,y:66,w:51,h:38,type:'class'},
 {name:'R.13',x:264,y:132,w:53,h:38,type:'class'},
 {name:'R.12',x:322,y:157,w:54,h:36,type:'class'},
 {name:'RUANG BANK',x:381,y:166,w:43,h:36,type:'utility'},
 {name:'LAB PAI',x:425,y:151,w:41,h:46,type:'utility'},
 {name:'R.01',x:48,y:396,w:43,h:37,type:'class'},
 {name:'R.02',x:95,y:396,w:43,h:37,type:'class'},
 {name:'R.03',x:142,y:396,w:43,h:37,type:'class'},
 {name:'LAB KOM 1',x:198,y:392,w:58,h:46,type:'utility'},
 {name:'LAB KOM 2',x:259,y:392,w:58,h:46,type:'utility'},
 {name:'LAB KOM 3',x:320,y:390,w:62,h:48,type:'utility'},
 {name:'R.09',x:132,y:328,w:46,h:37,type:'class'},
 {name:'R.10',x:182,y:328,w:46,h:37,type:'class'},
 {name:'R.11',x:232,y:328,w:46,h:37,type:'class'},
 {name:'UKS',x:282,y:328,w:45,h:37,type:'utility'},
 {name:'GUDANG TU',x:330,y:328,w:48,h:37,type:'utility'},
 {name:'TU',x:381,y:328,w:45,h:37,type:'utility'},
 // East buildings, teachers, canteen and classroom cluster.
 {name:'RUANG GURU / BK',x:500,y:319,w:123,h:46,type:'quest',quest:14},
 {name:'KANTIN KOPERASI',x:515,y:143,w:69,h:48,type:'quest',quest:10},
 {name:'R.36',x:587,y:148,w:51,h:41,type:'class'},
 {name:'R.35',x:653,y:174,w:51,h:40,type:'class'},
 {name:'R.34',x:682,y:236,w:52,h:41,type:'class'},
 {name:'R.33',x:680,y:281,w:54,h:38,type:'class'},
 {name:'R.32',x:679,y:322,w:55,h:39,type:'class'},
 {name:'R.31',x:643,y:376,w:51,h:36,type:'class'},
 {name:'R.30',x:588,y:376,w:51,h:36,type:'class'},
 {name:'R.29',x:532,y:376,w:51,h:36,type:'class'},
 {name:'RUANG ARSIP',x:442,y:235,w:52,h:50,type:'utility'},
 {name:'RUANG TU 2',x:429,y:328,w:48,h:37,type:'utility'}
];
const zones=[
 {quest:7,name:'Gerbang Utama',x:402,y:478,r:51,tip:'Gerbang utama selatan'},
 {quest:8,name:'Lapangan Tengah',x:305,y:244,r:72,tip:'Lapangan tengah'},
 {quest:9,name:'Perpustakaan',x:192,y:261,r:42,tip:'Rak perpustakaan'},
 {quest:10,name:'Kantin',x:557,y:214,r:43,tip:'Kantin koperasi'},
 {quest:11,name:'Koridor Timur',x:637,y:338,r:55,tip:'Koridor kelas timur'},
 {quest:12,name:'Koridor Barat',x:113,y:366,r:55,tip:'Koridor kelas barat'},
 {quest:13,name:'Taman Tengah',x:525,y:266,r:50,tip:'Taman tengah'},
 {quest:14,name:'Ruang Guru / BK',x:490,y:308,r:51,tip:'Ruang Guru — sisi koridor'},
 {quest:15,name:'Lapangan Tengah',x:365,y:296,r:45,tip:'Lapangan, penutup petualangan'}
];
function draw(){
 rect(0,0,W,H,'#9eb98a');rect(0,454,W,74,'#aaa29b');
 rect(20,38,728,414,'#d7d2b7');rect(28,48,712,391,'#c9c5ac');
 // Contrasting campus circulation and connectable paths.
 rect(390,70,18,415,'#ebe0c1');
 rect(45,312,680,14,'#e9dcbb');
 rect(45,372,680,14,'#e9dcbb');
 rect(116,109,20,303,'#e9dcbb');
 rect(484,122,15,308,'#e9dcbb');
 // central court recognizable from the map
 rect(254,207,152,105,'#c38c67');rect(268,220,124,80,'#d6a57a');
 g.strokeStyle='#fff0cf';g.lineWidth=2;g.strokeRect(276,228,108,64);
 g.beginPath();g.arc(330,260,15,0,Math.PI*2);g.stroke();txt('LAPANGAN',331,204,11,'#78452c');
 // Garden courtyard east of the field.
 rect(503,242,92,69,'#78a96f');rect(512,251,74,50,'#acd090');
 for(const [x,y] of [[519,255],[545,252],[576,263],[533,294],[566,295],[627,218],[49,80],[215,125],[208,322],[492,405]]){
  g.fillStyle='#528854';g.beginPath();g.arc(x,y,11,0,Math.PI*2);g.fill();
  g.fillStyle='#84bf70';g.beginPath();g.arc(x-3,y-4,6,0,Math.PI*2);g.fill()
 }
 txt('TAMAN',548,276,10,'#244735');
 for(const h of rooms){
  let wall=h.type==='class'?'#e9ca69':h.type==='quest'?'#74aeca':'#b9b6a7';
  rect(h.x+2,h.y+3,h.w,h.h,'#7a7969');rect(h.x,h.y,h.w,h.h,wall);
  rect(h.x,h.y,h.w,5,h.type==='quest'?'#32738a':'#91805a');
  const lines=h.name.split(' / ');if(lines.length===2){txt(lines[0],h.x+h.w/2,h.y+h.h/2-1,9);txt(lines[1],h.x+h.w/2,h.y+h.h/2+11,9)}
  else if(h.name.length>12){const words=h.name.split(' ');txt(words.slice(0,Math.ceil(words.length/2)).join(' '),h.x+h.w/2,h.y+h.h/2-2,8);txt(words.slice(Math.ceil(words.length/2)).join(' '),h.x+h.w/2,h.y+h.h/2+9,8)}
  else txt(h.name,h.x+h.w/2,h.y+h.h/2+4,h.name.length>9?8:10);
 }
 rect(367,456,78,32,'#e1bd77');rect(381,448,49,12,'#79634d');
 txt('GERBANG',407,477,10);
 txt('SMAN 1 CILEGON',381,22,17,'#244e3b');txt('U ↑',730,22,14,'#244e3b');
}
draw();
window.TLLSchoolWorld=Object.freeze({
 draw(ctx,activeQuest=7){
  ctx.drawImage(c,0,0);
  const q=zones.find(z=>z.quest===activeQuest);
  if(q){ctx.save();const t=.65+.2*Math.sin(Date.now()/400);ctx.globalAlpha=t;ctx.strokeStyle='#fff2a2';ctx.lineWidth=4;ctx.beginPath();ctx.arc(q.x,q.y,17,0,Math.PI*2);ctx.stroke();ctx.restore()}
 },
 rooms,zones,
 target(quest){return zones.find(z=>z.quest===quest)||null},
 nearby(x,y,quest){const z=this.target(quest);return z&&Math.hypot(z.x-x,z.y-y)<z.r||false},
 blocked(x,y){return x<17||x>745||y<34||y>506||rooms.some(r=>x>r.x+6&&x<r.x+r.w-6&&y>r.y+8&&y<r.y+r.h-5)},
 spawn:{x:404,y:470}
});
})();