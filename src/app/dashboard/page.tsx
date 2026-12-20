"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "@/lib/firebase/client";
import { logoutUser } from "@/lib/firebase/auth";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      if (!currentUser) {
        router.replace("/login");
      } else {
        setUser(currentUser);
      }

      setChecking(false);
    });

    return () => unsubscribe();
  }, [router]);

  async function handleLogout() {
    setLoggingOut(true);

    try {
      await logoutUser();
      router.replace("/login");
    } finally {
      setLoggingOut(false);
    }
  }

  if (checking || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Checking authentication...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 p-8 text-white">
      <header className="mx-auto flex max-w-5xl items-center justify-between">
        <div>
          <p className="text-sm font-semibold tracking-widest text-blue-400">ZYVORITH</p>
          <h1 className="mt-2 text-3xl font-bold">Dashboard</h1>
        </div>

        <button onClick={handleLogout} disabled={loggingOut} className="rounded-lg bg-red-600 px-5 py-3 font-semibold hover:bg-red-500 disabled:opacity-50">
          {loggingOut ? "Signing out..." : "Logout"}
        </button>
      </header>

      <section className="mx-auto mt-10 max-w-5xl rounded-2xl border border-slate-800 bg-slate-900 p-8">
        <h2 className="text-xl font-semibold">Welcome to Zyvorith</h2>
        <p className="mt-3 text-slate-400">You are successfully authenticated.</p>

        <div className="mt-6 space-y-2 text-sm">
          <p><span className="text-slate-400">Name:</span> {user.displayName || "Not provided"}</p>
          <p><span className="text-slate-400">Email:</span> {user.email}</p>
          <p><span className="text-slate-400">User ID:</span> {user.uid}</p>
        </div>
      </section>
    </main>
  );
}
