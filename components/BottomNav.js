"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { href: "/dashboard", label: "Dashboard", icon: "🏠" },
  { href: "/absensi", label: "Absensi", icon: "✅" },
  { href: "/riwayat", label: "Riwayat", icon: "📅" },
  { href: "/profil", label: "Profil", icon: "👤" },
];

// Bottom navigation untuk mobile
export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="bottom-nav">
      {MENU.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`bottom-nav-item ${active ? "active" : ""}`}
          >
            <span className="bottom-nav-icon">{item.icon}</span>
            <span className="bottom-nav-label">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
