# Setup multiplayer The Lost Light (prototype v0.0.6)

Game masih dapat dimainkan **single-player** tanpa Firebase. Agar HP dan laptop saling melihat, proyek Firebase harus dihubungkan lebih dahulu.

## 1. Buat proyek Firebase
1. Buka https://console.firebase.google.com/ lalu pilih **Add project**.
2. Gunakan paket **Spark (no-cost)**, tidak perlu mendaftarkan kartu pembayaran untuk prototipe ini.
3. Buka **Project settings** dan daftarkan **Web app** (`</>`). Salin properti Firebase web configuration: `apiKey`, `authDomain`, `projectId`, `appId`.
4. Buka **Build → Realtime Database**, buat database, pilih lokasi, dan catat **databaseURL**. Jangan membiarkan test mode terbuka untuk publik.

## 2. Aktifkan login anonim
Di Firebase **Authentication → Sign-in method**, aktifkan **Anonymous**. Siswa tidak perlu akun email; Firebase akan membuat identitas sementara di belakang layar.

## 3. Pasang database rules
Buka **Realtime Database → Rules**. Salin isi file `firebase.rules.json` pada repository ke editor Rules dan klik **Publish**. Rules hanya mengizinkan pengguna autentikasi membaca daftar pemain dan menulis posisinya sendiri. **Jangan** memakai Rules publik `".read": true, ".write": true`.

**Penting**: kode room bukan kata sandi dan rules prototipe ini belum melakukan otorisasi guru, pengaturan kelas, atau enforcement server-side maksimal 40 peserta. Jangan menyimpan jawaban konseling atau data pribadi sensitif di database room.

## 4. Hubungkan konfigurasi
Di GitHub, buka `firebase-config.js`, klik Edit, lalu ganti nilai kosong dengan nilai Firebase Web App kamu. Konfigurasi *web client* Firebase (termasuk apiKey) merupakan identifier publik yang aman diterbitkan dengan rules ketat. Jangan pernah menaruh service-account private key, access token admin, atau password guru di repository.

Contoh:
```javascript
window.TLL_FIREBASE_CONFIG = {
  apiKey: "WEB_API_KEY_DARI_FIREBASE",
  authDomain: "PROJECT_ID.firebaseapp.com",
  databaseURL: "https://DATABASE_NAME.REGION.firebasedatabase.app",
  projectId: "PROJECT_ID",
  appId: "WEB_APP_ID"
};
```

## 5. Test dua perangkat
1. Deploy GitHub Pages (branch main, root).
2. Buka game di laptop, masukkan nama dan klik **Begin Adventure**.
3. Pada panel multiplayer, klik **New Room → Join Room → Copy Link**.
4. Kirim link tersebut ke HP, gunakan nickname berbeda, klik **Begin Adventure → Join Room**.
5. Perhatikan penghitung pemain online dan gerak karakter dari masing-masing perangkat. Karakter hanya terlihat jika berada dalam **scene** yang sama (desa atau interior Balai Desa).

## Batasan
- Sinkronisasi posisi diperkirakan maksimal sekitar 4 update/detik per karakter yang bergerak, dengan listener bersama per room.
- Belum ada server resmi untuk menegakkan kapasitas 40 secara atomik; pengecekan kapasitas saat join hanya validasi awal.
- Nama panggilan bisa sama dan tidak memverifikasi identitas siswa. Jangan gunakan sebagai bukti kehadiran atau nilai resmi.
- Hanya posisi, avatar, nickname, dan scene yang disinkronkan. Quest, soal, nilai, dan dashboard guru masih lokal.
- Karakter keluar akan dihapus oleh Firebase `onDisconnect` saat koneksi terputus, dengan kemungkinan jeda.
- Paket Spark gratis mempunyai kuota, termasuk 100 koneksi simultan. Sesi kelas nyata harus diuji dan penggunaan kuota dipantau.
