# PRD — Sistem Absensi Sekolah

**Platform:** Web  
**Framework:** Next.js  
**Scope:** Front-End Only  
**Target Pengguna:** Siswa  
**Status:** Perencanaan

## 1. Latar Belakang

Proses absensi siswa di sekolah sering masih dilakukan secara manual menggunakan kertas atau pencatatan yang kurang terstruktur. Hal tersebut dapat menyebabkan proses pencatatan menjadi kurang praktis dan menyulitkan siswa maupun pihak sekolah dalam melihat riwayat kehadiran.

Oleh karena itu, dibuat Sistem Absensi Siswa berbasis web yang memiliki tampilan sederhana, modern, dan mudah digunakan. Pada tahap awal, sistem hanya berfokus pada pengembangan front-end menggunakan Next.js. Data yang ditampilkan masih menggunakan data dummy dan belum terhubung dengan database.

## 2. Tujuan Produk

• Mempermudah siswa melakukan absensi.
• Menampilkan status kehadiran siswa.
• Menampilkan riwayat absensi.
• Menampilkan informasi profil siswa.
• Membuat tampilan sistem absensi yang modern dan responsive.
• Menjadi dasar untuk pengembangan sistem absensi dengan backend di tahap berikutnya.

## 3. Target Pengguna

Siswa sebagai pengguna utama. Siswa dapat login, melihat dashboard, melakukan absensi, melihat riwayat kehadiran, dan melihat profil. Guru dan admin belum termasuk dalam scope versi pertama.

## 4. Fitur Utama

A. Login
• NIS
• Password
• Tombol login
• Pesan error jika input kosong/salah
• Menggunakan dummy account untuk versi front-end

B. Dashboard
• Nama siswa
• NIS
• Kelas
• Jurusan
• Tanggal hari ini
• Status absensi hari ini
• Statistik hadir, izin, sakit, alfa
• Tombol “Absen Sekarang”

C. Absensi
• Nama siswa, kelas, tanggal, dan waktu
• Pilihan status: Hadir, Izin, Sakit, Alfa
• Tombol “Kirim Absensi”
• Notifikasi setelah absensi berhasil
• Data dapat disimpan sementara menggunakan localStorage

D. Riwayat Absensi
• Daftar absensi berdasarkan tanggal
• Filter berdasarkan bulan dan status

E. Profil
• Foto
• Nama
• NIS
• Kelas
• Jurusan
• Email
• Tombol Edit Profil

## 5. Struktur Halaman

/                       → Login
/dashboard              → Dashboard
/absensi                → Absensi
/riwayat                → Riwayat Absensi
/profil                 → Profil Siswa

## 6. Navigasi

Desktop menggunakan sidebar yang berisi Dashboard, Absensi, Riwayat, Profil, dan Logout. Pada perangkat mobile, navigasi menggunakan bottom navigation.

## 7. Desain UI/UX

Gaya desain: modern, minimalis, bersih, mudah digunakan, dan responsive.

Warna:
• Primary: Biru
• Background: Putih / abu-abu muda
• Success: Hijau
• Warning: Kuning
• Danger: Merah
• Text: Hitam / abu-abu

Status:
🟢 Hadir
🔵 Izin
🟡 Sakit
🔴 Alfa

## 8. Teknologi

Next.js, JavaScript, React, CSS, HTML, dan LocalStorage. Tidak menggunakan Tailwind CSS, Bootstrap, database, backend, atau API eksternal pada versi pertama.

## 9. Struktur Project

app/
├── page.js
├── dashboard/
│   └── page.js
├── absensi/
│   └── page.js
├── riwayat/
│   └── page.js
├── profil/
│   └── page.js
├── layout.js
└── globals.css

components/
├── Navbar.js
├── Sidebar.js
├── AttendanceCard.js
└── StatCard.js

## 10. Data Dummy

const siswa = {
  nama: "Hafiz Indrasta",
  nis: "123456",
  kelas: "XII RPL 1",
  jurusan: "Rekayasa Perangkat Lunak"
};

const absensi = [
  {
    tanggal: "11 Agustus 2026",
    jam: "07:10",
    status: "Hadir"
  },
  {
    tanggal: "10 Agustus 2026",
    jam: "07:05",
    status: "Hadir"
  }
];

## 11. Functional Requirements

FR-01 — Login: Siswa dapat masuk menggunakan NIS dan password.
FR-02 — Dashboard: Sistem menampilkan informasi siswa.
FR-03 — Absensi: Siswa dapat memilih status kehadiran.
FR-04 — Riwayat: Sistem menampilkan riwayat absensi.
FR-05 — Filter: Siswa dapat memfilter riwayat.
FR-06 — Profil: Sistem menampilkan data siswa.
FR-07 — Logout: Siswa dapat keluar dari sistem.
FR-08 — Responsive: Sistem dapat digunakan di HP dan desktop.

## 12. Non-Functional Requirements

• Responsive pada mobile, laptop, dan desktop.
• Halaman cepat dimuat.
• Tidak menggunakan library yang tidak diperlukan.
• Komponen dibuat reusable.
• Siswa dapat memahami penggunaan sistem tanpa panduan khusus.

## 13. Batasan Versi 1

Belum mencakup database, backend, authentication asli, dashboard guru, dashboard admin, rekap seluruh siswa, export Excel/PDF, notifikasi WhatsApp, face recognition, dan validasi lokasi/GPS.

## 14. Roadmap Pengembangan

Phase 1 — UI/UX: Planning → Wireframe → Login → Dashboard → Absensi → Riwayat → Profil.

Phase 2 — Front-End Functionality: Dummy Login → LocalStorage → Submit Absensi → Riwayat Dinamis → Filter → Responsive.

Phase 3 — Backend: Next.js Front-End → API → Database → Authentication.

Phase 4 — Admin & Guru: Data siswa, data kelas, rekap absensi, laporan, daftar siswa, absensi, dan rekap kelas.

## 15. MVP

Fitur wajib versi pertama: Login → Dashboard → Absensi → Riwayat → Profil → Logout.

Jika seluruh fitur tersebut berjalan dengan baik dan responsive, maka MVP Front-End dianggap selesai.

## 16. Target Akhir

Sistem menyediakan alur sederhana: Login → Dashboard → Absensi / Riwayat / Profil → Logout. Produk akhir ditujukan sebagai front-end sistem absensi siswa yang siap dikembangkan lebih lanjut dengan backend dan database.

