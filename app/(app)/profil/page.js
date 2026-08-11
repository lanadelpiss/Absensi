"use client";

import { useEffect, useState } from "react";
import useAuth from "@/lib/useAuth";
import Navbar from "@/components/Navbar";
import { SISWA } from "@/lib/data";
import { getProfile, setProfile } from "@/lib/storage";

export default function ProfilPage() {
  const { user } = useAuth();
  const [profil, setProfilData] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [form, setForm] = useState({ nama: "", nis: "", kelas: "", jurusan: "", email: "" });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!user) return;
    const saved = getProfile();
    const data = saved || { ...SISWA, nis: user.nis };
    setProfilData(data);
  }, [user]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  function bukaEdit() {
    setForm({
      nama: profil.nama,
      nis: profil.nis,
      kelas: profil.kelas,
      jurusan: profil.jurusan,
      email: profil.email,
    });
    setShowEdit(true);
  }

  function simpanEdit(e) {
    e.preventDefault();
    const baru = {
      ...form,
      nama: form.nama.trim() || SISWA.nama,
    };
    setProfile(baru);
    setProfilData(baru);
    setShowEdit(false);
    setToast({ type: "success", text: "Profil berhasil diperbarui!" });
  }

  if (!profil) return null;

  return (
    <>
      <Navbar title="Profil" user={user} subtitle="Informasi profil siswa" />

      {toast && (
        <div className={`toast ${toast.type === "success" ? "toast-success" : "toast-error"}`}>
          {toast.type === "success" ? "✅" : "⚠️"} {toast.text}
        </div>
      )}

      <div className="card profil-card">
        <div className="avatar avatar-lg">{profil.nama.charAt(0)}</div>
        <h2 className="student-name" style={{ marginTop: 16 }}>
          {profil.nama}
        </h2>
        <p className="profil-email">✉️ {profil.email}</p>

        <div className="info-grid" style={{ textAlign: "left" }}>
          <div className="info-item">
            <div className="info-label">NIS</div>
            <div className="info-value">{profil.nis}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Kelas</div>
            <div className="info-value">{profil.kelas}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Jurusan</div>
            <div className="info-value">{profil.jurusan}</div>
          </div>
          <div className="info-item">
            <div className="info-label">Email</div>
            <div className="info-value" style={{ fontSize: 13, wordBreak: "break-all" }}>
              {profil.email}
            </div>
          </div>
        </div>

        <div className="profil-actions">
          <button className="btn btn-primary" onClick={bukaEdit}>
            ✏️ Edit Profil
          </button>
        </div>
      </div>

      {/* Modal edit profil */}
      {showEdit && (
        <div className="modal-overlay" onClick={() => setShowEdit(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Profil</h3>
            <form onSubmit={simpanEdit}>
              <div className="form-group">
                <label>Nama Lengkap</label>
                <input
                  className="text-field"
                  value={form.nama}
                  onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>NIS</label>
                <input
                  className="text-field"
                  value={form.nis}
                  onChange={(e) => setForm({ ...form, nis: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Kelas</label>
                <input
                  className="text-field"
                  value={form.kelas}
                  onChange={(e) => setForm({ ...form, kelas: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Jurusan</label>
                <input
                  className="text-field"
                  value={form.jurusan}
                  onChange={(e) => setForm({ ...form, jurusan: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  className="text-field"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowEdit(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
