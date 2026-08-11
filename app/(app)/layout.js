"use client";

import useAuth from "@/lib/useAuth";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";

// Layout untuk semua halaman yang membutuhkan login
// (/dashboard, /absensi, /riwayat, /profil)
export default function AppLayout({ children }) {
  const { user, loading } = useAuth();

  if (loading || !user) {
    return (
      <div className="loading-page">
        <div className="loading-spinner" />
        <p>Memuat...</p>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Sidebar user={user} />
      <main className="app-main">
        <div className="app-content">{children}</div>
      </main>
      <BottomNav />
    </div>
  );
}
