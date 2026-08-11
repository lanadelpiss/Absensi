// Kartu statistik: judul, jumlah besar, warna sesuai status
export default function StatCard({ label, value, icon = "•", tone = "blue" }) {
  return (
    <div className={`stat-card tone-${tone}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}
