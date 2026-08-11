"use client";

// Navbar atas: judul halaman + profil singkat
export default function Navbar({ title, user, subtitle }) {
  return (
    <header className="navbar">
      <div className="navbar-title-wrap">
        <h1 className="navbar-title">{title}</h1>
        {subtitle && <p className="navbar-subtitle">{subtitle}</p>}
      </div>
      <div className="navbar-right">
        <span className="navbar-name">{user?.nama?.split(" ")[0]}</span>
        <div className="avatar avatar-md">{user?.nama?.charAt(0) || "?"}</div>
      </div>
    </header>
  );
}
