"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession } from "./storage";

// Hook auth: mengembalikan user session jika sudah login,
// dan redirect ke halaman login jika belum.
export default function useAuth() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace("/");
    } else {
      setUser(session);
    }
    setLoading(false);
  }, [router]);

  return { user, loading };
}
