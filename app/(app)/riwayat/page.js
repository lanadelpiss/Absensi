"use client";

import { useEffect, useMemo, useState } from "react";
import useAuth from "@/lib/useAuth";
import Navbar from "@/components/Navbar";
import AttendanceCard from "@/components/AttendanceCard";
import { NAMA_BULAN, STATUS_LIST } from "@/lib/data";
import { getRiwayat } from "@/lib/storage";

export default function RiwayatPage() {
  const { user } = useAuth();
  const [riwayat, setRiwayat] = useState([]);
  const [bulan, setBulan] = useState("semua");
  const [status, setStatus] = useState("semua");

  useEffect(() => {
    if (!user) return;
    setRiwayat(getRiwayat());
  }, [user]);

  // Ambil bulan dari tanggal record: "11 Agustus 2026" → "Agustus"
  function bulanDariTanggal(tanggal) {
    const parts = tanggal.split(" ");
    return parts[1] || "";
  }

  const filtered = useMemo(() => {
    return riwayat.filter((r) => {
      const cocokBulan = bulan === "semua" || bulanDariTanggal(r.tanggal) === bulan;
      const cocokStatus = status === "semua" || r.status === status;
      return cocokBulan && cocokStatus;
    });
  }, [riwayat, bulan, status]);

  return (
    <>
      <Navbar title="Riwayat" user={user} subtitle="Riwayat kehadiran Anda" />

      {/* Filter */}
      <div className="filter-bar">
        <select
          className="select-field"
          value={bulan}
          onChange={(e) => setBulan(e.target.value)}
        >
          <option value="semua">Semua Bulan</option>
          {NAMA_BULAN.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>

        <select
          className="select-field"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="semua">Semua Status</option>
          {STATUS_LIST.map((s) => (
            <option key={s.key} value={s.key}>
              {s.emoji} {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Daftar riwayat */}
      {filtered.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <span className="empty-icon">🗓️</span>
            <p style={{ fontWeight: 600, color: "var(--text)" }}>
              Belum ada riwayat absensi
            </p>
            <p style={{ fontSize: 13, marginTop: 4 }}>
              Tidak ada data yang cocok dengan filter yang dipilih.
            </p>
          </div>
        </div>
      ) : (
        <>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12, fontWeight: 600 }}>
            {filtered.length} catatan absensi
          </p>
          <div className="riwayat-list">
            {filtered.map((r, i) => (
              <AttendanceCard key={`${r.tanggalKey}-${i}`} record={r} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
