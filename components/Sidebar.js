"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { logout } from "@/lib/storage";

const MENU = [
  { href: "/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/absensi", label: "Absensi", icon: "✅" },
  { href: "/riwayat", label: "Riwayat", icon: "📅" },
  { href: "/profil", label: "Profil", icon: "👤" },
];

// Sidebar untuk desktop (di mobile diganti BottomNav)
export default function Sidebar({ user }) {
  const pathname = usePathname();
  const router = useRouter();

  function handleLogout() {
    logout();
    router.push("/");
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-logo">📋</div>
        <div>
          <h2 className="brand-title">Sistem Absensi</h2>
          <p className="brand-sub">Siswa</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {MENU.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link ${active ? "active" : ""}`}
            >
              <span className="sidebar-icon">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="avatar avatar-sm">{user?.nama?.charAt(0) || "?"}</div>
          <div className="sidebar-user-info">
            <p className="sidebar-user-name">{user?.nama}</p>
            <p className="sidebar-user-nis">NIS {user?.nis}</p>
          </div>
        </div>
        <button className="btn btn-logout" onClick={handleLogout}>
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}
