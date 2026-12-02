/* The Lost Light v0.3.1 — explorable quest house interiors.
 * Independent art module; original Balai Desa remains unchanged.
 */
(function(){'use strict';
const W=768,H=528,ID=['self','future','courage','mystery'];
const cfg={
 self:{title:'House of Self',accent:'#a68cc4',symbol:'MIRROR OF SELF',object:{x:384,y:237},lore:'Cermin Potensi',color:'#c8b6e9'},
 future:{title:'House of Future',accent:'#93b6ce',symbol:'MAP OF CHOICES',object:{x:384,y:237},lore:'Peta Pilihan',color:'#83c7e7'},
 courage:{title:'House of Courage',accent:'#d49d67',symbol:'FLAME OF COURAGE',object:{x:384,y:237},lore:'Lentera Keberanian',color:'#f4c97b'},
 mystery:{title:'The Sealed Archive',accent:'#91b09a',symbol:'ANCIENT ARCHIVES',object:{x:384,y:237},lore:'Arsip Rahasia',color:'#bad0aa'}
};
const canvases={};
function build(id){
 const c=document.createElement('canvas');c.width=W;c.height=H;
 const g=c.getContext('2d');g.imageSmoothingEnabled=false;
 const theme=cfg[id];
 const rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(x,y,w,h)};
 const stroke=(x,y,w,h,col,width=3)=>{g.strokeStyle=col;g.lineWidth=width;g.strokeRect(x,y,w,h)};
 rect(0,0,W,H,'#40392f');
 rect(49,63,670,433,'#cfb88f');
 rect(65,91,638,390,'#b99d75');
 // timber floor and contrasting wall panels
 for(let y=100;y<480;y+=24){rect(67,y,634,2,'#a98b68');for(let x=80+(y%48);x<698;x+=91)rect(x,y+2,2,21,'#cbb28a')}
 rect(49,63,670,28,'#68513d');
 rect(49,68,18,425,'#735640');rect(699,68,18,425,'#735640');
 for(let x=88;x<700;x+=125){rect(x,66,12,24,'#96734d');rect(x+3,72,6,10,'#d6a96a')}
 // decor in four corners: all deliberately outside central walk corridor
 rect(92,143,114,70,'#775b46');rect(102,151,94,53,'#e1cca6');
 rect(552,142,114,70,'#775b46');rect(563,150,92,54,'#d9c29b');
 rect(105,341,111,83,'#876245');rect(116,350,88,65,'#c3aa81');
 rect(552,335,113,89,'#765844');rect(561,345,96,65,'#b8a07d');
 for(let x=125;x<201;x+=16){rect(x,355,10,47,'#667e68');rect(x,349,10,6,'#b6a67e')}
 for(let x=568;x<654;x+=15){rect(x,153,10,48,'#806a5c');rect(x,147,10,6,'#cabd91')}
 // focal interaction object at the opposite end of the entrance, reachable on foot
 rect(324,149,120,127,'#6e5140');
 rect(335,158,98,111,theme.accent);
 rect(344,165,81,92,'#453e52');
 if(id==='self'){rect(354,176,62,71,'#9bc9cb');rect(361,181,48,60,'#c1e7e2');rect(369,186,32,53,'#e0f3e9')}
 if(id==='future'){rect(354,178,63,64,'#e8cf9e');for(let i=0;i<4;i++){rect(360+i*13,183+(i%2)*13,8,8,'#9aba8a')}}
 if(id==='courage'){rect(367,193,35,45,'#c88244');rect(373,173,22,40,'#f7d478');rect(380,160,8,28,'#fff0ba')}
 if(id==='mystery'){rect(355,183,65,53,'#e0cfa0');rect(362,190,51,40,'#b69d76');rect(371,195,33,3,'#eee2bd');rect(371,203,33,3,'#eee2bd')}
 rect(341,262,87,10,'#76543c');
 // entry at bottom, clearly indicated
 rect(342,478,84,18,'#e9d5af');rect(353,472,62,20,'#4d3e37');rect(359,472,50,8,'#c79f6c');
 rect(339,499,89,23,'#273e34');
 g.fillStyle='#fff1cc';g.textAlign='center';g.font='bold 13px sans-serif';g.fillText('EXIT ↓',383,515);
 rect(211,70,346,21,'#354a3e');g.fillStyle='#f8e6c2';g.font='bold 16px sans-serif';g.fillText(theme.title.toUpperCase(),384,86);
 // framed exploration cue
 rect(299,283,170,22,'#35493e');g.font='bold 12px sans-serif';g.fillStyle='#ffebbf';g.fillText('✦ '+theme.lore,384,298);
 return c
}
ID.forEach(id=>{canvases[id]=build(id)});
window.TLLHouseInteriors=Object.freeze({
 ids:ID,
 idFromScene(scene){return typeof scene==='string'&&scene.startsWith('house-')&&ID.includes(scene.slice(6))?scene.slice(6):null},
 draw(ctx,id,found=false,noteRead=false){
  if(!canvases[id])return;
  ctx.drawImage(canvases[id],0,0);
  ctx.save();
  // Cover the old immediately-obvious item and its label until uncovered.
  if(!found){
   ctx.fillStyle='#52485a';ctx.fillRect(344,165,81,92);
   ctx.fillStyle='#756882';ctx.fillRect(352,173,65,76);
   ctx.fillStyle='#afa0bd';ctx.fillRect(367,184,35,52);
   ctx.fillStyle='#574a61';ctx.fillRect(299,283,170,22);
   ctx.fillStyle='#f8ebcf';ctx.font='bold 12px sans-serif';ctx.textAlign='center';
   ctx.fillText('???',384,298);
  }
  // Three neutral rune altars: identical size, no item name is disclosed.
  const stations=[{x:268,y:285,symbol:'☾'},{x:384,y:324,symbol:'✦'},{x:560,y:280,symbol:'❧'}];
  stations.forEach(p=>{
   ctx.fillStyle='#574936';ctx.fillRect(p.x-19,p.y-15,38,30);
   ctx.fillStyle='#c6ab78';ctx.fillRect(p.x-15,p.y-13,30,26);
   ctx.fillStyle='#4c554d';ctx.fillRect(p.x-11,p.y-10,22,20);
   ctx.fillStyle='#fff0bd';ctx.font='bold 16px sans-serif';ctx.textAlign='center';ctx.fillText(p.symbol,p.x,p.y+5);
  });
  // A small note near the entrance; inspecting it reveals a riddle.
  ctx.fillStyle='#695b44';ctx.fillRect(259,387,33,25);
  ctx.fillStyle='#ede0b6';ctx.fillRect(263,390,25,18);
  ctx.fillStyle='#85734d';ctx.fillRect(267,396,17,2);ctx.fillRect(267,401,12,2);
  if(noteRead){ctx.fillStyle='#bad8b5';ctx.fillRect(280,389,6,6)}
  if(found){ctx.fillStyle='#ccefc6';ctx.fillRect(373,158,22,7)}
  ctx.restore()
 },
 nearNote(x,y){return Math.hypot(x-276,y-396)<66},
 stationAt(x,y){const stations=[{id:'moon',x:268,y:285},{id:'star',x:384,y:324},{id:'leaf',x:560,y:280}];return stations.find(p=>Math.hypot(x-p.x,y-p.y)<48)?.id||null},
 blocked(x,y){return x<75||x>690||y<108||y>467||
 (x>86&&x<220&&y>135&&y<230)||
 (x>539&&x<675&&y>135&&y<225)||
 (x>90&&x<229&&y>330&&y<440)||
 (x>539&&x<674&&y>325&&y<440)||
 (x>312&&x<454&&y>128&&y<273)
 },
 findClue(id,x,y){const targets={self:{x:385,y:300},future:{x:183,y:277},courage:{x:586,y:276},mystery:{x:384,y:300}};const p=targets[id];return p&&Math.hypot(x-p.x,y-p.y)<73},
 nearMentor(x,y){return Math.hypot(x-486,y-326)<65},
 nearObject(x,y){return Math.hypot(x-384,y-294)<83},
 nearExit(x,y){return Math.hypot(x-384,y-455)<52}
});
})();