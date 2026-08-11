// =============================================
// DATA DUMMY & KONSTANTA SISTEM ABSENSI
// Front-end only — belum terhubung ke database
// =============================================

// Dummy account untuk login
export const DUMMY_ACCOUNT = {
  nis: "123456",
  password: "123456",
};

// Data profil siswa (sesuai PRD)
export const SISWA = {
  nama: "Hafiz Indrasta",
  nis: "123456",
  kelas: "XII RPL 1",
  jurusan: "Rekayasa Perangkat Lunak",
  email: "hafiz.indrasta@student.sch.id",
};

// Daftar siswa satu kelas (dummy) untuk fitur absensi kelas
export const DAFTAR_SISWA = [
  { nis: "123456", nama: "Hafiz Indrasta" },
  { nis: "123457", nama: "Alya Rahmawati" },
  { nis: "123458", nama: "Bima Aditya" },
  { nis: "123459", nama: "Citra Lestari" },
  { nis: "123460", nama: "Dimas Pratama" },
  { nis: "123461", nama: "Eka Sapitri" },
  { nis: "123462", nama: "Fajar Nugroho" },
  { nis: "123463", nama: "Gita Permata" },
  { nis: "123464", nama: "Hendra Gunawan" },
  { nis: "123465", nama: "Intan Permata Sari" },
  { nis: "123466", nama: "Joko Susilo" },
  { nis: "123467", nama: "Kirana Dewi" },
];

// Definisi status absensi
// key        label          emoji   warna CSS
export const STATUS_LIST = [
  { key: "hadir", label: "Hadir", emoji: "🟢", className: "status-hadir" },
  { key: "izin", label: "Izin", emoji: "🔵", className: "status-izin" },
  { key: "sakit", label: "Sakit", emoji: "🟡", className: "status-sakit" },
  { key: "alfa", label: "Tidak Hadir", emoji: "🔴", className: "status-alfa" },
];

export function getStatus(key) {
  return STATUS_LIST.find((s) => s.key === key) || null;
}

// =============================================
// HELPER TANGGAL & WAKTU
// =============================================

const BULAN_ID = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

const HARI_ID = [
  "Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu",
];

// Format: "Selasa, 11 Agustus 2026"
export function formatTanggal(date) {
  const d = new Date(date);
  return `${HARI_ID[d.getDay()]}, ${d.getDate()} ${BULAN_ID[d.getMonth()]} ${d.getFullYear()}`;
}

// Format: "11 Agustus 2026" (tanpa hari)
export function formatTanggalPendek(date) {
  const d = new Date(date);
  return `${d.getDate()} ${BULAN_ID[d.getMonth()]} ${d.getFullYear()}`;
}

// Format: "11/08/2026"
export function formatTanggalISO(date) {
  const d = new Date(date);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
}

// Format jam: "07:10"
export function formatJam(date) {
  const d = new Date(date);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

// Kunci tanggal untuk localStorage: "YYYY-MM-DD"
export function keyTanggal(date) {
  const d = new Date(date);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

// Daftar nama bulan untuk dropdown filter
export const NAMA_BULAN = BULAN_ID;

// =============================================
// DATA RIWAYAT DUMMY (seed awal)
// =============================================

function makeDate(offsetHari, jam, menit = 0) {
  const d = new Date();
  d.setDate(d.getDate() - offsetHari);
  d.setHours(jam, menit, 0, 0);
  return d;
}

// Riwayat absensi dummy beberapa hari terakhir (relatif terhadap hari ini)
export function buatRiwayatDummy() {
  const seed = [
    { offset: 7, jam: 7, menit: 10, status: "hadir" },
    { offset: 6, jam: 7, menit: 5, status: "hadir" },
    { offset: 5, jam: 7, menit: 12, status: "hadir" },
    { offset: 4, jam: 7, menit: 8, status: "izin" },
    { offset: 3, jam: 7, menit: 15, status: "hadir" },
    { offset: 2, jam: 7, menit: 20, status: "sakit" },
    { offset: 1, jam: 7, menit: 6, status: "hadir" },
  ];
  return seed.map((s) => {
    const d = makeDate(s.offset, s.jam, s.menit);
    return {
      tanggalKey: keyTanggal(d),
      tanggal: formatTanggal(d),
      tanggalPendek: formatTanggalPendek(d),
      jam: formatJam(d),
      status: s.status,
      nis: SISWA.nis,
      nama: SISWA.nama,
    };
  });
}
