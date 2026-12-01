# The Lost Light

Educational Adventure RPG for SMA — **prototype v0.0.1**.

## Play
Open `index.html` in your browser or deploy via GitHub Pages. No dependencies are required.

- Enter a nickname and choose one of eight simple avatars.
- Walk using WASD/arrow keys or touch directional controls.
- Approach NPCs and use E/Space/INTERACT.
- Speak to Guardian, then Pak Lurah; answer two BK questions to earn a Light Fragment.
- Click the key icon for the **local teacher demo** (demo PIN: `1234`).
- Edit the first question locally or export local results as CSV (opens in Excel).

## Current limitations
This is a **single-player vertical-slice prototype**, not a production classroom game. Online multiplayer, teacher authentication, room controls, cloud question publishing, class analytics, final pixel art assets, sound, and school map are not implemented yet.

The PIN is visible in source code and **is not secure authentication**. Never store sensitive student answers in this demo. Data stays in browser localStorage; clearing it can erase saved settings. CSV export is not a native XLSX file.

## Development
Changes are prepared on `dev/the-lost-light-v0.0.1` for review before merging into `main`.

## Victory Screen & Leaderboard (v0.0.7)

Once **Quest 03: The Broken Bond** is complete, a full-screen `SELAMAT!` ending appears with confetti, Light Points, a player title, and a room leaderboard. Use **Kembali ke Desa** to keep exploring; the `🏆 Hasil` shortcut reopens the ending. The ending currently marks the completion of the **three-quest prototype**, not the planned eight-quest full story.

If the player joined a Firebase multiplayer room, their score is submitted once to `rooms/<roomCode>/results/<anonymousUid>` and everyone in the room sees the same rankings. Rankings show completed players only. If playing alone or offline, the ending displays only the local result.

**Firebase setup change:** You must update your Realtime Database Rules with the newest `firebase.rules.json` from this branch (and click **Publish**), or the shared leaderboard will not load. The position syncing rules remain in place.

**Prototype limitations:** scores are currently reported by the browser and are **not verified by a trusted server**; players could manipulate them. The leaderboard is for playtesting, not official grading or student assessment. Scores are retained after disconnect; there is not yet a teacher-controlled room reset. No private BK reflection answers are published to the leaderboard. Avoid using recognizable full names; use nicknames.

**Verification:** Source syntax, HTML element references, and integration hooks were checked; end-to-end multiplayer behavior must still be tested on two devices after publishing Firebase Rules.

## Update v0.0.8 — Class leaderboard, keyboard, reconnect

- Tombol **🏆 Leaderboard** selalu muncul dalam game. Daftar kini menampilkan semua peserta yang sudah bergabung dengan room, termasuk yang masih dalam proses Quest 1–3, beserta Light Points, status, dan jumlah quest.
- Setelah Quest 03, masing-masing pemain menerima layar **SELAMAT!** dan confetti; pengguna lain menerima notifikasi singkat ketika teman selesai. Guru dan siswa dapat membuka leaderboard tanpa menamatkan game.
- Leaderboard memakai `rooms/<code>/standings/<anonymousUid>` yang tetap ada ketika pemain offline. Daftar **online** adalah fitur berbeda dan hanya menampilkan koneksi aktif.
- Saat jaringan HP putus dan tersambung kembali, kehadiran otomatis didaftarkan kembali. Progres satu tab disimpan dalam `sessionStorage`, agar ketika tab dimuat ulang game dan room bisa dipulihkan. Jika browser menghapus penyimpanan, tab ditutup permanen, atau sesi autentikasi anonim berubah, pemulihan mungkin tidak berhasil.
- Tombol **E / Space / WASD** hanya berlaku saat layar game aktif dan fokus bukan pada field input, textarea, atau kontrol edit lain.

### WAJIB: Realtime Database Rules
Setelah merge, buka Firebase Console → Realtime Database → Rules. **Ganti seluruh Rules** dengan file `firebase.rules.json` versi v0.0.8 ini, lalu klik **Publish**. Rules sebelumnya tidak mengenali path `standings`, sehingga leaderboard akan menolak read/write. Jangan menggunakan aturan publik.

### Batasan
- Skor dan progres masih dihitung di browser dan **belum anti-cheat**. Jangan gunakan untuk menentukan nilai akademik resmi.
- Sesi di browser yang benar-benar ditutup tidak dapat menampilkan gerakan live, meskipun nama dan peringkatnya tersimpan.
- Room saat ini tidak memiliki reset resmi; gunakan kode room baru pada setiap kelas.
- Dua tab dari browser/profile Firebase yang sama dapat menggunakan Anonymous UID yang sama. Untuk menguji dua karakter dari satu perangkat, gunakan profil browser terpisah atau private window.
- Sinkronisasi sudah melalui kode tetapi belum diuji dengan puluhan perangkat atau semua kondisi sleep di iOS/Android.
