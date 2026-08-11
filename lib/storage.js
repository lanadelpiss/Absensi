// =============================================
// HELPER LOCALSTORAGE
// Semua data disimpan sementara di browser
// =============================================

import { buatRiwayatDummy, DAFTAR_SISWA, keyTanggal } from "./data";

const KEYS = {
  session: "absensi_session",
  records: "absensi_records",
  today: "absensi_today",
  profile: "absensi_profile",
  siswa: "absensi_siswa",
};

function safeGet(key) {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function safeSet(key, value) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage penuh / tidak tersedia — abaikan
  }
}

// =============================================
// SESSION LOGIN
// =============================================

export function login(nis, nama) {
  safeSet(KEYS.session, { nis, nama, loginAt: new Date().toISOString() });
}

export function logout() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEYS.session);
}

export function getSession() {
  return safeGet(KEYS.session);
}

// =============================================
// RIWAYAT ABSENSI
// =============================================

// Ambil riwayat; jika belum ada, seed dengan data dummy
export function getRiwayat() {
  const existing = safeGet(KEYS.records);
  if (existing && existing.length > 0) return existing;
  const dummy = buatRiwayatDummy();
  safeSet(KEYS.records, dummy);
  return dummy;
}

// Tambahkan record absensi baru (untuk siswa yang login)
export function tambahRecord(record) {
  const riwayat = getRiwayat();
  // Cegah duplikat di tanggal yang sama
  const tanpaDuplikat = riwayat.filter(
    (r) => !(r.tanggalKey === record.tanggalKey && r.nis === record.nis)
  );
  const baru = [record, ...tanpaDuplikat];
  safeSet(KEYS.records, baru);
  return baru;
}

// Update status record yang sudah ada di tanggal & siswa yang sama
export function updateRecord(tanggalKey, nis, patch) {
  const riwayat = getRiwayat();
  const baru = riwayat.map((r) =>
    r.tanggalKey === tanggalKey && r.nis === nis ? { ...r, ...patch } : r
  );
  safeSet(KEYS.records, baru);
  return baru;
}

// =============================================
// ABSENSI HARI INI (untuk seluruh daftar siswa)
// Struktur: { "YYYY-MM-DD": [{ nis, status }] }
// =============================================

export function getAbsensiHariIni() {
  return safeGet(KEYS.today) || {};
}

export function setAbsensiHariIni(map) {
  safeSet(KEYS.today, map);
}

// =============================================
// PROFIL SISWA (bisa diedit user)
// =============================================

export function getProfile() {
  return safeGet(KEYS.profile);
}

export function setProfile(profil) {
  safeSet(KEYS.profile, profil);
}

// =============================================
// DAFTAR SISWA (bisa ditambah/diubah user)
// Seed awal: DAFTAR_SISWA dari data.js
// =============================================

export function getDaftarSiswa() {
  const existing = safeGet(KEYS.siswa);
  // Array kosong pun sah (user bisa menyimpan daftar kosong)
  if (Array.isArray(existing)) {
    return existing;
  }
  // Seed default jika belum pernah disimpan
  const seed = DAFTAR_SISWA.map((s) => ({ ...s }));
  safeSet(KEYS.siswa, seed);
  return seed;
}

export function setDaftarSiswa(list) {
  safeSet(KEYS.siswa, list);
  return list;
}

export { keyTanggal };
