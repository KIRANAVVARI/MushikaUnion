"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        throw new Error(loginError.message);
      }

      const token = data.session?.access_token;

      if (!token) {
        throw new Error("Unable to establish login session.");
      }

      // Verify admin authorization on the server.
      const response = await fetch("/api/admin/verify", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      });

      if (!response.ok) {
        await supabase.auth.signOut();
        throw new Error("You are not authorized as an admin.");
      }

      router.push("/admin/donations");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0B1020] px-5 py-28 text-white">
      <div className="w-full max-w-md rounded-3xl border border-amber-400/20 bg-white/5 p-8 shadow-2xl backdrop-blur-md md:p-10">

        <div className="text-center">
          <p className="text-sm tracking-[0.3em] text-amber-400">
            MUSHIKA UNION
          </p>

          <h1
            className="mt-5 text-3xl font-bold text-amber-100"
            style={{ fontFamily: "var(--font-cinzel)" }}
          >
            Admin Login
          </h1>

          <p className="mt-3 text-sm text-gray-400">
            Donation Management Portal
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-10 space-y-6">

          <div>
            <label
              htmlFor="email"
              className="text-sm text-amber-400"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter admin email"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#151D32] p-4 text-white outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="text-sm text-amber-400"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-2 w-full rounded-xl border border-white/10 bg-[#151D32] p-4 text-white outline-none focus:border-amber-400"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-yellow-600 p-4 font-bold text-black transition hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Signing In..." : "Login to Dashboard"}
          </button>

        </form>

        <p className="mt-8 text-center text-xs text-gray-500">
          Authorized Mushika Union administrators only.
        </p>
      </div>
    </main>
  );
}