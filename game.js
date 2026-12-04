/* The Lost Light v0.0.1 — dependency-free playable vertical-slice prototype.
 * All teacher features in this build are local demonstrations, not secure authentication.
 */
(()=>{'use strict';
const $=s=>document.querySelector(s),canvas=$('#world'),ctx=canvas.getContext('2d');
const colors=['#5a9cb0','#c87b89','#8a8bd0','#d9a45d','#6fa486','#b48bc1','#93a958','#dd9371'];
const names=['Biru','Mawar','Ungu','Emas','Hijau','Lilac','Lumut','Senja'];
const avatars=$('#avatars');let chosen=0;
colors.forEach((c,i)=>{const b=document.createElement('button');b.className='avatar'+(i===0?' selected':'');b.title='Avatar '+names[i];b.textContent=['🧑🏻','👩🏽','🧑🏽','👩🏻','🧑🏿','👩🏿','🧑🏼','👩🏼'][i];b.setAttribute('aria-label','Avatar '+names[i]);b.onclick=()=>{chosen=i;[...avatars.children].forEach(x=>x.classList.remove('selected'));b.classList.add('selected')};avatars.append(b)});
const initialQuestions=[{q:'Apa langkah yang tepat untuk mengenali potensi diri?',a:['Mengikuti semua pilihan teman','Mencoba kegiatan baru dan mengevaluasi kemampuan diri','Menghindari tantangan','Selalu membandingkan diri'],correct:1,explain:'Mencoba hal baru dan merefleksikan pengalaman membantu kita menemukan kekuatan dan minat.'},{q:'Ketika temanmu merasa sedih, respons yang paling empatik adalah...',a:['Mengejeknya','Mengabaikannya','Mendengarkan tanpa menghakimi','Menyebarkan ceritanya'],correct:2,explain:'Mendengarkan dan menghargai perasaannya merupakan wujud empati.'}];
let questions=initialQuestions;try{const saved=JSON.parse(localStorage.getItem('tll-questions')||'null');if(Array.isArray(saved)&&saved.length&&saved.every(q=>q&&typeof q.q==='string'&&Array.isArray(q.a)&&Number.isInteger(q.correct)))questions=saved}catch(e){console.warn('Data soal lokal tidak terbaca; menggunakan soal default.',e)}
let scene='village',outside={x:142,y:244},inside={x:385,y:425},visitedStudy=false;
const northernArrival={x:384,y:83},southernArrival={x:384,y:464};
const houseEntry={x:384,y:446};
let houseReturn={x:384,y:464};
let name='',player={x:375,y:410},hp=5,lp=0,stage=0,complete=false,answers=[],failed=0,challenge=false,open=false,keys=new Set(),last=0,muted=true;
let schoolUnlocked=false,schoolStep=7,schoolDecisions={},schoolRewardTotal=0,schoolCheckpointLP=null,schoolFinished=false,schoolEnding=null,schoolAttempts=0;
const npcs=[{x:366,y:140,label:'Guardian',color:'#f2dfb5'}];
const mayor={x:385,y:325,label:'Pak Lurah',color:'#c9a16b'};
const bondNpcs=[{x:256,y:390,label:'Mira',color:'#bb7895'},{x:494,y:390,label:'Bima',color:'#7692ad'}];
let bondTalked=new Set(),bondDone=false,bondWrong=0,needsGuidance=false;
let guardianPassApproved=false;
let expansionDone={self:false,future:false,courage:false},portalAwakened=false;
let houseClues={self:false,future:false,courage:false,mystery:false},guidanceNeeded=null;
let huntNotes={self:false,future:false,courage:false,mystery:false},huntTries={self:0,future:0,courage:0,mystery:0};
const huntRiddles={
 self:{answer:'moon',riddle:'Aku terlihat saat malam, tetapi tak pernah menuntut semua bintang bersinar sama terang. Carilah tandaku untuk melihat kekuatanmu sendiri.',hint:'Aku melengkung seperti sabit dan muncul di langit malam.',clue:'Cermin Potensi'},
 future:{answer:'leaf',riddle:'Setiap pilihan tumbuh seperti tunas. Keduanya punya arah, tetapi yang dirawat akan berkembang. Carilah lambang pertumbuhan.',hint:'Pilih tanda yang mengingatkanmu pada tumbuhan.',clue:'Gulungan Peta'},
 courage:{answer:'star',riddle:'Saat gelap, satu kilau kecil cukup menuntun langkah berikutnya. Carilah lambang cahaya yang tetap bersinar.',hint:'Aku berkelap-kelip dan berbentuk sudut-sudut kecil.',clue:'Percikan Lentera'},
 mystery:{answer:'moon',riddle:'Arsip malam tersimpan di bawah lambang yang muncul ketika matahari pulang.',hint:'Lambang bulan sabit.',clue:'Arsip Rahasia'}
};
const houseMentors={
 self:{name:'Ibu Peri Liora',color:'#c7a4e5',clue:'cermin',hello:'Selamat datang, petualang. Aku Liora, penjaga Cermin Potensi.',search:'Cermin tersimpan di bagian tengah ruangan. Temukan kilauannya lebih dahulu.',found:'Kau menemukannya! Cermin itu tidak menunjukkan siapa yang paling hebat, tetapi siapa yang mau terus bertumbuh.'},
 future:{name:'Penjaga Nara',color:'#83c2c4',clue:'gulungan peta',hello:'Aku Nara, penjaga persimpangan masa depan.',search:'Carilah gulungan peta kecil di sebelah barat ruangan.',found:'Peta ini memperlihatkan bahwa keputusan punya konsekuensi. Kita bisa belajar menimbang pilihan.'},
 courage:{name:'Ksatria Arga',color:'#daaf75',clue:'percikan lentera',hello:'Aku Arga, penjaga nyala keberanian.',search:'Temukan percikan lentera di sisi timur ruangan.',found:'Nyala ini tidak membutuhkan kesempurnaan. Ia hidup saat seseorang berani mencoba lagi.'},
 mystery:{name:'Pustakawan Senja',color:'#99b99c',clue:'arsip',hello:'Aku menyimpan kisah dari dunia yang terlupakan.',search:'Temukan catatan berkilau di tengah ruangan.',found:'Tulisan ini menyebut sekolah, ruang kelas, dan lapangan yang terasa familier.'}
};
const questHouseOrder=['self','future','courage'];
const questNames={self:'Quest 04 · The Mirror of Self',future:'Quest 05 · Crossroads of Choices',courage:'Quest 06 · The Courage Trial'};
function progressNumber(){if(schoolFinished)return 15;if(schoolUnlocked)return Math.max(6,schoolStep-1);return !bondDone?(complete?2:stage>0?1:0):expansionDone.courage?6:expansionDone.future?5:expansionDone.self?4:3}
function expansionComplete(){return questHouseOrder.every(id=>expansionDone[id])}
function expansionStatus(){return expansionComplete()?'✦ Portal aktif · Temui gerbang di utara':!bondDone?'Selesaikan Quest 03 di desa dahulu':expansionDone.future?'Quest 06 · House of Courage':expansionDone.self?'Quest 05 · House of Future':'Quest 04 · House of Self'}
function nearby(x,y,range=65){return Math.hypot(player.x-x,player.y-y)<range}
function moveScene(next){keys.clear();scene=next;player={...(next==='interior'?inside:next==='path'?southernArrival:outside)};$('#questBox').textContent=next==='path'?'Path of Light · Jelajahi rumah dan portal':next==='interior'?'Balai Desa · Temui Pak Lurah':stage===0?'Quest 01: Temui The Guardian':'Quest 02: Temui Pak Lurah'}
function villageRequirements(){return complete&&bondDone&&visitedStudy}
function guardianPassCheck(){
 if(!complete){
  return {ready:false,detail:'Tanda tangan Pak Lurah belum didapat. Masuklah ke Balai Desa di sebelah barat, temui Pak Lurah, dan selesaikan tantangannya.'}
 }
 if(!visitedStudy){
  return {ready:false,detail:'Arsip Desa belum kamu periksa. Masuk ke Balai Desa dan cari berkas kuno di sisi kiri ruangan. Ambil petunjuk tentang dunia di balik cahaya.'}
 }
 if(!bondDone){
  return {ready:false,detail:'Light Fragment of Friendship belum didapat. Dengarkan cerita Mira dan Bima di selatan desa, lalu bantu mereka berdamai.'}
 }
 return {ready:true,detail:'Tanda tangan Pak Lurah, Arsip Desa, dan Fragment of Friendship sudah lengkap. Berjalanlah ke utara melewatiku untuk menuju Path of Light.'}
}
function showGuardianPassMessage(){
 const status=guardianPassCheck();
 modal('<h2>✦ Guardian · Gerbang Desa</h2><p>'+escapeHtml(status.detail)+'</p><p class="muted">Syarat: '+(complete?'✓':'○')+' Tanda Pak Lurah · '+(visitedStudy?'✓':'○')+' Arsip Desa · '+(bondDone?'✓':'○')+' Fragment of Friendship</p><button id="gateUnderstood">'+(status.ready?'Aku siap melewati Guardian':'Aku akan melengkapinya')+'</button>');
 $('#gateUnderstood').onclick=close
}
function crossNorth(){
 keys.clear();
 // Prevent bypassing Guardian via the northern map boundary.
 if(!villageRequirements()||!guardianPassApproved){
  player={x:384,y:108};ui();
  if(!open)showGuardianPassMessage();
  return
 }
 scene='path';player={...southernArrival};ui()
}
function crossSouth(){keys.clear();scene='village';player={...northernArrival};ui()}
function enterHouse(h){keys.clear();houseReturn={x:h.doorX,y:h.doorY+27};scene='house-'+h.id;player={...houseEntry};ui()}
function exitHouse(){keys.clear();scene='path';player={...houseReturn};ui()}
function persist(){try{const data={name,chosen,hp,lp,stage,complete,answers,failed,questions,bondDone,bondWrong,bondTalked:[...bondTalked],guardianPassApproved,needsGuidance,scene,player,houseReturn,visitedStudy,expansionDone,portalAwakened,houseClues,guidanceNeeded,huntNotes,huntTries,schoolUnlocked,schoolStep,schoolDecisions,schoolRewardTotal,schoolCheckpointLP,schoolFinished,schoolEnding,schoolAttempts};localStorage.setItem('tll-session',JSON.stringify(data));if(name)sessionStorage.setItem('tll-live-session',JSON.stringify(data))}catch(e){console.warn('Penyimpanan sementara tidak tersedia.',e)}}
function questObjective(){
 if(scene==='school'){
  if(schoolFinished)return {title:'✓ Quest 15 · Selesai!',hint:'Lihat hasil akhir dan Hall of Light.',target:null};
  const q=window.TLLSchoolStory?.forQuest(schoolStep),point=window.TLLSchoolWorld?.target(schoolStep);
  return {title:'Quest '+schoolStep+' · '+(q?.title||'SMANCIL'),hint:'Cari '+(q?.place||'lokasi quest')+' lalu ajak NPC berbicara.',target:point?{x:point.x,y:point.y,label:q?.speaker||'Tujuan'}:null}
 }
 if(scene==='interior'){
  if(!complete)return {title:'Quest 02 · Village Permit',hint:'Temui Pak Lurah di bagian dalam Balai Desa.',target:{x:385,y:325,label:'Pak Lurah'}};
  if(!visitedStudy)return {title:'Arsip Desa · Wajib',hint:'Cari Arsip Desa di sisi kiri Balai Desa.',target:{x:157,y:301,label:'Arsip Desa'}};
  return {title:'Balai Desa · Lengkap',hint:'Kembali ke desa dan temui Guardian.',target:{x:385,y:462,label:'EXIT'}}
 }
 if(scene==='village'){
  if(stage===0)return {title:'Quest 01 · The Guardian',hint:'Temui Guardian di utara desa, dekat pohon cahaya.',target:{x:366,y:140,label:'Guardian'}};
  if(!complete)return {title:'Quest 02 · Village Permit',hint:'Masuk Balai Desa di sebelah barat, lalu temui Pak Lurah.',target:{x:142,y:239,label:'Balai Desa'}};
  if(needsGuidance||guidanceNeeded)return {title:'Misi · Petunjuk Guardian',hint:'Bicaralah dengan Guardian di utara desa.',target:{x:366,y:140,label:'Guardian'}};
  if(!bondDone)return {title:'Quest 03 · The Broken Bond',hint:'Cari Mira dan Bima di selatan desa.',target:{x:256,y:390,label:'Mira & Bima'}};
  if(!visitedStudy)return {title:'Arsip Desa · Wajib',hint:'Kembali ke Balai Desa dan ambil Arsip Desa.',target:{x:142,y:239,label:'Balai Desa'}};
  return {title:guardianPassApproved?'✓ Gerbang Desa Terbuka':'Temui Guardian',hint:guardianPassApproved?'Ikuti jalan utara, lewati Guardian ke Path of Light.':'Temui Guardian untuk mendapat izin berjalan ke utara.',target:{x:366,y:140,label:'Guardian'}}
 }
 if(scene==='path'){
  if(guidanceNeeded)return {title:'Misi · Cari Petunjuk',hint:'Kembali ke desa melalui jalan selatan. Temui Guardian.',target:{x:384,y:492,label:'Village ↓'}};
  const nextId=expansionDone.self?(expansionDone.future?(expansionDone.courage?null:'courage'):'future'):'self';
  if(nextId){
   const h=window.TLLPathWorld?.houses.find(o=>o.id===nextId);
   return {title:questNames[nextId],hint:'Masuk '+(h?.label||'rumah quest')+' dan temukan petunjuk.',target:h?{x:h.doorX,y:h.doorY+22,label:h.label}:null}
  }
  return {title:'Portal · Semua Fragmen Lengkap',hint:'Pergi ke portal di utara untuk masuk SMANCIL.',target:{x:384,y:130,label:'Portal'}}
 }
 if(scene.startsWith('house-')){
  const id=window.TLLHouseInteriors?.idFromScene(scene),h=houseMentors[id];
  if(!id||!h)return {title:'Rumah Misterius',hint:'Jelajahi ruangan.',target:null};
  if(expansionDone[id])return {title:'✓ '+(questNames[id]||'Arsip'),hint:'Keluar lewat pintu selatan untuk melanjutkan.',target:{x:384,y:454,label:'EXIT'}};
  if(guidanceNeeded===id)return {title:'Petunjuk Guardian Diperlukan',hint:'Keluar rumah, kembali ke desa, lalu temui Guardian.',target:{x:384,y:454,label:'EXIT'}};
  if(!huntNotes[id])return {title:questNames[id]||'Sealed Archive',hint:'Cari catatan kecil di dekat pintu masuk.',target:{x:276,y:396,label:'Catatan'}};
  if(!houseClues[id])return {title:questNames[id]||'Sealed Archive',hint:'Pecahkan teka-teki di tiga altar simbol.',target:{x:384,y:319,label:'Tiga Altar'}};
  return {title:questNames[id]||'Sealed Archive',hint:'Bicaralah dengan '+h.name+' di sisi kanan.',target:{x:486,y:326,label:h.name}}
 }
 return {title:'The Lost Light',hint:'Jelajahi dunia dan temukan petunjuk.',target:null}
}
function ui(){
 $('#who').textContent=name+(scene==='interior'?' · Balai Desa':scene==='path'?' · Path of Light':scene==='school'?' · SMAN 1 Cilegon':scene.startsWith('house-')?' · '+(window.TLLPathWorld?.houses.find(h=>'house-'+h.id===scene)?.label||'Quest House'):' · Village of Light');
 $('#hearts').textContent='♥ '.repeat(hp)+'♡ '.repeat(5-hp);
 $('#points').textContent='✦ '+lp+' LP';
 const objective=questObjective();
 $('#questBox').textContent=objective.title;
 $('#questHint').textContent=objective.hint;
 persist()
}
function modal(html){open=true;$('#modalBody').innerHTML=html;$('#modal').classList.remove('hidden')}
function close(){open=false;$('#modal').classList.add('hidden')}
$('#closeModal').onclick=close;
$('#begin').onclick=()=>{const v=$('#nickname').value.trim();if(!v){$('#nickname').focus();$('#startError').textContent='Isi nama panggilan dulu, ya, supaya petualanganmu bisa dimulai.';return}$('#startError').textContent='';name=v;$('#start').classList.add('hidden');$('#game').classList.remove('hidden');ui();modal('<h2>✦ The Awakening</h2><p>Hari sekolah yang biasa berubah ketika cahaya misterius membawamu ke hutan asing. Di kejauhan, sebuah pohon raksasa kehilangan cahayanya.</p><p><strong>Guardian:</strong> Selamat datang, '+escapeHtml(name)+'. Temui aku di utara desa. Ada sesuatu yang harus kamu ketahui.</p><button id="go">Mulai menjelajah</button>');$('#go').onclick=close;requestAnimationFrame(frame);window.dispatchEvent(new Event('tll:game-ready'))};
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function drawHouse(x,y,w,h,roof){ctx.fillStyle='#ceb58d';ctx.fillRect(x,y+20,w,h-20);ctx.fillStyle=roof;ctx.beginPath();ctx.moveTo(x-8,y+24);ctx.lineTo(x+w/2,y-13);ctx.lineTo(x+w+8,y+24);ctx.closePath();ctx.fill();ctx.fillStyle='#6d5841';ctx.fillRect(x+w/2-10,y+h-27,20,27);ctx.fillStyle='#8fbbbc';ctx.fillRect(x+10,y+30,23,18);ctx.strokeStyle='#705d45';ctx.strokeRect(x+10,y+30,23,18)}
function tree(x,y,s=1){ctx.fillStyle='#59482f';ctx.fillRect(x-6*s,y,12*s,27*s);ctx.fillStyle='#3c704e';ctx.beginPath();ctx.arc(x,y-12*s,22*s,0,Math.PI*2);ctx.fill();ctx.fillStyle='#6b975e';ctx.beginPath();ctx.arc(x-9*s,y-19*s,12*s,0,Math.PI*2);ctx.fill()}
function sprite(x,y,col,label,highlight=false){ctx.fillStyle='#182d2366';ctx.beginPath();ctx.ellipse(x,y+13,14,5,0,0,Math.PI*2);ctx.fill();ctx.fillStyle=col;ctx.fillRect(x-10,y-4,20,20);ctx.fillStyle='#e5b98f';ctx.fillRect(x-8,y-17,16,15);ctx.fillStyle='#47372e';ctx.fillRect(x-9,y-19,18,5);ctx.fillStyle='#253e35';let w=Math.max(52,label.length*8+14);ctx.fillRect(x-w/2,y-43,w,19);ctx.fillStyle='#fff3cf';ctx.font='12px sans-serif';ctx.textAlign='center';ctx.fillText(label,x,y-29);if(highlight){ctx.strokeStyle='#efcf71';ctx.lineWidth=3;ctx.strokeRect(x-15,y-22,30,41)}}
const obstacles=[{x:64,y:96,w:156,h:113},{x:527,y:100,w:170,h:120},{x:565,y:343,w:120,h:106},{x:73,y:332,w:122,h:105},{x:264,y:226,w:250,h:90}];
function blocked(x,y){if(scene==='school')return window.TLLSchoolWorld?window.TLLSchoolWorld.blocked(x,y):true;if(scene.startsWith('house-'))return window.TLLHouseInteriors?window.TLLHouseInteriors.blocked(x,y):true;if(scene==='path')return window.TLLPathWorld?window.TLLPathWorld.blocked(x,y):true;if(scene==='interior'){const furnishings=[{x:105,y:138,w:105,h:70},{x:535,y:138,w:115,h:90},{x:110,y:340,w:94,h:90},{x:570,y:320,w:88,h:92}];return x<72||x>696||y<102||y>476||furnishings.some(o=>x>o.x-10&&x<o.x+o.w+10&&y>o.y-10&&y<o.y+o.h+10)}return x<22||x>746||y<40||y>504||obstacles.some(o=>x>o.x-11&&x<o.x+o.w+11&&y>o.y-12&&y<o.y+o.h+12)}
function drawInterior(){ctx.fillStyle='#574637';ctx.fillRect(0,0,768,528);ctx.fillStyle='#a47e53';ctx.fillRect(54,84,660,414);for(let y=91;y<489;y+=29){ctx.fillStyle=y%2?'#b98f62':'#b58b5f';ctx.fillRect(60,y,648,3)}ctx.fillStyle='#4e3e35';ctx.fillRect(53,83,661,20);ctx.fillRect(53,84,20,412);ctx.fillRect(697,84,17,412);ctx.fillStyle='#e1c68d';ctx.fillRect(355,475,60,23);ctx.fillStyle='#342d29';ctx.fillRect(367,469,38,28);ctx.fillStyle='#a16e49';ctx.fillRect(105,138,105,70);ctx.fillStyle='#dcc59c';ctx.fillRect(112,145,91,55);ctx.fillStyle='#69472f';ctx.fillRect(535,138,115,90);for(let x=545;x<640;x+=24){ctx.fillStyle='#cfab75';ctx.fillRect(x,149,8,65);ctx.fillStyle='#587764';ctx.fillRect(x+8,149,8,58)}ctx.fillStyle='#6e5137';ctx.fillRect(110,340,94,90);ctx.fillStyle='#b69b72';ctx.fillRect(570,320,88,92);ctx.fillStyle='#dbc9a1';ctx.fillRect(282,174,202,106);ctx.strokeStyle='#785537';ctx.lineWidth=7;ctx.strokeRect(282,174,202,106);ctx.fillStyle='#50402e';ctx.font='bold 17px sans-serif';ctx.textAlign='center';ctx.fillText('BALAI DESA',384,125);ctx.fillStyle='#fff0a9';ctx.font='13px sans-serif';ctx.fillText('📜 Arsip Desa',157,330);sprite(mayor.x,mayor.y,mayor.color,mayor.label,nearby(mayor.x,mayor.y,78));sprite(player.x,player.y,colors[chosen],name);ctx.fillStyle='#253e35';ctx.fillRect(10,10,146,27);ctx.fillStyle='#ffe7aa';ctx.textAlign='left';ctx.fillText('✦ Balai Desa',20,29);ctx.fillStyle='#fcdda2';ctx.fillText('EXIT ↓',377,512)}
function drawObjectiveHighlight(){
 const target=questObjective().target;
 if(!target)return;
 const x=target.x,y=target.y;
 const pulse=1+.09*Math.sin(Date.now()/330);
 ctx.save();
 ctx.strokeStyle='#ffe29a';ctx.fillStyle='#fff5c5';ctx.lineWidth=3;
 ctx.globalAlpha=.85;
 ctx.beginPath();ctx.arc(x,y,26*pulse,0,Math.PI*2);ctx.stroke();
 ctx.globalAlpha=.65;ctx.beginPath();ctx.arc(x,y,33*pulse,0,Math.PI*2);ctx.stroke();
 ctx.globalAlpha=1;
 // Character sprites already render their own names. Keep the quest pulse,
 // but do not stack a second copy of the NPC's label on top.
 const npcAlreadyLabeled=
  (scene==='village'&&[...npcs,...bondNpcs].some(n=>n.label===target.label&&n.x===x&&n.y===y))||
  (scene==='school'&&window.TLLSchoolStory?.forQuest(schoolStep)?.speaker===target.label)||
  (scene.startsWith('house-')&&houseClues[window.TLLHouseInteriors?.idFromScene(scene)]&&target.label===houseMentors[window.TLLHouseInteriors?.idFromScene(scene)]?.name);
 if(npcAlreadyLabeled){ctx.restore();return}
 // Label is positioned above a target only when it does not intersect the top canvas boundary.
 const text=target.label||'Tujuan',width=Math.min(172,Math.max(72,text.length*7+16));
 const px=Math.max(8,Math.min(768-width-8,x-width/2));
 const py=y>80?y-68:y+37;
 ctx.fillStyle='#213c30';ctx.fillRect(px,py,width,20);
 ctx.fillStyle='#ffe9a6';ctx.font='bold 12px sans-serif';ctx.textAlign='center';
 ctx.fillText(text,px+width/2,py+14);
 ctx.restore()
}
function draw(){if(scene==='school'){if(window.TLLSchoolWorld)window.TLLSchoolWorld.draw(ctx,schoolStep);else{ctx.fillStyle='#a8be8b';ctx.fillRect(0,0,768,528)}const active=window.TLLSchoolStory?.forQuest(schoolStep),spot=window.TLLSchoolWorld?.target(schoolStep);if(active&&spot){sprite(spot.x,spot.y,'#d7b37e',active.speaker,nearby(spot.x,spot.y,spot.r))}sprite(player.x,player.y,colors[chosen],name);drawPeers();drawObjectiveHighlight();return}if(scene==='interior'){drawInterior();drawPeers();drawObjectiveHighlight();return}if(scene.startsWith('house-')){const id=window.TLLHouseInteriors?.idFromScene(scene);if(window.TLLHouseInteriors&&id)window.TLLHouseInteriors.draw(ctx,id,!!houseClues[id],!!huntNotes[id]);else{ctx.fillStyle='#aa946f';ctx.fillRect(0,0,768,528)}if(id&&houseClues[id]){const m=houseMentors[id];sprite(486,326,m.color,m.name,nearby(486,326,62))}sprite(player.x,player.y,colors[chosen],name);drawPeers();drawObjectiveHighlight();return}if(scene==='path'){if(window.TLLPathWorld)window.TLLPathWorld.draw(ctx,expansionComplete());else{ctx.fillStyle='#81b37b';ctx.fillRect(0,0,768,528)}sprite(player.x,player.y,colors[chosen],name);drawPeers();ctx.fillStyle='#243d2fda';ctx.fillRect(9,9,161,27);ctx.fillStyle='#ffe7aa';ctx.font='bold 14px sans-serif';ctx.textAlign='left';ctx.fillText('✦ Path of Light',20,28);drawObjectiveHighlight();return}if(window.TLLVisual){window.TLLVisual.drawVillage(ctx)}else{ctx.fillStyle='#91ac72';ctx.fillRect(0,0,768,528);
ctx.fillStyle='#809f64';for(let x=9;x<768;x+=34)for(let y=8;y<528;y+=29){ctx.fillRect(x+(y%3)*3,y,3,5);ctx.fillRect(x+7,y+4,2,4)}
ctx.fillStyle='#d8c49a';ctx.fillRect(347,42,58,486);ctx.fillRect(35,298,700,52);
drawHouse(65,116,154,92,'#a56b53');drawHouse(528,120,170,100,'#80679a');drawHouse(566,365,118,84,'#b48c5c');drawHouse(74,350,119,86,'#a7775d');
ctx.fillStyle='#b59f70';ctx.fillRect(268,225,240,85);ctx.fillStyle='#6b583b';ctx.fillRect(372,240,32,48);tree(385,235,1.45);
[[30,52],[230,53],[467,57],[737,55],[27,250],[731,270],[25,465],[232,476],[514,478],[737,483],[290,98],[477,123]].forEach(t=>tree(...t));
ctx.fillStyle='#f4cf77';for(const [x,y] of [[365,235],[390,228],[405,251],[380,268]]){ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fill()}
}
npcs.forEach(n=>sprite(n.x,n.y,n.color,n.label,Math.hypot(player.x-n.x,player.y-n.y)<68));bondNpcs.forEach(n=>sprite(n.x,n.y,n.color,n.label,nearby(n.x,n.y,70)));ctx.fillStyle='#ffefa7';ctx.font='bold 13px sans-serif';ctx.textAlign='center';ctx.fillText('ENTER',142,226);
sprite(player.x,player.y,colors[chosen],name);drawPeers();
ctx.fillStyle='#243d2fda';ctx.fillRect(9,9,177,27);ctx.fillStyle='#ffe7aa';ctx.font='bold 14px sans-serif';ctx.textAlign='left';ctx.fillText('✦ Village of Light',20,28);drawObjectiveHighlight()}
function drawPeers(){const peers=window.TLLMultiplayer?.peers||[];peers.filter(p=>p.scene===scene).forEach(p=>sprite(p.x,p.y,colors[p.avatar]||colors[0],p.name));}
window.TLLGame={started:()=>!!name,getState:()=>({name,avatar:chosen,x:player.x,y:player.y,scene,finished:schoolFinished,lp,progress:progressNumber()})};
let lastPersist=0;
function frame(t){if(!$('#game').classList.contains('hidden')){if(t-lastPersist>2500){lastPersist=t;persist()}let dt=Math.min((t-last)/16.67||1,2);last=t;if(!open){let dx=(keys.has('right')?1:0)-(keys.has('left')?1:0),dy=(keys.has('down')?1:0)-(keys.has('up')?1:0),len=Math.hypot(dx,dy)||1,spd=2.6*dt;let nx=player.x+dx/len*spd,ny=player.y+dy/len*spd;if(!blocked(nx,player.y))player.x=nx;if(!blocked(player.x,ny))player.y=ny;if(scene==='village'&&player.y<=50&&player.x>=348&&player.x<=408)crossNorth();else if(scene==='path'&&player.y>=490&&player.x>=350&&player.x<=418)crossSouth()}draw();requestAnimationFrame(frame)}}

function bondStart(npc){
 if(!complete){modal('<h2>🔒 The Broken Bond</h2><p>Selesaikan tugas Pak Lurah terlebih dahulu sebelum membantu Mira dan Bima.</p><button id="bondOk">Mengerti</button>');$('#bondOk').onclick=close;return}
 if(bondDone){modal('<h2>✦ Persahabatan Pulih</h2><p>Terima kasih! Mira dan Bima kini kembali bekerja sama.</p><button id="bondOk">Tutup</button>');$('#bondOk').onclick=close;return}
 if(needsGuidance){modal('<h2>Side Quest: Pelajaran Empati</h2><p>Temui Guardian di utara desa untuk mendapatkan petunjuk.</p><button id="bondOk">Mengerti</button>');$('#bondOk').onclick=close;return}
 if(!bondTalked.has(npc.label)){
  const story=npc.label==='Mira'?'Aku sudah berjanji membantu menyiapkan festival desa, tetapi Bima tidak datang saat kami membutuhkannya. Aku merasa diabaikan.':'Aku ingin membantu Mira, tetapi harus menolong nenekku yang sakit. Aku belum sempat memberi kabar dan Mira terlanjur marah.';
  modal('<h2>'+escapeHtml(npc.label)+'</h2><p>'+story+'</p><button id="bondListen">Dengarkan dan pahami</button>');
  $('#bondListen').onclick=()=>{bondTalked.add(npc.label);ui();close();if(bondTalked.size===2)bondDecision()};return;
 }
 if(bondTalked.size<2){modal('<h2>'+escapeHtml(npc.label)+'</h2><p>Dengarkan cerita kami berdua sebelum memberikan saran, ya.</p><button id="bondOk">Baik</button>');$('#bondOk').onclick=close;return}
 bondDecision()
}
function bondDecision(){
 modal('<h2>✦ Quest 03: The Broken Bond</h2><p class="muted">Studi Kasus · Komunikasi Empatik</p><p>Mira merasa ditinggalkan, sedangkan Bima memiliki alasan yang belum didengarkan. Apa tindakan yang paling tepat?</p><button class="choice" data-bond="0">Meminta Mira berhenti marah karena Bima pasti benar.</button><button class="choice" data-bond="1">Mengajak keduanya saling mendengarkan, menjelaskan perasaan, dan menyepakati cara memberi kabar.</button><button class="choice" data-bond="2">Memutuskan siapa yang salah lalu meminta warga menjauhinya.</button>');
 document.querySelectorAll('[data-bond]').forEach(b=>b.onclick=()=>bondAnswer(Number(b.dataset.bond)))
}
function bondAnswer(choice){
 const right=choice===1;answers.push({question:'Menyelesaikan konflik Mira dan Bima',selected:choice,correct:right});
 if(right){bondDone=true;lp+=120;ui();modal('<h2>✨ Friendship Restored!</h2><p>Mira dan Bima memahami sudut pandang masing-masing dan sepakat memberi kabar ketika berhalangan.</p><p><b>+120 Light Points</b> · Light Fragment of Friendship diperoleh.</p><button id="bondDoneButton">Kembali ke desa</button>');$('#bondDoneButton').onclick=()=>{close();modal('<h2>✦ Chapter I Berlanjut!</h2><p>Persahabatan Mira dan Bima telah pulih. Tiga rumah di Path of Light kini menunggu kedatanganmu!</p><p>Pergilah melewati Guardian dan selesaikan Quest 04–06 untuk menghidupkan portal.</p><button id="continuePath">Jelajahi Path of Light</button>');$('#continuePath').onclick=close}}
 else{bondWrong++;failed++;needsGuidance=true;const lost=Math.min(10,lp);lp=Math.max(0,lp-10);ui();modal('<h2>Side Quest Unlocked!</h2><p>Menghakimi atau membela satu pihak belum menyelesaikan konflik. Temui Guardian untuk mendapatkan petunjuk empati, lalu coba lagi.</p><p class="danger">Jawaban belum tepat: −'+lost+' LP (maksimal −10 LP; skor tidak bisa negatif).</p><p class="muted">Jawaban salah tetap dicatat untuk refleksi, tetapi tidak mengurangi nyawa dalam studi kasus ini.</p><button id="bondRetry">Cari Guardian</button>');$('#bondRetry').onclick=close}
}
function bondGuardian(){
 if(!needsGuidance)return false;
 modal('<h2>✦ Guardian · Pelajaran Empati</h2><p>Dalam konflik, dengarkan kedua pihak tanpa menghakimi. Beri ruang untuk mengungkapkan perasaan dan kebutuhan, lalu cari kesepakatan yang adil.</p><button id="bondGuided">Aku mengerti</button>');
 $('#bondGuided').onclick=()=>{needsGuidance=false;ui();close()};return true
}


function questComplete(id,reward,fragment){
 if(expansionDone[id])return;
 expansionDone[id]=true;
 lp+=reward;
 if(expansionComplete())portalAwakened=true;
 ui();
 const next=expansionComplete()?'Ketiga fragmen berhasil dikumpulkan. Pergilah ke portal di ujung utara Path of Light!':expansionStatus();
 modal('<h2>✨ '+escapeHtml(questNames[id])+' Complete!</h2><p>Fragmen '+escapeHtml(fragment)+' telah kamu peroleh.</p><p><b>+'+reward+' LP</b> · '+escapeHtml(next)+'</p><button id="questContinue">Lanjutkan perjalanan</button>');
 $('#questContinue').onclick=close
}
function questGate(id){
 if(expansionDone[id])return false;
 if(!bondDone){modal('<h2>🔒 Quest Belum Terbuka</h2><p>Selesaikan Quest 03: The Broken Bond di Village of Light terlebih dahulu.</p><button id="questClose">Mengerti</button>');$('#questClose').onclick=close;return true}
 const idx=questHouseOrder.indexOf(id);
 if(idx>0&&!expansionDone[questHouseOrder[idx-1]]){
  modal('<h2>🔒 '+escapeHtml(questNames[id])+'</h2><p>Kamu perlu menyelesaikan '+escapeHtml(questNames[questHouseOrder[idx-1]])+' dahulu untuk mendapatkan petunjuk yang dibutuhkan.</p><button id="questClose">Baik</button>');$('#questClose').onclick=close;return true
 }
 return false
}
function detourToGuardian(id,question,choice,reason){
 const lost=Math.min(10,lp);lp=Math.max(0,lp-10);failed++;
 answers.push({question,selected:choice,correct:false});
 guidanceNeeded=id;
 ui();
 modal('<h2>✨ Misi Petunjuk Terbuka</h2><p>'+escapeHtml(reason)+'</p><p>'+escapeHtml(houseMentors[id].name)+': "Jangan menyerah. Pergilah ke Guardian di desa untuk menerima petunjuk, lalu temui aku lagi."</p><p class="danger">-'+lost+' LP · Tidak mengurangi nyawa.</p><p class="muted">Kamu harus benar-benar berjalan keluar rumah, kembali melewati Path of Light, dan berbicara dengan Guardian.</p><button id="needGuardian">Baik, aku akan mencari Guardian</button>');
 $('#needGuardian').onclick=close
}
function questGuidance(){
 if(!guidanceNeeded)return false;
 const id=guidanceNeeded,clues={
  self:'Mengenali diri bukan membandingkan kemampuan dengan teman. Pilih tindakan kecil yang bisa dilatih dan hargai perkembanganmu.',
  future:'Timbang kebutuhan, konsekuensi, dan prioritasmu. Pilihan terbaik bukan selalu mengikuti semua teman atau menghindari semua peluang.',
  courage:'Growth mindset berarti mengevaluasi strategi, mencari dukungan jika perlu, dan mencoba lagi. Nilai satu ujian tidak menentukan nilai dirimu.'
 };
 modal('<h2>✦ Guardian · Petunjuk Baru</h2><p>Guardian: "Kudengar kamu sedang belajar di '+escapeHtml(houseMentors[id].name)+'."</p><p>'+escapeHtml(clues[id])+'</p><p>"Kembalilah dan bicarakan kembali dengan penjaga rumah. Kamu sudah siap mencoba lagi."</p><button id="guardianAdvice">Aku mengerti, terima kasih!</button>');
 $('#guardianAdvice').onclick=()=>{guidanceNeeded=null;ui();close()};
 return true
}
function questSelf(){
 modal('<h2>🪞 Ibu Peri Liora · Cermin Potensi</h2><p><strong>Liora:</strong> "Sebelum tantangan dimulai, kekuatan apa yang ingin kamu kembangkan?" Tidak ada pilihan salah.</p><button class="choice" data-self="0">🌱 Kreativitas</button><button class="choice" data-self="1">🤝 Empati</button><button class="choice" data-self="2">🧭 Ketekunan</button>');
 document.querySelectorAll('[data-self]').forEach(b=>b.onclick=()=>{
  const strengths=['kreativitas','empati','ketekunan'];const strength=strengths[Number(b.dataset.self)];
  modal('<h2>🪞 Liora: "Pilihan yang indah!"</h2><p>"Kamu ingin melatih <b>'+escapeHtml(strength)+'</b>. Semua potensi bisa dikembangkan."</p><p>Sekarang cermin menunjukkan seorang siswa yang merasa kalah pintar dibanding teman-temannya. Apa respons yang membantu siswa itu bertumbuh?</p><button class="choice" data-self-test="0">Membandingkan nilainya terus-menerus sampai merasa berhasil.</button><button class="choice" data-self-test="1">Menentukan langkah kecil untuk berlatih dan mengevaluasi perkembangannya sendiri.</button><button class="choice" data-self-test="2">Menyerah mencoba hal baru agar tidak salah.</button>');
  document.querySelectorAll('[data-self-test]').forEach(c=>c.onclick=()=>{
   const answer=Number(c.dataset.selfTest);
   if(answer!==1){detourToGuardian('self','Menerapkan self-awareness dan growth mindset',answer,'Membandingkan atau menghindari tantangan dapat menghambat perkembangan diri.');return}
   modal('<h2>✨ Cermin Bersinar</h2><p>Liora: "Tepat! Kamu bisa tumbuh dengan langkah yang realistis, bukan dengan membandingkan diri."</p><p class="muted">Renungkan satu tindakan kecil yang ingin kamu coba minggu ini. Tidak perlu menceritakan hal pribadi.</p><button id="selfConfirm">Terima Fragment of Self</button>');
   $('#selfConfirm').onclick=()=>{answers.push({question:'Menerapkan self-awareness dan growth mindset',selected:1,correct:true});questComplete('self',60,'of Self')}
  })
 })
}
function questFuture(){
 modal('<h2>🧭 Penjaga Nara · Crossroads of Choices</h2><p>Nara: "Kamu ditawari kegiatan menarik, tetapi waktunya bertabrakan dengan persiapan ujian. Apa keputusan yang bijaksana?"</p><button class="choice" data-future="0">Ikuti saja agar tidak ketinggalan teman, tanpa melihat jadwal.</button><button class="choice" data-future="1">Timbang prioritas, cari informasi, dan susun rencana realistis sebelum memilih.</button><button class="choice" data-future="2">Hindari semua kegiatan baru karena takut gagal.</button>');
 document.querySelectorAll('[data-future]').forEach(b=>b.onclick=()=>{
  const answer=Number(b.dataset.future);
  if(answer!==1){detourToGuardian('future','Crossroads of Choices: menimbang pilihan dan prioritas',answer,'Keputusan perlu mempertimbangkan konsekuensi dan tujuan, bukan hanya tekanan teman atau rasa takut.');return}
  modal('<h2>✨ Peta Pilihan Terbuka</h2><p>Nara: "Benar! Pertimbangkan pilihan dan konsekuensi sebelum memutuskan."</p><button id="futureConfirm">Terima Fragment of Future</button>');
  $('#futureConfirm').onclick=()=>{answers.push({question:'Crossroads of Choices: menimbang pilihan dan prioritas',selected:1,correct:true});questComplete('future',80,'of Future')}
 })
}
function questCourage(){
 modal('<h2>🔥 Ksatria Arga · The Courage Trial</h2><p>Arga: "Kamu mendapat nilai lebih rendah dari harapan, padahal sudah berusaha. Apa yang sebaiknya dilakukan?"</p><button class="choice" data-courage="0">Menyimpulkan bahwa aku tidak berbakat dan berhenti mencoba.</button><button class="choice" data-courage="1">Menyalahkan teman dan menolak masukan.</button><button class="choice" data-courage="2">Mengevaluasi cara belajar, mencari bantuan bila perlu, lalu mencoba strategi baru.</button>');
 document.querySelectorAll('[data-courage]').forEach(b=>b.onclick=()=>{
  const answer=Number(b.dataset.courage);
  if(answer!==2){detourToGuardian('courage','The Courage Trial: growth mindset',answer,'Keberanian adalah belajar dari kegagalan, bukan menyerah atau menyalahkan orang lain.');return}
  modal('<h2>🔥 Lentera Menyala</h2><p>Arga: "Benar. Keberanian tumbuh saat kamu mau belajar, meminta bantuan, dan mencoba lagi."</p><button id="courageConfirm">Terima Fragment of Courage</button>');
  $('#courageConfirm').onclick=()=>{answers.push({question:'The Courage Trial: growth mindset',selected:2,correct:true});questComplete('courage',90,'of Courage')}
 })
}
function houseMentorTalk(id){
 const m=houseMentors[id];if(!m)return;
 if(id==='mystery'){
  if(!houseClues[id]){modal('<h2>📚 '+escapeHtml(m.name)+'</h2><p>"Selamat datang. Ada catatan misterius di tengah ruangan. Cari dan baca terlebih dahulu, ya."</p><button id="mentorClose">Aku akan mencarinya</button>');$('#mentorClose').onclick=close;return}
  questHouse({id});return
 }
 if(expansionDone[id]){questHouse({id});return}
 if(questGate(id))return;
 if(guidanceNeeded===id){modal('<h2>🧚 '+escapeHtml(m.name)+'</h2><p>"Temuilah Guardian di Village of Light untuk meminta petunjuk. Setelah itu, kembalilah kepadaku."</p><button id="mentorClose">Aku akan ke Guardian</button>');$('#mentorClose').onclick=close;return}
 if(!houseClues[id]){
  modal('<h2>✦ '+escapeHtml(m.name)+'</h2><p><strong>'+escapeHtml(m.name)+':</strong> "'+escapeHtml(m.hello)+'"</p><p>"'+escapeHtml(m.search)+'"</p><p><strong>'+escapeHtml(name)+':</strong> "Baik! Aku akan mencari '+escapeHtml(m.clue)+' dulu."</p><button id="mentorClose">Mulai mencari</button>');$('#mentorClose').onclick=close;return
 }
 modal('<h2>✦ '+escapeHtml(m.name)+'</h2><p><strong>'+escapeHtml(name)+':</strong> "Aku menemukan '+escapeHtml(m.clue)+' yang kau maksud!"</p><p><strong>'+escapeHtml(m.name)+':</strong> "'+escapeHtml(m.found)+'"</p><button id="mentorNext">Dengarkan penjelasannya</button>');
 $('#mentorNext').onclick=()=>{
  modal('<h2>✦ '+escapeHtml(m.name)+'</h2><p><strong>'+escapeHtml(name)+':</strong> "Apa yang harus kulakukan sekarang?"</p><p><strong>'+escapeHtml(m.name)+':</strong> "Pahami pesan di balik penemuanmu. Lalu jawab tantangan ini. Jika keliru, jangan khawatir—Guardian akan membantumu."</p><button id="mentorStart">Aku siap menerima tantangan!</button>');
  $('#mentorStart').onclick=({self:questSelf,future:questFuture,courage:questCourage})[id]
 }
}
function readHuntNote(id){
 if(houseClues[id]){houseSearch(id);return}
 huntNotes[id]=true;ui();
 const r=huntRiddles[id];
 modal('<h2>📜 Catatan Tersembunyi</h2><p>Di dekat pintu kamu menemukan sepucuk kertas dengan teka-teki:</p><p><em>“'+escapeHtml(r.riddle)+'”</em></p><p><strong>'+escapeHtml(name)+':</strong> "Ada tiga altar dengan simbol berbeda. Aku harus menafsirkan petunjuk ini!"</p><p class="muted">Periksa altar-altar di ruangan dan cari lambang yang cocok. Kalau bingung, kembali baca catatan.</p><button id="noteDone">Aku akan menyelidikinya</button>');
 $('#noteDone').onclick=close
}
function inspectRune(id,rune){
 if(houseClues[id]){houseSearch(id);return}
 if(!huntNotes[id]){
  modal('<h2>🔎 Altar Misterius</h2><p>Simbolnya tampak indah, tetapi kamu belum tahu arti dari ketiga altar ini.</p><p><strong>'+escapeHtml(name)+':</strong> "Mungkin ada petunjuk tertulis dekat pintu masuk."</p><button id="runeBack">Cari petunjuk</button>');
  $('#runeBack').onclick=close;return
 }
 const symbols={moon:'bulan sabit',star:'bintang',leaf:'daun'},r=huntRiddles[id];
 if(rune!==r.answer){
  huntTries[id]=Math.min(20,huntTries[id]+1);ui();
  const extra=huntTries[id]>=2?'<p><strong>Petunjuk tambahan:</strong> '+escapeHtml(r.hint)+'</p>':'<p>Perhatikan lagi kalimat teka-teki dan hubungan simbol dengan ceritanya.</p>';
  modal('<h2>🔒 Belum Terbuka</h2><p>Kamu memeriksa altar bergambar '+escapeHtml(symbols[rune])+', tetapi tidak terjadi apa-apa.</p>'+extra+'<p class="muted">Tidak ada pengurangan LP untuk percobaan eksplorasi. Kamu boleh mencari lagi.</p><button id="runeBack">Coba simbol lain</button>');
  $('#runeBack').onclick=close;return
 }
 houseClues[id]=true;ui();
 const m=houseMentors[id];
 modal('<h2>✨ Rahasia Terungkap!</h2><p>Altar '+escapeHtml(symbols[rune])+' membuka penyimpanan rahasia. Kamu menemukan <strong>'+escapeHtml(r.clue)+'</strong>!</p><p>Di sisi kanan ruangan muncul sosok misterius: <strong>'+escapeHtml(m.name)+'</strong>.</p><p><strong>'+escapeHtml(name)+':</strong> "Ternyata petunjuknya benar! Sekarang aku harus bicara dengannya."</p><button id="runeDone">Temui penjaganya</button>');
 $('#runeDone').onclick=close
}
function houseSearch(id){
 if(houseClues[id]){modal('<h2>✦ Petunjuk Ditemukan</h2><p>Kamu sudah menemukan '+escapeHtml(houseMentors[id].clue)+'. Sekarang temui '+escapeHtml(houseMentors[id].name)+' untuk melanjutkan.</p><button id="clueClose">Kembali</button>');$('#clueClose').onclick=close;return}
 houseClues[id]=true;ui();
 const m=houseMentors[id];
 modal('<h2>✨ '+escapeHtml(m.clue)+' Ditemukan!</h2><p>Di antara perabot, kamu menemukan '+escapeHtml(m.clue)+' yang bercahaya. Sesosok penjaga muncul di sisi kanan ruangan.</p><p><strong>'+escapeHtml(name)+':</strong> "Wah! Siapa itu? Sepertinya aku harus bicara dengannya!"</p><p>Sekarang temui '+escapeHtml(m.name)+' di bagian kanan ruangan.</p><button id="clueClose">Temui penjaganya</button>');
 $('#clueClose').onclick=close
}
function questHouse(h){
 if(h.id==='mystery'){
  modal('<h2>📜 The Sealed Archive</h2><p>Di balik pintu, ada catatan tentang dunia yang sangat familiar: sebuah sekolah dengan lorong, kelas, dan lapangan.</p><p class="muted">Petunjuk misteri tersedia, tetapi tempat ini bukan quest wajib.</p><button id="archiveBack">Kembali</button>');$('#archiveBack').onclick=close;return
 }
 if(expansionDone[h.id]){
  modal('<h2>✓ '+escapeHtml(questNames[h.id])+'</h2><p>Kamu sudah memperoleh fragmen rumah ini. '+escapeHtml(expansionStatus())+'</p><button id="houseDoneBack">Kembali</button>');$('#houseDoneBack').onclick=close;return
 }
 if(questGate(h.id))return;
 ({self:questSelf,future:questFuture,courage:questCourage})[h.id]()
}
function schoolEnter(fromCheckpoint=false){
 if(!schoolUnlocked&&!expansionComplete()){questPortal();return}
 if(!schoolUnlocked||schoolCheckpointLP===null)schoolCheckpointLP=lp;
 schoolUnlocked=true;scene='school';keys.clear();
 player={...(window.TLLSchoolWorld?.spawn||{x:404,y:470})};
 ui();
 const greeting=fromCheckpoint
  ?'<h2>✨ SMANCIL CHECKPOINT</h2><p>Kamu kembali ke portal SMANCIL. <strong>Quest 01–06 tidak perlu diulang.</strong> Coba lagi Chapter II dengan lima nyawa baru.</p>'
  :'<h2>🏫 WELCOME TO SMAN 1 CILEGON!</h2><p><strong>Selamat datang di SMAN 1 Cilegon, '+escapeHtml(name)+'!</strong></p><p>Ya, ini sekolahmu sendiri! Cahaya portal membawamu pulang, tetapi petualanganmu justru berlanjut di sini.</p><p>Jelajahi gerbang, lapangan, kelas, kantin, perpustakaan, taman, dan Ruang Guru tempat Pak Pandu memberikan layanan BK.</p>';
 modal(greeting+'<p class="muted">Checkpoint permanen terbuka. Jika kelak kehabisan nyawa di Chapter II, kamu akan mengulang quest sekolah langsung dari portal, tanpa mengulang petualangan desa fantasi.</p><button id="schoolWelcome">Mulai Chapter II</button>');
 $('#schoolWelcome').onclick=close;
}
function schoolRestart(){
 schoolAttempts++;schoolStep=7;schoolDecisions={};schoolFinished=false;schoolEnding=null;
 lp=Math.max(0,schoolCheckpointLP??lp);schoolRewardTotal=0;
 hp=5;schoolEnter(true)
}
function schoolReward(q){
 if(schoolFinished)return;
 const score=Math.max(0,Number(q.reward)||0);lp+=score;schoolRewardTotal+=score;
 schoolStep=q.n+1;
 ui();
 const next=window.TLLSchoolStory?.forQuest(schoolStep);
 modal('<h2>✨ Quest '+q.n+' Complete!</h2><p><b>+'+score+' LP</b> · '+(next?'Quest berikutnya: '+escapeHtml(next.title)+' di '+escapeHtml(next.place):'Perjalanan menuju akhir telah selesai.')+'</p><button id="schoolNext">Lanjutkan perjalanan</button>');
 $('#schoolNext').onclick=close
}
function schoolEndingShow(){
 if(schoolFinished){window.TLLEnding?.show({name,lp,endingType:schoolEnding});return}
 const story=window.TLLSchoolStory;schoolEnding=story.chooseEnding(schoolDecisions);
 schoolFinished=true;const ep=story.endings[schoolEnding];
 const reward=100;lp+=reward;schoolRewardTotal+=reward;schoolStep=16;ui();
 window.dispatchEvent(new CustomEvent('tll:completed',{detail:{name,lp,endingType:schoolEnding}}));
 modal('<h2>🌟 '+escapeHtml(ep.title)+'</h2><p><strong>'+escapeHtml(ep.subtitle)+'</strong></p><p>'+escapeHtml(ep.story)+'</p><p>Ketiga pilihan pentingmu dalam Quest 08, 11, dan 14 membentuk akhir cerita ini. Setiap ending berbeda, tetapi semuanya menunjukkan cara positif untuk bertumbuh.</p><p><b>+100 LP · 15/15 quest selesai!</b></p><button id="schoolShowEnding">Lihat ending dan leaderboard</button>');
 $('#schoolShowEnding').onclick=()=>{close();window.TLLEnding?.show({name,lp,endingType:schoolEnding})}
}
function schoolChallenge(q){
 const make=()=>{let body='<h2>✦ Quest '+q.n+' · '+escapeHtml(q.title)+'</h2><p class="muted">'+escapeHtml(q.place)+(q.topic?' · '+escapeHtml(q.topic):'')+'</p><p>'+escapeHtml(q.scene)+'</p><p><strong>'+escapeHtml(q.speaker)+':</strong> '+escapeHtml(q.dialog)+'</p>';
 if(q.kind==='final'){modal(body+'<button id="schoolFinal">Temukan akhir ceritamu</button>');$('#schoolFinal').onclick=schoolEndingShow;return}
 if(q.kind==='intro'){modal(body+'<p><strong>'+escapeHtml(name)+':</strong> '+escapeHtml(q.reply)+'</p><button id="schoolBeginQuest">Mulai menjelajah</button>');$('#schoolBeginQuest').onclick=()=>schoolReward(q);return}
 q.choices.forEach((option,i)=>{const label=typeof option==='string'?option:option.text;body+='<button class="choice" data-school-choice="'+i+'">'+escapeHtml(label)+'</button>'});
 modal(body);
 document.querySelectorAll('[data-school-choice]').forEach(b=>b.onclick=()=>{
  const i=Number(b.dataset.schoolChoice);
  if(q.kind==='branch'){
   const choice=q.choices[i];schoolDecisions[q.n]=choice.type;ui();
   modal('<h2>✦ Jejak Pilihanmu</h2><p>'+escapeHtml(choice.response)+'</p><p>Keputusan ini akan memengaruhi cerita di Quest 15. Tidak ada label kepribadian atau nilai benar/salah untuk pilihan ini.</p><button id="schoolBranchContinue">Lanjutkan</button>');
   $('#schoolBranchContinue').onclick=()=>schoolReward(q);return
  }
  const correct=i===q.correct;
  answers.push({question:q.topic+': '+q.dialog,selected:i,correct,chapter:'SMANCIL'});
  if(correct){
   modal('<h2>✓ Tindakan yang Tepat</h2><p>'+escapeHtml(q.hint)+'</p><button id="schoolCorrect">Ambil Light Points</button>');
   $('#schoolCorrect').onclick=()=>schoolReward(q);return
  }
  failed++;hp=Math.max(0,hp-1);lp=Math.max(0,lp-10);ui();
  if(hp===0){
   modal('<h2>💛 Nyawamu Habis — Portal Checkpoint!</h2><p>Kamu kehabisan nyawa saat menjalani Chapter II.</p><p><strong>Kamu tidak perlu mengulang Quest 01–06 di desa fantasi.</strong> Kamu bisa langsung kembali ke portal SMANCIL dengan lima nyawa baru. Quest 07–15 akan dimulai kembali agar pilihan ceritamu tetap utuh.</p><button id="schoolRespawn">Jump to SMANCIL Portal</button>');
   $('#schoolRespawn').onclick=schoolRestart;return
  }
  modal('<h2>♥ Belajar dari Kesalahan</h2><p>'+escapeHtml(q.hint)+'</p><p class="danger">−1 nyawa dan −10 LP (skor minimal 0). Sisa nyawa: '+hp+'</p><button id="schoolRetry">Coba lagi</button>');
  $('#schoolRetry').onclick=make
 })
 };make()
}
function schoolInteract(){
 if(schoolFinished){
  modal('<h2>🌟 SMANCIL Adventure Complete</h2><p>Kamu sudah menyelesaikan 15 quest. Kamu bisa melihat endingmu lagi dan mendiskusikannya dengan teman sekelas.</p><button id="schoolReopen">Lihat ending</button>');
  $('#schoolReopen').onclick=()=>{close();window.TLLEnding?.show({name,lp,endingType:schoolEnding})};return
 }
 const q=window.TLLSchoolStory?.forQuest(schoolStep);
 const world=window.TLLSchoolWorld;
 if(!q||!world)return;
 if(world.nearby(player.x,player.y,q.n)){schoolChallenge(q);return}
 const target=world.target(q.n),direction=target?(target.y<player.y?'utara':target.y>player.y?'selatan':'sekitar'):'lingkungan sekolah';
 modal('<h2>🧭 Petunjuk Perjalanan</h2><p>Quest '+q.n+': <strong>'+escapeHtml(q.title)+'</strong></p><p>Cari <strong>'+escapeHtml(q.place)+'</strong> di '+escapeHtml(direction)+' dari posisimu. Ikuti lingkaran bercahaya pada peta. Bangunan lain tetap bisa kamu kelilingi sebagai bagian dari SMANCIL.</p><button id="schoolHintClose">Ayo cari lokasinya!</button>');
 $('#schoolHintClose').onclick=close
}

function questPortal(){
 if(!expansionComplete()){
  const count=questHouseOrder.filter(id=>expansionDone[id]).length;
  modal('<h2>🔒 Portal Tersegel</h2><p>Cahaya portal belum pulih. Kumpulkan tiga fragmen dari House of Self, House of Future, dan House of Courage.</p><p><b>'+count+'/3 fragmen</b> terkumpul.</p><p>'+escapeHtml(expansionStatus())+'</p><button id="portalClose">Kembali menjelajah</button>');
  $('#portalClose').onclick=close;return
 }
 modal('<h2>✨ THE PORTAL AWAKENS ✨</h2><p>Tiga fragmen cahaya bersatu. Portal kini menyala!</p><p><em>Guardian: "Cahaya yang kamu cari berasal dari tempat yang jauh lebih dekat daripada yang kamu bayangkan..."</em></p><p><b>Chapter II — The Familiar World</b></p><p>Masuki portal untuk menemukan dunia yang selama ini menunggumu.</p><button id="portalEnter">Masuk ke portal</button><button id="portalClose" class="choice">Tetap di Path of Light</button>');
 $('#portalEnter').onclick=()=>schoolEnter(false);
 $('#portalClose').onclick=close
}

function interact(){if(open)return;if(scene==='school'){schoolInteract();return}if(scene.startsWith('house-')){
 const id=window.TLLHouseInteriors?.idFromScene(scene);
 if(window.TLLHouseInteriors?.nearExit(player.x,player.y)){exitHouse();return}
 if(id&&houseClues[id]&&window.TLLHouseInteriors?.nearMentor(player.x,player.y)){houseMentorTalk(id);return}
 if(id&&window.TLLHouseInteriors?.nearNote(player.x,player.y)){readHuntNote(id);return}
 const rune=window.TLLHouseInteriors?.stationAt(player.x,player.y);
 if(id&&rune){inspectRune(id,rune);return}
 modal('<h2>🏠 Misteri Tiga Altar</h2><p>Cari catatan kecil dekat pintu masuk. Baca teka-tekinya, lalu periksa salah satu dari tiga altar bersimbol di dalam rumah.</p><p>Setelah menemukan benda tersembunyi, temui penjaga yang muncul di sisi kanan ruangan.</p><button id="houseHintClose">Lanjut menjelajah</button>');$('#houseHintClose').onclick=close;return
 }if(scene==='path'){
 if(window.TLLPathWorld?.portalNear(player.x,player.y)){questPortal();return}
 const h=window.TLLPathWorld?.nearbyHouse(player.x,player.y);
 if(h){enterHouse(h);return}
 modal('<h2>✦ Path of Light</h2><p>Temukan empat rumah di sepanjang jalan atau dekati portal di utara. Ikuti jalan ke selatan untuk kembali ke Village of Light.</p><button id="pathClose">Lanjut menjelajah</button>');$('#pathClose').onclick=close;return
 }if(scene==='village'&&nearby(142,239,54)){moveScene('interior');ui();return}if(scene==='interior'&&nearby(385,462,54)){moveScene('village');ui();return}if(scene==='interior'&&nearby(157,301,80)){modal('<h2>📜 Arsip Desa</h2><p>Catatan lama menyebutkan bahwa cahaya pohon kehidupan pernah menyentuh dunia di luar desa. Ada gambar sebuah bangunan yang tampak seperti... sekolah? Arsip ini adalah petunjuk wajib sebelum Guardian mengizinkanmu pergi ke utara.</p><button id="ok">Simpan petunjuk</button>');$('#ok').onclick=()=>{if(!visitedStudy){visitedStudy=true;lp+=10;ui()}close()};return}if(scene==='village'){const friend=bondNpcs.find(n=>nearby(n.x,n.y,68));if(friend){bondStart(friend);return}}let npc=scene==='interior'?(nearby(mayor.x,mayor.y,79)?mayor:null):npcs.find(n=>nearby(n.x,n.y,75));if(!npc){modal('<h2>Exploration</h2><p>Dekati pintu, karakter NPC, atau Arsip Desa, lalu tekan <b>INTERACT</b>.</p><button id="ok">OK</button>');$('#ok').onclick=close;return}if(npc.label==='Guardian'&&bondGuardian())return;if(npc.label==='Guardian'&&questGuidance())return;
if(npc.label==='Guardian'){
 if(stage===0){modal('<h2>✦ The Guardian</h2><p>Guardian: "Pohon cahaya sedang meredup. Hanya petualang yang mau memahami diri dan membantu orang lain yang dapat memulihkannya."</p><p>"Mulailah dengan menemui Pak Lurah di Balai Desa di barat. Di sana juga ada Arsip Desa yang harus kamu temukan."</p><button id="accept">Terima Quest</button>');$('#accept').onclick=()=>{stage=1;ui();close()};return}
 const status=guardianPassCheck();
 if(!status.ready){showGuardianPassMessage();return}
 guardianPassApproved=true;ui();
 modal('<h2>✨ Guardian · Jalan Terbuka!</h2><p>Guardian: "Kerja bagus, '+escapeHtml(name)+'! Kamu telah mengumpulkan tanda Pak Lurah, Arsip Desa, dan Fragment of Friendship."</p><p>"Kini tak ada lagi yang menghalangimu. <strong>Berjalanlah ke utara, lewati aku, dan ikuti jalan menuju Path of Light.</strong> Di sana tiga rumah menunggumu."</p><button id="guardianGoNorth">Aku akan melanjutkan perjalanan!</button>');
 $('#guardianGoNorth').onclick=close;return
}if(stage===0){modal('<h2>Pak Lurah</h2><p>Temui The Guardian terlebih dahulu, petualang.</p><button id="ok">OK</button>');$('#ok').onclick=close;return}if(complete){modal('<h2>Pak Lurah</h2><p>Terima kasih! Tanda tanganku sudah menjadi bagian dari lentera cahayamu.</p><button id="ok">OK</button>');$('#ok').onclick=close;return}ask(0)}
function ask(i){stage=2;ui();const o=questions[i];let h='<h2>✦ Village Permit</h2><p class="muted">Pak Lurah · Soal '+(i+1)+'/'+questions.length+'</p><p>'+escapeHtml(o.q)+'</p>';o.a.forEach((a,j)=>{h+='<button class="choice" data-answer="'+j+'">'+String.fromCharCode(65+j)+'. '+escapeHtml(a)+'</button>'});modal(h);document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>evaluate(i,Number(b.dataset.answer)))}
function evaluate(i,choice){const q=questions[i],right=choice===q.correct;answers.push({question:q.q,selected:choice,correct:right});if(right)lp+=50;else{hp=Math.max(0,hp-1);failed++;lp=Math.max(0,lp-10)}ui();const out='<h2 class="'+(right?'success':'danger')+'">'+(right?'✓ Jawaban tepat!':'♥ Nyawa berkurang & −10 LP (minimum 0)!')+'</h2><p>'+escapeHtml(q.explain)+'</p>'+(!right?'<p>Kesalahan ini dicatat untuk refleksi, bukan untuk mempermalukanmu.</p>':'')+'<button id="next">Lanjut</button>';modal(out);$('#next').onclick=()=>{if(hp===0){recovery(i+1);return}if(i+1<questions.length)ask(i+1);else finish()}}
function recovery(next){challenge=true;modal('<h2>✦ Recovery Quest</h2><p>Nyawamu habis. Guardian memberimu kesempatan untuk bangkit: pilih tindakan yang mencerminkan growth mindset.</p><button class="choice" id="recYes">Aku akan belajar dari kesalahan dan mencoba lagi.</button><button class="choice" id="recNo">Aku harus selalu sempurna.</button>');$('#recYes').onclick=()=>{hp=3;challenge=false;ui();if(next<questions.length)ask(next);else finish()};$('#recNo').onclick=()=>{modal('<h2>Think Again</h2><p>Kesalahan adalah bagian dari proses belajar.</p><button id="retryRecovery">Coba lagi</button>');$('#retryRecovery').onclick=()=>recovery(next)}}
function finish(){complete=true;stage=3;lp+=100;ui();modal('<h2>✨ Quest Complete!</h2><p>Kamu memperoleh tanda tangan Pak Lurah dan sebuah Light Fragment.</p><p><b>Light Points: '+lp+'</b> · Nyawa tersisa: '+hp+'</p><p>Pelajaran penting: memahami diri, empati, dan keberanian mencoba adalah bagian dari menemukan cahaya.</p><button id="finishClose">Kembali ke desa</button>');$('#finishClose').onclick=()=>{close();ui();modal('<h2>New Quest Unlocked!</h2><p><strong>Quest 03: The Broken Bond</strong></p><p>Di bagian selatan desa, Mira dan Bima sedang berselisih. Dengarkan cerita keduanya dan bantu mereka menemukan solusi.</p><button id="bondIntroClose">Mulai Quest 03</button>');$('#bondIntroClose').onclick=close}}
function teacher(){modal('<h2>🔑 Teacher Access — DEMO</h2><p>Fitur ini <b>hanya simulasi lokal</b>. Belum aman untuk data kelas asli dan belum terhubung ke server.</p><label>Demo PIN</label><input id="pin" type="password" inputmode="numeric" placeholder="Masukkan PIN demo"><p class="muted">PIN prototype: 1234</p><button id="unlock">Unlock</button>');$('#unlock').onclick=()=>{$('#pin').value==='1234'?studio():$('#pin').setCustomValidity('PIN salah');if($('#pin').value!=='1234'){$('#pin').reportValidity();$('#pin').setCustomValidity('')}}}
function studio(){const q=questions[0];modal('<h2>📚 Teacher Studio — Local Demo</h2><p class="muted">Edit soal pertama. Tersimpan hanya di browser/perangkat ini; belum otomatis tersebar ke siswa lain.</p><label>Pertanyaan</label><textarea id="editQuestion"></textarea><label>Pilihan A–D (satu pilihan per baris)</label><textarea id="editOptions"></textarea><label>Kunci jawaban (A/B/C/D)</label><input id="editCorrect" maxlength="1"><button id="saveQ">Simpan pertanyaan</button><button id="results">Lihat hasil lokal</button>');$('#editQuestion').value=q.q;$('#editOptions').value=q.a.join('\n');$('#editCorrect').value='ABCD'[q.correct];$('#saveQ').onclick=()=>{let opts=$('#editOptions').value.split('\n').map(s=>s.trim());let c='ABCD'.indexOf($('#editCorrect').value.toUpperCase());if(opts.length!==4||opts.some(o=>!o)||c<0){alert('Isi empat pilihan dan kunci A–D.');return}questions[0]={...q,q:$('#editQuestion').value.trim()||q.q,a:opts,correct:c};localStorage.setItem('tll-questions',JSON.stringify(questions));modal('<h2>✓ Tersimpan</h2><p>Soal berubah pada perangkat ini. Fitur publish ke semua siswa akan dibuat pada fase online.</p><button id="ok">OK</button>');$('#ok').onclick=close};$('#results').onclick=showResults}
function showResults(){modal('<h2>📊 Hasil Demo</h2><p>Nama: '+escapeHtml(name)+'</p><p>Jawaban: '+answers.length+' · Benar: '+answers.filter(x=>x.correct).length+' · Salah: '+failed+'</p><button id="export">Export CSV (bisa dibuka Excel)</button><button id="backStudio">Kembali</button>');$('#export').onclick=()=>{let csv='Nama,Soal,Jawaban Benar\r\n'+answers.map(a=>[name,a.question,a.correct?'Ya':'Tidak'].map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(',')).join('\r\n');let url=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));let el=document.createElement('a');el.href=url;el.download='the-lost-light-hasil.csv';el.click();setTimeout(()=>URL.revokeObjectURL(url),500)};$('#backStudio').onclick=studio}
$('#interact').onclick=interact;$('#teacherKey').onclick=teacher;
function key(e,on){const map={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',w:'up',a:'left',s:'down',d:'right',W:'up',A:'left',S:'down',D:'right'};const target=e.target;const editing=!!(target&&(target.isContentEditable||['INPUT','TEXTAREA','SELECT'].includes(target.tagName)));const playing=!$('#game').classList.contains('hidden');if(!playing||editing){if(map[e.key]&&!on)keys.delete(map[e.key]);return}if(map[e.key]){e.preventDefault();on?keys.add(map[e.key]):keys.delete(map[e.key])}else if(on&&(e.key==='e'||e.key==='E'||e.key===' ')&&!open){e.preventDefault();interact()}}
function restoreGame(){
 try{
 const raw=sessionStorage.getItem('tll-live-session');if(!raw)return;
 const data=JSON.parse(raw);if(!data||typeof data.name!=='string'||!data.name.trim())return;
 name=data.name.slice(0,18);chosen=Number.isInteger(data.chosen)?Math.max(0,Math.min(7,data.chosen)):0;
 hp=Math.max(0,Math.min(5,Number(data.hp)||0));lp=Math.max(0,Number(data.lp)||0);stage=Math.max(0,Number(data.stage)||0);
 complete=!!data.complete;bondDone=!!data.bondDone;bondWrong=Number(data.bondWrong)||0;
 bondTalked=new Set(Array.isArray(data.bondTalked)?data.bondTalked.filter(x=>x==='Mira'||x==='Bima'):[]);
 needsGuidance=!!data.needsGuidance;visitedStudy=!!data.visitedStudy;
 guardianPassApproved=!!data.guardianPassApproved;
 // Preserve completed school runs. Earlier Path of Light saves must still collect a missing Village Archive.
 if(!guardianPassApproved&&data.schoolUnlocked)guardianPassApproved=true;
 if(data.houseClues&&typeof data.houseClues==='object')for(const id of Object.keys(houseClues))houseClues[id]=!!data.houseClues[id];
 if(data.huntNotes&&typeof data.huntNotes==='object')for(const id of Object.keys(huntNotes))huntNotes[id]=!!data.huntNotes[id];
 if(data.huntTries&&typeof data.huntTries==='object')for(const id of Object.keys(huntTries))huntTries[id]=Math.max(0,Math.min(20,Number(data.huntTries[id])||0));
 for(const id of Object.keys(houseClues))if(houseClues[id])huntNotes[id]=true;
 if(typeof data.guidanceNeeded==='string'&&['self','future','courage'].includes(data.guidanceNeeded))guidanceNeeded=data.guidanceNeeded;
 if(data.expansionDone&&typeof data.expansionDone==='object'){for(const id of questHouseOrder)expansionDone[id]=!!data.expansionDone[id]}
 portalAwakened=expansionComplete();
 schoolUnlocked=!!data.schoolUnlocked&&portalAwakened;
 if(schoolUnlocked){schoolStep=Math.max(7,Math.min(16,Number(data.schoolStep)||7));schoolFinished=!!data.schoolFinished;schoolEnding=['empathy','reflection','action'].includes(data.schoolEnding)?data.schoolEnding:null;schoolRewardTotal=Math.max(0,Number(data.schoolRewardTotal)||0);schoolCheckpointLP=Number.isFinite(data.schoolCheckpointLP)?Math.max(0,Number(data.schoolCheckpointLP)):Math.max(0,lp-schoolRewardTotal);schoolAttempts=Math.max(0,Number(data.schoolAttempts)||0);if(data.schoolDecisions&&typeof data.schoolDecisions==='object'){for(const k of [8,11,14])if(['empathy','reflection','action'].includes(data.schoolDecisions[k]))schoolDecisions[k]=data.schoolDecisions[k]}}
 answers=Array.isArray(data.answers)?data.answers:[];failed=Number(data.failed)||0;
 scene=schoolUnlocked&&data.scene==='school'?'school':data.scene==='interior'?'interior':data.scene==='path'?'path':window.TLLHouseInteriors?.idFromScene(data.scene)?data.scene:'village';
 if(data.houseReturn&&Number.isFinite(data.houseReturn.x)&&Number.isFinite(data.houseReturn.y))houseReturn={x:Math.max(30,Math.min(738,data.houseReturn.x)),y:Math.max(40,Math.min(490,data.houseReturn.y))};
 if(data.player&&Number.isFinite(data.player.x)&&Number.isFinite(data.player.y))player={x:data.player.x,y:data.player.y};
 // Existing Chapter I saves made before the gate existed may be missing the Archive.
 // Move only unfinished fantasy players back to Guardian; keep all their earned rewards intact.
 if(!schoolUnlocked&&(scene==='path'||scene.startsWith('house-'))&&!villageRequirements()){
  scene='village';player={x:384,y:161};guardianPassApproved=false;
 } else if(!schoolUnlocked&&scene==='path'&&villageRequirements()&&!data.guardianPassApproved){
  // Their prior crossing counts as Guardian approval if the mandatory items were already secured.
  guardianPassApproved=true
 }
 if(scene==='school'&&!schoolFinished&&hp===0){schoolAttempts++;schoolStep=7;schoolDecisions={};schoolEnding=null;lp=schoolCheckpointLP??lp;schoolRewardTotal=0;hp=5;player={...(window.TLLSchoolWorld?.spawn||{x:404,y:470})}};
 $('#nickname').value=name;
 $('#start').classList.add('hidden');$('#game').classList.remove('hidden');ui();
 requestAnimationFrame(frame);
 }catch(e){console.warn('Tidak dapat memulihkan sesi sebelumnya.',e)}
}
restoreGame();
document.addEventListener('keydown',e=>key(e,true));document.addEventListener('keyup',e=>key(e,false));window.addEventListener('blur',()=>keys.clear());document.querySelectorAll('[data-dir]').forEach(el=>{let dir=el.dataset.dir;el.addEventListener('pointerdown',e=>{e.preventDefault();el.setPointerCapture(e.pointerId);keys.add(dir)});for(const ev of ['pointerup','pointercancel','lostpointercapture'])el.addEventListener(ev,()=>keys.delete(dir))});
})();