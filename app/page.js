"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DUMMY_ACCOUNT, SISWA } from "@/lib/data";
import { login, getSession } from "@/lib/storage";

export default function LoginPage() {
  const router = useRouter();
  const [nis, setNis] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Jika sudah login, langsung ke dashboard
  useEffect(() => {
    if (typeof window !== "undefined" && getSession()) {
      router.replace("/dashboard");
    }
  }, [router]);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!nis.trim() || !password.trim()) {
      setError("NIS dan password tidak boleh kosong.");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // Validasi dummy account
      if (
        nis.trim() === DUMMY_ACCOUNT.nis &&
        password.trim() === DUMMY_ACCOUNT.password
      ) {
        login(SISWA.nis, SISWA.nama);
        router.push("/dashboard");
      } else {
        setError("NIS atau password salah. Coba lagi.");
        setLoading(false);
      }
    }, 600);
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-logo">📋</div>
        <h1 className="login-title">Sistem Absensi Siswa</h1>
        <p className="login-subtitle">
          Masuk untuk mengisi dan melihat absensi kehadiran
        </p>

        {error && <div className="login-error">⚠️ {error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nis">NIS</label>
            <input
              id="nis"
              type="text"
              className="text-field"
              placeholder="Masukkan NIS"
              value={nis}
              onChange={(e) => setNis(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="text-field"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block btn-lg"
            disabled={loading}
          >
            {loading ? "Memeriksa..." : "Login"}
          </button>
        </form>

        <div className="login-hint">
          <strong>Akun Demo:</strong>
          <br />
          NIS: <code>{DUMMY_ACCOUNT.nis}</code> &nbsp;·&nbsp; Password:{" "}
          <code>{DUMMY_ACCOUNT.password}</code>
        </div>
      </div>
    </div>
  );
}
