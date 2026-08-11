import { getStatus } from "@/lib/data";

// Badge status absensi berwarna
// Hadir 🟢 hijau | Izin 🔵 biru | Sakit 🟡 kuning | Tidak Hadir 🔴 merah
export default function StatusBadge({ status, size = "md" }) {
  const info = getStatus(status);
  if (!info) return <span className={`badge badge-neutral ${size}`}>-</span>;

  return (
    <span className={`badge ${info.className} ${size}`}>
      <span className="badge-dot" />
      {info.label}
    </span>
  );
}
