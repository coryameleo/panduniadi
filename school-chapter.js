/* The Lost Light v0.5.0 — Chapter II story data.
 * The decisions in quests 08/11/14 are narrative branches, NOT psychological assessments.
 */
(()=>{'use strict';
const quests=[
 {n:7,title:'The Familiar Gate',place:'Gerbang Utama',speaker:'Penjaga Gerbang',kind:'intro',scene:'Kamu melangkah melewati cahaya portal. Sebuah gerbang sekolah yang sangat kamu kenal muncul di hadapanmu.',dialog:'Selamat datang di SMAN 1 Cilegon! Cahaya yang kamu bawa akan membuat sekolah ini lebih hangat. Mulailah dari lapangan tengah.',reply:'Ini... sekolahku sendiri! Aku akan menjelajahi setiap sudutnya.',reward:30},
 {n:8,title:'Echoes in the Courtyard',place:'Lapangan Tengah',speaker:'Rani',kind:'branch',scene:'Seorang siswa duduk sendiri setelah diejek sekelompok teman. Rani meminta bantuanmu agar ia tidak merasa sendirian.',dialog:'Kalau kamu melihat ini terjadi, langkah positif pertama seperti apa yang ingin kamu lakukan?',choices:[
  {text:'Duduk menemani siswa itu, mendengarkan dan menguatkannya.',type:'empathy',response:'Rani: Kehadiranmu membuatnya merasa didengar. Ia tidak lagi sendirian.'},
  {text:'Mengajak siswa bicara secara pribadi, lalu membantunya menentukan orang dewasa tepercaya untuk dihubungi.',type:'reflection',response:'Rani: Kalian menyusun langkah aman, tanpa menyebarkan ceritanya.'},
  {text:'Mengajak teman lain menghentikan ejekan secara aman dan melaporkannya kepada guru.',type:'action',response:'Rani: Bersama-sama kalian memilih tindakan aman dan melibatkan orang dewasa.'}
 ],reward:45},
 {n:9,title:'The Quiet Shelf',place:'Perpustakaan',speaker:'Dimas',kind:'objective',topic:'Ruminasi dan self-talk',scene:'Dimas terus mengulang kejadian memalukan di kepalanya, sampai sulit kembali fokus membaca.',dialog:'Apa bantuan paling bermanfaat untuk menghadapi pikiran yang berulang?',choices:[
  'Menyuruh Dimas berhenti memikirkan masalahnya begitu saja.',
  'Membantu Dimas mengenali pikirannya, mengambil jeda, dan memilih langkah kecil yang bisa dikendalikan.',
  'Membuatnya membahas kejadian itu berkali-kali tanpa mencari cara mengatasinya.'
 ],correct:1,hint:'Ruminasi adalah pola berpikir berulang yang sering tidak menghasilkan penyelesaian. Ambil jeda, beri nama perasaan, dan pilih langkah yang bisa dilakukan.',reward:45},
 {n:10,title:'Crossroads at the Canteen',place:'Kantin',speaker:'Nadia',kind:'objective',topic:'Tekanan teman sebaya',scene:'Teman Nadia mendesaknya ikut mengolok seseorang agar diterima kelompok.',dialog:'Respons asertif dan aman mana yang paling baik?',choices:[
  'Ikut mengejek agar diterima.',
  'Diam lalu membagikan ejekan itu ke grup kelas.',
  'Menolak dengan tegas dan sopan, lalu mencari dukungan jika tekanan berlanjut.'
 ],correct:2,hint:'Komunikasi asertif menjaga batas diri dan menghormati orang lain. Penolakan dapat disampaikan tanpa mempermalukan siapa pun.',reward:45},
 {n:11,title:'A Moment to Breathe',place:'Koridor Timur',speaker:'Salsa',kind:'branch',scene:'Salsa merasa kewalahan dengan berbagai tuntutan sekolah dan ingin menemukan cara sehat untuk kembali tenang.',dialog:'Cara dukungan seperti apa yang ingin kamu tawarkan?',choices:[
  {text:'Menemani Salsa dan mendengarkan tanpa menghakimi.',type:'empathy',response:'Salsa: Terima kasih, rasanya lebih ringan ketika ada yang mau mendengarkan.'},
  {text:'Mengajaknya berhenti sejenak, mengenali perasaan, lalu menulis satu langkah kecil yang realistis.',type:'reflection',response:'Salsa: Sekarang aku lebih paham apa yang bisa kulakukan lebih dulu.'},
  {text:'Membantu Salsa menghubungi guru atau orang dewasa tepercaya untuk membicarakan beban yang dihadapi.',type:'action',response:'Salsa: Aku punya dukungan untuk membuat rencana yang lebih aman.'}
 ],reward:45},
 {n:12,title:'The Clock and the Desk',place:'Koridor Barat',speaker:'Fikri',kind:'objective',topic:'Manajemen waktu',scene:'Fikri punya beberapa tugas dengan tenggat berbeda dan bingung harus mulai dari mana.',dialog:'Bagaimana sebaiknya Fikri menyusun waktunya?',choices:[
  'Mengurutkan tenggat dan kepentingan, memecah tugas, dan menyediakan jeda realistis.',
  'Mengerjakan tugas secara acak sampai malam tanpa istirahat.',
  'Mengabaikan tugas terdekat karena terasa sulit.'
 ],correct:0,hint:'Prioritas, langkah kecil, dan istirahat membantu membangun jadwal yang bisa dijalankan.',reward:45},
 {n:13,title:'Digital Shadows',place:'Taman Tengah',speaker:'Alya',kind:'objective',topic:'Cyberbullying',scene:'Alya menunjukkan tangkapan layar komentar kejam yang diterima temannya di media sosial.',dialog:'Apa tindakan paling aman dan bertanggung jawab?',choices:[
  'Menyebarkan tangkapan layar agar semua orang ikut marah.',
  'Membalas pelaku dengan hinaan yang lebih keras.',
  'Mendukung korban, menyimpan bukti dengan aman, melaporkan konten, dan mencari bantuan orang dewasa tepercaya.'
 ],correct:2,hint:'Hindari membalas atau menyebarkan ulang perundungan. Prioritaskan keamanan, dukungan kepada korban, serta pelaporan yang tepat.',reward:45},
 {n:14,title:'The Counseling Key',place:'Ruang Guru / BK',speaker:'Pak Pandu',kind:'branch',scene:'Di Ruang Guru, Pak Pandu mengajakmu memikirkan bagaimana cahaya bisa terus hidup bahkan setelah game berakhir.',dialog:'Jika kamu bisa memulai satu perubahan positif di sekolah, jalan mana yang kamu pilih?',choices:[
  {text:'Membangun kebiasaan saling mendengar dan mendampingi teman.',type:'empathy',response:'Pak Pandu: Ruang yang aman dimulai dari kesediaan kita untuk mendengar.'},
  {text:'Membuat ruang refleksi supaya siswa mampu memahami kebutuhan serta batasnya sendiri.',type:'reflection',response:'Pak Pandu: Memahami diri membantu siswa memilih dukungan yang dibutuhkan.'},
  {text:'Menggerakkan aksi bersama dan menghubungkan siswa dengan bantuan yang tersedia.',type:'action',response:'Pak Pandu: Perubahan akan lebih kuat jika dikerjakan bersama.'}
 ],reward:45},
 {n:15,title:'The Last Light',place:'Lapangan Tengah',speaker:'Guardian',kind:'final',scene:'Cahaya dari Village of Light berkilau di atas lapangan SMAN 1 Cilegon. Setiap keputusan yang kamu buat membentuk jejak yang berbeda.',dialog:'Cahaya tidak hanya ditemukan, tetapi dibagikan. Sekarang lihat bagaimana pilihanmu membawa perubahan.',reward:100}
];
const endings={
 empathy:{title:'Jembatan Empati',subtitle:'Cahayamu tumbuh lewat hubungan yang hangat.',story:'Kamu membantu siswa membangun ruang saling mendengar. Di sekolah, lebih banyak teman berani bercerita dan meminta dukungan tanpa takut dihakimi.'},
 reflection:{title:'Penjaga Kesadaran',subtitle:'Cahayamu tumbuh lewat refleksi dan pengenalan diri.',story:'Kamu mengajak teman mengenali emosi, kebutuhan, dan pilihan yang realistis. Sekolah memiliki lebih banyak ruang untuk bertumbuh tanpa harus merasa sempurna.'},
 action:{title:'Pelopor Cahaya',subtitle:'Cahayamu tumbuh lewat tindakan bersama.',story:'Kamu menghubungkan siswa, teman, dan guru untuk menciptakan perubahan aman. Langkah kecil yang dilakukan bersama menyalakan cahaya di berbagai sudut sekolah.'}
};
window.TLLSchoolStory=Object.freeze({quests,endings,forQuest:n=>quests.find(q=>q.n===n)||null,chooseEnding:decisions=>{
 const counts={empathy:0,reflection:0,action:0};for(const k of [8,11,14]){if(counts[decisions[k]]!==undefined)counts[decisions[k]]++}
 const top=Math.max(...Object.values(counts));const tied=Object.keys(counts).filter(k=>counts[k]===top);
 // An exact tie prioritizes the final choice, giving the final BK conversation narrative significance.
 return tied.includes(decisions[14])?decisions[14]:tied[0]||'empathy'
}});
})();