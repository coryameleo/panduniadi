/* The Lost Light — pixel-art village visual renderer v0.1.0a.
   VISUAL ONLY: world coordinates, collisions, quests and multiplayer are untouched.
   Original procedural sprites; no external copyrighted tiles or image downloads.
*/
(function(){
'use strict';
const WIDTH=768,HEIGHT=528;
const art=document.createElement('canvas');art.width=WIDTH;art.height=HEIGHT;
const c=art.getContext('2d');c.imageSmoothingEnabled=false;
const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
function seed(n){return (Math.sin(n*127.1+39.2)*43758.5453)%1}
function rand(n){let x=seed(n);return x-Math.floor(x)}
function grass(){
 rect(0,0,WIDTH,HEIGHT,'#90bc77');
 for(let y=0;y<HEIGHT;y+=16)for(let x=0;x<WIDTH;x+=16){
  const k=x*31+y*7,r=rand(k),dx=x+Math.floor(rand(k+2)*11),dy=y+Math.floor(rand(k+4)*11);
  if(r>.15)rect(dx,dy,3,2,r>.74?'#b3d58b':'#79a96a');
  if(r>.56){rect(dx+3,dy-2,2,4,'#659a60');rect(dx+7,dy,2,3,'#659a60')}
  if(r>.93){rect(dx+5,dy-3,4,4,'#ffdd8b');rect(dx+6,dy-4,2,2,'#ffb5a0')}
 }
}
function stoneRoad(x,y,w,h){
 rect(x-4,y-3,w+8,h+6,'#829d70');
 rect(x,y,w,h,'#d4c5a8');
 for(let row=y;row<y+h;row+=15){
  const stagger=(Math.floor((row-y)/15)%2)*14;
  for(let col=x-22+stagger;col<x+w;col+=29){
   const left=Math.max(x,col),right=Math.min(x+w,col+27);
   rect(left,row+12,Math.max(0,right-left),2,'#b9ac93');
   if(col>x&&col<x+w-3)rect(col,row,2,12,'#b9ac93');
   const glow=rand(row*11+col*13);
   if(glow>.65)rect(Math.max(x,col+4),row+4,5,3,'#e3d7bc');
  }
 }
}
function path(){
 stoneRoad(347,42,58,486);
 stoneRoad(35,298,700,52);
 // short access toward the village hall, respecting existing doorway coordinates
 stoneRoad(123,208,37,91);
 // central plaza outline remains inside its existing collision footprint
 rect(261,215,253,99,'#8da96f');
 stoneRoad(271,231,237,70);
 for(let x=299;x<480;x+=31)rect(x,244,17,3,'#e3d6b9');
}
function roof(x,y,w,color){
 // stepped, readable pixel roof sitting on the same building footprint
 const top=y-12;
 rect(x-8,y+10,w+16,17,'#815d40');
 for(let i=0;i<9;i++){
  const inset=Math.round((8-i)*1.35),ry=top+i*4;
  rect(x+inset-5,ry,w-2*inset+10,4,i%2?color:'#e5a667');
 }
 for(let xx=x+6;xx<x+w-6;xx+=19){
  rect(xx,y+17,13,2,'#f3b66f');
  rect(xx+4,y+22,9,2,'#ab6a41');
 }
 rect(x-9,y+26,w+18,4,'#754e3b');
}
function house(x,y,w,h,variant){
 const pal=[['#d88b4c','#e9d1a9'],['#c67c52','#ead4af'],['#b58a58','#ead5aa'],['#d39359','#ecd0a5']][variant];
 // shadows and walls avoid changing any colliders
 rect(x+9,y+h-2,w-4,10,'#6a8e56');
 rect(x,y+30,w,h-30,pal[1]);
 rect(x+3,y+33,7,h-35,'#d2b68b');
 rect(x+w-8,y+33,6,h-36,'#ad906d');
 for(let i=35;i<h-3;i+=18)rect(x+7,y+i,w-14,2,'#d0b995');
 roof(x,y,w,pal[0]);
 const doorX=x+Math.floor(w/2)-11;
 rect(doorX-3,y+h-33,28,34,'#694c35');
 rect(doorX,y+h-30,22,30,'#96704c');
 rect(doorX+16,y+h-13,3,3,'#f1cb81');
 for(const dx of [14,w-42]){
  rect(x+dx-3,y+43,29,27,'#a57951');
  rect(x+dx,y+46,23,20,'#8cc4c8');
  rect(x+dx+10,y+46,3,20,'#e8e0ba');
  rect(x+dx,y+55,23,3,'#e8e0ba');
  rect(x+dx-4,y+68,31,4,'#6f7146');
  for(let j=0;j<4;j++)rect(x+dx+j*7-2,y+67-(j%2)*4,5,5,j%2?'#ea9b9d':'#f8d57a');
 }
 rect(x+w-31,y+5,16,22,'#9b8c78');
 rect(x+w-29,y+2,12,4,'#e2d6b5');
}
function leaves(x,y,r,seedIndex){
 rect(x-7,y+5,15,30,'#78583c');
 rect(x-4,y+5,5,25,'#a17a51');
 for(const [dx,dy,sz,col] of [
  [0,-22,r,'#3f7b4e'],[-r*.56,-r*.34,r*.68,'#5c9c5d'],[r*.62,-r*.4,r*.72,'#6caa61'],
  [-r*.22,-r*.92,r*.72,'#78b46c'],[r*.27,-r*.87,r*.66,'#98c97c']
 ]){
  // stair-stepped canopy clusters, deliberately without smooth arcs
  const cx=Math.round(x+dx),cy=Math.round(y+dy),rr=Math.round(sz);
  for(let oy=-rr;oy<=rr;oy+=5){let span=Math.floor(Math.sqrt(Math.max(0,rr*rr-oy*oy))/5)*5;rect(cx-span,cy+oy,span*2+5,5,col)}
 }
 for(let i=0;i<6;i++){const a=rand(seedIndex*43+i)*6.283,rr=r*.62;rect(x+Math.round(Math.cos(a)*rr)-1,y-25+Math.round(Math.sin(a)*rr)-1,4,4,i%2?'#b8db85':'#e2e99b')}
}
function smallDecor(){
 const spots=[[249,210],[538,264],[219,248],[558,339],[242,462],[497,451],[55,275],[704,279]];
 for(let i=0;i<spots.length;i++){const [x,y]=spots[i];for(let j=0;j<5;j++){rect(x+j*5,y+(j%2)*5,5,5,j%2?'#417f50':'#6bac63')}}
 for(const [x,y] of [[46,242],[224,274],[510,373],[706,464],[48,478],[289,403]]){
  rect(x,y,5,5,'#ef9b9f');rect(x+6,y+3,4,4,'#f6d48e');rect(x-3,y+5,4,4,'#fff4c7');
 }
 // village furnishings visually decorative only, outside navigation lanes
 rect(244,443,48,9,'#956b4b');rect(251,452,5,10,'#71513c');rect(282,452,5,10,'#71513c');
 rect(446,462,46,9,'#956b4b');rect(452,471,5,10,'#71513c');rect(481,471,5,10,'#71513c');
}
function centralTree(){
 // tree trunk and golden doorway stay inside original blocked central-square zone
 rect(363,242,40,49,'#69503b');rect(367,241,9,42,'#a07950');
 rect(372,259,22,28,'#442e26');rect(376,259,13,25,'#b89b61');
 rect(380,250,5,8,'#ffe69c');rect(375,255,15,6,'#e0b95e');
 leaves(385,236,36,88);
 for(const p of [[361,220],[395,215],[403,249],[371,243]])rect(p[0],p[1],5,5,'#f4df90');
}
function villageFrame(){
 grass();path();
 // background tree line, following current decorative positions
 for(const [x,y] of [[30,52],[230,53],[467,57],[737,55],[27,250],[731,270],[25,465],[232,476],[514,478],[737,483],[290,98],[477,123]]){
   leaves(x,y,18,Math.round(x+y));
 }
 house(65,116,154,92,0);house(528,120,170,100,1);
 house(566,365,118,84,2);house(74,350,119,86,3);
 smallDecor();centralTree();
 // Balai Desa actual interaction remains near x=142,y=239; keep readable visual cue
 rect(126,220,33,7,'#765a40');rect(130,223,25,3,'#f0c77c');
}
villageFrame();
window.TLLVisual={drawVillage(ctx){ctx.drawImage(art,0,0)},version:'0.1.0a'};
})();
