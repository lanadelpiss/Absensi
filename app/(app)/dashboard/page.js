"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import useAuth from "@/lib/useAuth";
import Navbar from "@/components/Navbar";
import StatCard from "@/components/StatCard";
import StatusBadge from "@/components/StatusBadge";
import {
  SISWA,
  formatTanggal,
  keyTanggal,
} from "@/lib/data";
import { getRiwayat, getAbsensiHariIni, getProfile } from "@/lib/storage";

export default function DashboardPage() {
  const { user } = useAuth();
  const [riwayat, setRiwayat] = useState([]);
  const [todayStatus, setTodayStatus] = useState(null);
  const [profil, setProfil] = useState(null);

  const todayKey = keyTanggal(new Date());

  useEffect(() => {
    if (!user) return;

    // Ambil riwayat & hitung statistik
    const data = getRiwayat();
    setRiwayat(data);

    // Status absensi hari ini (dari riwayat pribadi atau absensi kelas)
    const recordHariIni = data.find((r) => r.tanggalKey === todayKey && r.nis === user.nis);
    if (recordHariIni) {
      setTodayStatus(recordHariIni.status);
    } else {
      const map = getAbsensiHariIni();
      const kelasHariIni = map[todayKey] || [];
      const kelasRecord = kelasHariIni.find((k) => k.nis === user.nis);
      if (kelasRecord) setTodayStatus(kelasRecord.status);
    }

    setProfil(getProfile());
  }, [user, todayKey]);

  // Hitung statistik dari seluruh riwayat
  const stat = {
    hadir: riwayat.filter((r) => r.status === "hadir").length,
    izin: riwayat.filter((r) => r.status === "izin").length,
    sakit: riwayat.filter((r) => r.status === "sakit").length,
    alfa: riwayat.filter((r) => r.status === "alfa").length,
  };

  const dataSiswa = {
    nama: profil?.nama || SISWA.nama,
    nis: user?.nis || SISWA.nis,
    kelas: profil?.kelas || SISWA.kelas,
    jurusan: profil?.jurusan || SISWA.jurusan,
  };

  return (
    <>
      <Navbar title="Dashboard" user={user} subtitle="Ringkasan kehadiran Anda" />

      {/* Kartu absensi hari ini */}
      <div className="today-card">
        <p className="today-date">📅 {formatTanggal(new Date())}</p>
        <div className="today-status-row">
          <div>
            <p className="today-status-label">Status kehadiran hari ini</p>
            {todayStatus ? (
              <span className="today-status-badge">
                <StatusBadge status={todayStatus} size="lg" />
              </span>
            ) : (
              <span className="today-status-badge">
                ⏳ Belum absen
              </span>
            )}
          </div>
          <Link href="/absensi" className="btn btn-lg">
            {todayStatus ? "Ubah Absensi" : "Absen Sekarang"}
          </Link>
        </div>
      </div>

      {/* Info siswa */}
      <div className="card" style={{ marginTop: 20 }}>
        <div className="student-header">
          <div className="avatar avatar-lg">
            {dataSiswa.nama.charAt(0)}
          </div>
          <div>
            <h2 className="student-name">{dataSiswa.nama}</h2>
            <p className="student-meta">
              NIS {dataSiswa.nis} · {dataSiswa.kelas} · {dataSiswa.jurusan}
            </p>
          </div>
        </div>
      </div>

      {/* Statistik */}
      <div className="stat-grid">
        <StatCard label="Hadir" value={stat.hadir} icon="✓" tone="hijau" />
        <StatCard label="Izin" value={stat.izin} icon="✎" tone="biru" />
        <StatCard label="Sakit" value={stat.sakit} icon="✚" tone="kuning" />
        <StatCard label="Tidak Hadir" value={stat.alfa} icon="✕" tone="merah" />
      </div>
    </>
  );
}
