/* Kenney Tiny Town — atlas-based village art v0.1.0b.
   Uses selected original tiles from uploaded CC0 pack. No gameplay changes.
   16px atlas cells, rendered on an offscreen 768x528 canvas.
   If the asset cannot load the previous visual.js renderer remains active.
*/
(function(){
'use strict';
const W=768,H=528,S=16;
const image=new Image();
image.decoding='async';
const output=document.createElement('canvas');
output.width=W;output.height=H;
const c=output.getContext('2d');
c.imageSmoothingEnabled=false;
const ids=[0,1,2,3,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,60,61,62,63,72,73,74,75,84,85,86,87,88,89,90,91,96,97,98,99,108,109,120,121];
const ix=Object.fromEntries(ids.map((id,i)=>[id,i]));
const t=(id,x,y,w=32,h=32)=>{
 const i=ix[id];if(i===undefined)return;
 c.drawImage(image,i%8*S,Math.floor(i/8)*S,S,S,Math.round(x),Math.round(y),Math.round(w),Math.round(h))
};
function block(x,y,w,h,color){c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function seed(k){let v=Math.sin(k*27.123+81.2)*35871.133;return v-Math.floor(v)}
function field(){
 block(0,0,W,H,'#83bf72');
 for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32){
  const n=seed(y*7+x);
  t(n>.92?2:n>.58?1:0,x,y,32,32)
 }
}
function paving(x,y,w,h){
 block(x-3,y-3,w+6,h+6,'#65a668');
 for(let py=y;py<y+h;py+=24)for(let px=x;px<x+w;px+=24){
  t(60+(Math.floor(px/24+py/24)%3),px,py,Math.min(24,x+w-px),Math.min(24,y+h-py))
 }
}
function path(){
 paving(347,42,58,486);paving(35,298,700,52);
 // Building threshold is decorative; leave the actual entrance at x=142,y=239.
 paving(124,210,36,89);
 // Tree base collision is unchanged.
 block(266,224,244,89,'#9ec679');
 for(let px=267;px<507;px+=24)for(let py=229;py<307;py+=24){
  t(60+Math.floor((px+py)/24)%3,px,py,Math.min(24,508-px),Math.min(24,307-py))
 }
}
function roof(x,y,w,shade){
 // Kenney roof tile details tinted terracotta; roof footprint follows old houses.
 const yRoof=y-11;const hRoof=47;
 block(x-8,yRoof+3,w+16,hRoof,'#8d5239');
 for(let py=yRoof+5;py<yRoof+hRoof-2;py+=23){
  for(let px=x-6;px<x+w+6;px+=23){
   t(60+(Math.floor((px+py)/23)%3),px,py,23,23);
   c.save();c.globalCompositeOperation='multiply';block(px,py,23,23,shade);c.restore()
  }
 }
 block(x-9,y+30,w+18,5,'#6e443a');
}
function building(x,y,w,h,variant){
 const col=variant%2?'#cba374':'#e2b88b';
 block(x+9,y+h-1,w-2,9,'#5d9f60');
 block(x,y+28,w,h-28,col);
 // Kenney original town wall/door/window tiles.
 for(let px=x;px<x+w;px+=25){
  for(let py=y+32;py<y+h;py+=25){
   const id=((px-x)/25|0)%3===0?72:73;
   t(id,px,py,Math.min(25,x+w-px),Math.min(25,y+h-py))
  }
 }
 roof(x,y,w,variant%2?'#f4a46c':'#eaa157');
 const doorX=x+w*.5-16,doorY=y+h-39;
 t(74,doorX,doorY,32,39);
 const winY=y+44;
 t(84,x+13,winY,32,32);
 t(84,x+w-46,winY,32,32);
 if(variant%2===0)t(83,x+w-27,y+h-9,20,20);
}
function tree(x,y,n,orange=false){
 // Kenney Tiny Town original tree / leaf sprites, no new blockers.
 t(orange?27:20,x-19,y-34,39,42);
 t(orange?25:8,x-25,y-48,40,42);
 if(n%3===0)t(orange?26:10,x+3,y-39,26,32);
}
function garden(){
 const shrubs=[[237,221],[528,270],[250,467],[510,450],[50,276],[709,285],[478,362],[228,267]];
 for(const [x,y] of shrubs){t(8,x,y,28,28);t(9,x+18,y+8,20,20)}
 for(const [x,y] of [[239,400],[522,399],[62,462],[687,456],[212,282],[544,266],[251,96]]){
  t(2,x,y,28,28)
 }
 // Decorative signs and props use the original Kenney tiles.
 t(83,246,407,28,32);t(83,488,414,28,32);
 t(44,304,440,26,28);t(45,329,440,26,28);
}
function centerTree(){
 block(361,237,48,56,'#8d6b43');
 block(376,248,19,38,'#594027');
 tree(373,211,17);tree(397,211,18);tree(385,197,19);
 t(15,371,247,24,24);
 for(const [x,y] of [[366,235],[399,236],[389,265],[378,225]])t(3,x,y,12,13)
}
function paint(){
 field();path();
 const treeline=[[30,52],[230,53],[467,57],[737,55],[27,250],[731,270],[25,465],[232,476],[514,478],[737,483],[290,98],[477,123]];
 treeline.forEach(([x,y],i)=>tree(x,y,i,i===4||i===8));
 building(65,116,154,92,0);building(528,120,170,100,1);
 building(566,365,118,84,2);building(74,350,119,86,3);
 garden();centerTree();
 // Doorway cue always visible at the original interaction point.
 block(124,218,36,9,'#744832');
 block(133,224,20,3,'#f5d48a');
}
image.onload=()=>{
 try{
  paint();
  const original=window.TLLVisual;
  if(!original||typeof original.drawVillage!=='function')return;
  window.TLLVisual={...original,version:'0.1.0b-kenney',drawVillage(ctx){ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(output,0,0);ctx.restore()}};
  console.info('The Lost Light: Kenney Tiny Town visual pack active');
 }catch(e){console.warn('Kenney renderer unavailable, using previous art',e)}
};
image.onerror=()=>console.warn('Kenney atlas failed to load; previous visual remains');
image.src='assets/kenney-tiny-town-atlas.png?v=0.1.0b';
})();
