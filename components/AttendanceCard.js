import StatusBadge from "./StatusBadge";

// Kartu riwayat absensi (dipakai di halaman Riwayat)
export default function AttendanceCard({ record }) {
  return (
    <div className="attendance-card">
      <div className="attendance-date-wrap">
        <p className="attendance-date">{record.tanggalPendek || record.tanggal}</p>
        <p className="attendance-time">⏰ {record.jam}</p>
      </div>
      <StatusBadge status={record.status} />
    </div>
  );
}
