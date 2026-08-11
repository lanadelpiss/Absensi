"use client";

import { useEffect, useMemo, useState } from "react";
import useAuth from "@/lib/useAuth";
import Navbar from "@/components/Navbar";
import {
  STATUS_LIST,
  SISWA,
  formatTanggal,
  formatJam,
  keyTanggal,
} from "@/lib/data";
import {
  getAbsensiHariIni,
  setAbsensiHariIni,
  tambahRecord,
  getDaftarSiswa,
  setDaftarSiswa,
} from "@/lib/storage";

const WARNA_AVATAR = [
  "#2563eb", "#16a34a", "#d97706", "#dc2626", "#7c3aed",
  "#0891b2", "#db2777", "#65a30d", "#ea580c", "#4f46e5",
  "#0d9488", "#9333ea",
];

export default function AbsensiPage() {
  const { user } = useAuth();
  const todayKey = keyTanggal(new Date());

  // daftar siswa dari localStorage (lazy init agar tidak setState di dalam effect)
  const [siswaList, setSiswaList] = useState(() => getDaftarSiswa());
  // status absensi hari ini (lazy init — halaman hanya dirender di client)
  const [statusMap, setStatusMap] = useState(() => {
    const map = getAbsensiHariIni();
    if (map[todayKey]) {
      const data = {};
      map[todayKey].forEach((item) => {
        data[item.nis] = item.status;
      });
      return data;
    }
    return {};
  });
  const [jam, setJam] = useState(() => formatJam(new Date()));
  const [saved, setSaved] = useState(
    () => Boolean(getAbsensiHariIni()[todayKey])
  );
  const [toast, setToast] = useState(null);
  const [saving, setSaving] = useState(false);

  // State modal tambah/edit siswa
  const [showModal, setShowModal] = useState(false);
  const [editNis, setEditNis] = useState(null); // nis asli saat mode edit
  const [formNis, setFormNis] = useState("");
  const [formNama, setFormNama] = useState("");
  const [modalError, setModalError] = useState("");

  // Tampilkan toast lalu hilangkan
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Ringkasan jumlah per status (live)
  const ringkasan = useMemo(() => {
    const r = { hadir: 0, izin: 0, sakit: 0, alfa: 0 };
    Object.values(statusMap).forEach((s) => {
      if (r[s] !== undefined) r[s] += 1;
    });
    return r;
  }, [statusMap]);

  function pilihStatus(nis, status) {
    setStatusMap((prev) => ({ ...prev, [nis]: status }));
    setSaved(false);
  }

  // Hapus pilihan (batalkan status siswa)
  function hapusPilihan(nis) {
    setStatusMap((prev) => {
      const next = { ...prev };
      delete next[nis];
      return next;
    });
    setSaved(false);
  }

  function simpanAbsensi() {
    // Validasi: semua siswa harus punya status
    const belumDijawab = siswaList.filter((s) => !statusMap[s.nis]);
    if (belumDijawab.length > 0) {
      setToast({
        type: "error",
        text: `${belumDijawab.length} siswa belum dipilih statusnya.`,
      });
      return;
    }

    setSaving(true);
    setTimeout(() => {
      // Simpan ke localStorage (map per tanggal)
      const map = getAbsensiHariIni();
      map[todayKey] = siswaList.map((s) => ({
        nis: s.nis,
        status: statusMap[s.nis],
      }));
      setAbsensiHariIni(map);

      // Catat juga untuk riwayat pribadi siswa yang login
      const statusSaya = statusMap[user?.nis];
      if (statusSaya && user) {
        const now = new Date();
        tambahRecord({
          tanggalKey: todayKey,
          tanggal: formatTanggal(now),
          tanggalPendek: formatTanggal(now),
          jam: formatJam(now),
          status: statusSaya,
          nis: user.nis,
          nama: user.nama,
        });
      }

      setSaved(true);
      setSaving(false);
      setToast({
        type: "success",
        text: `Absensi berhasil disimpan untuk ${siswaList.length} siswa!`,
      });
    }, 700);
  }

  // ===================== TAMBAH / EDIT SISWA =====================

  function bukaModalTambah() {
    setEditNis(null);
    setFormNis("");
    setFormNama("");
    setModalError("");
    setShowModal(true);
  }

  function bukaModalEdit(siswa) {
    setEditNis(siswa.nis);
    setFormNis(siswa.nis);
    setFormNama(siswa.nama);
    setModalError("");
    setShowModal(true);
  }

  function tutupModal() {
    setShowModal(false);
    setModalError("");
  }

  function simpanSiswa(e) {
    e.preventDefault();
    const nis = formNis.trim();
    const nama = formNama.trim();

    if (!nis || !nama) {
      setModalError("NIS dan Nama wajib diisi.");
      return;
    }

    // NIS tidak boleh duplikat dengan siswa lain (kecuali dirinya sendiri saat edit)
    const nisDuplikat = siswaList.some(
      (s) => s.nis === nis && s.nis !== editNis
    );
    if (nisDuplikat) {
      setModalError("NIS sudah digunakan siswa lain. Gunakan NIS yang berbeda.");
      return;
    }

    if (editNis) {
      // Mode edit: ubah data siswa lama
      const baru = siswaList.map((s) =>
        s.nis === editNis ? { nis, nama } : s
      );
      setSiswaList(baru);
      setDaftarSiswa(baru);

      // Ikut pindahkan status absensi jika NIS diubah
      setStatusMap((prev) => {
        if (editNis === nis) return prev;
        const next = { ...prev };
        if (next[editNis] !== undefined) {
          next[nis] = next[editNis];
          delete next[editNis];
        }
        return next;
      });

      // Sinkronkan juga data absensi tersimpan hari ini (NIS lama → baru)
      if (editNis !== nis) {
        const map = getAbsensiHariIni();
        if (map[todayKey]) {
          map[todayKey] = map[todayKey].map((item) =>
            item.nis === editNis ? { ...item, nis } : item
          );
          setAbsensiHariIni(map);
        }
        setSaved(false);
      }

      setToast({ type: "success", text: `Siswa "${nama}" berhasil diubah.` });
    } else {
      // Mode tambah: tambahkan siswa baru
      const baru = [...siswaList, { nis, nama }];
      setSiswaList(baru);
      setDaftarSiswa(baru);
      setToast({ type: "success", text: `Siswa "${nama}" berhasil ditambahkan.` });
    }

    tutupModal();
  }

  return (
    <>
      <Navbar
        title="Absensi"
        user={user}
        subtitle="Absen kehadiran siswa hari ini"
      />

      {toast && (
        <div className={`toast ${toast.type === "success" ? "toast-success" : "toast-error"}`}>
          {toast.type === "success" ? "✅" : "⚠️"} {toast.text}
        </div>
      )}

      {/* Toolbar: tanggal, jam, dan tombol tambah siswa */}
      <div className="absensi-toolbar">
        <div>
          <h3 style={{ fontSize: 16, fontWeight: 700 }}>
            📅 {formatTanggal(new Date())}
          </h3>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>
            Kelas {SISWA.kelas} · {SISWA.jurusan} · {siswaList.length} siswa
          </p>
        </div>
        <div className="absensi-toolbar-right">
          <span className="absensi-clock">🕐 {jam}</span>
          <button className="btn btn-primary" onClick={bukaModalTambah}>
            ➕ Tambah Siswa
          </button>
        </div>
      </div>

      {/* Ringkasan live */}
      <div className="ringkasan-grid">
        {STATUS_LIST.map((s) => (
          <div key={s.key} className={`ringkasan-item r-${s.key}`}>
            <div className="ringkasan-value">{ringkasan[s.key]}</div>
            <div className="ringkasan-label">{s.emoji} {s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabel daftar siswa */}
      <div className="absensi-table-wrap">
        {siswaList.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">👥</span>
            <p style={{ fontWeight: 600, color: "var(--text)" }}>
              Belum ada siswa terdaftar
            </p>
            <p style={{ fontSize: 13, marginTop: 4 }}>
              Klik tombol &quot;Tambah Siswa&quot; untuk menambahkan siswa pertama.
            </p>
          </div>
        ) : (
          <table className="absensi-table">
            <thead>
              <tr>
                <th>Siswa</th>
                <th>NIS</th>
                <th style={{ textAlign: "right" }}>Status Kehadiran</th>
              </tr>
            </thead>
            <tbody>
              {siswaList.map((siswa, idx) => {
                const selected = statusMap[siswa.nis];
                const avatarColor = WARNA_AVATAR[idx % WARNA_AVATAR.length];
                return (
                  <tr key={siswa.nis}>
                    <td>
                      <div className="siswa-cell">
                        <div
                          className="siswa-avatar"
                          style={{ background: avatarColor }}
                        >
                          {siswa.nama.charAt(0)}
                        </div>
                        <div>
                          <div className="siswa-nama">
                            {siswa.nama}
                            {siswa.nis === user?.nis && (
                              <span style={{ fontSize: 11, color: "var(--primary)", fontWeight: 700, marginLeft: 6 }}>
                                (Anda)
                              </span>
                            )}
                          </div>
                          <div className="siswa-actions">
                            <button
                              className="siswa-action-btn"
                              title="Ubah data siswa"
                              onClick={() => bukaModalEdit(siswa)}
                            >
                              ✏️
                            </button>
                            {selected && (
                              <button
                                onClick={() => hapusPilihan(siswa.nis)}
                                style={{ color: "var(--text-muted)", textDecoration: "underline", fontSize: 11 }}
                              >
                                batalkan
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="siswa-nis">{siswa.nis}</td>
                    <td>
                      <div className="status-btn-group" style={{ justifyContent: "flex-end" }}>
                        {STATUS_LIST.map((s) => (
                          <button
                            key={s.key}
                            className={`status-btn ${
                              selected === s.key ? `selected-${s.key}` : ""
                            }`}
                            onClick={() => pilihStatus(siswa.nis, s.key)}
                          >
                            {s.emoji} {s.label}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Tombol simpan */}
      <div className="absensi-save-wrap">
        <button
          className={`btn btn-primary btn-lg ${saved ? "btn-secondary" : ""}`}
          onClick={simpanAbsensi}
          disabled={saving}
        >
          {saving
            ? "Menyimpan..."
            : saved
            ? "✓ Absensi Sudah Disimpan"
            : "💾 Simpan Absensi"}
        </button>
      </div>

      {/* Modal tambah/edit siswa */}
      {showModal && (
        <div className="modal-overlay" onClick={tutupModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editNis ? "✏️ Ubah Data Siswa" : "➕ Tambah Siswa"}</h3>

            {modalError && <div className="login-error">⚠️ {modalError}</div>}

            <form onSubmit={simpanSiswa}>
              <div className="form-group">
                <label htmlFor="formNis">NIS</label>
                <input
                  id="formNis"
                  type="text"
                  className="text-field"
                  placeholder="Contoh: 123468"
                  value={formNis}
                  onChange={(e) => setFormNis(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="formNama">Nama Lengkap</label>
                <input
                  id="formNama"
                  type="text"
                  className="text-field"
                  placeholder="Contoh: Laila Putri"
                  value={formNama}
                  onChange={(e) => setFormNama(e.target.value)}
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={tutupModal}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  {editNis ? "Simpan Perubahan" : "Tambah Siswa"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
