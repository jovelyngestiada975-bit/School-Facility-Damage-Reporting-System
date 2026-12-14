"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

type Role = "Student" | "Admin";

export function LoginForm() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("Student");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!identifier.trim() || !password.trim()) {
      setError("Please enter your ID/Email and password.");
      return;
    }

    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      router.push("/");
      router.refresh();
    } catch {
      setError("Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#f1f3f5] text-gray-800">
      {/* Top Navbar */}
      <header className="bg-[#7b1122] text-white px-6 py-3 flex items-center gap-3 shadow-sm">
        <div className="w-8 h-8 rounded-full bg-white p-0.5 flex items-center justify-center overflow-hidden shrink-0">
          <Image
            src="/logo.png"
            alt="SorSU Logo"
            width={28}
            height={28}
            className="object-contain"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold">
            Sorsogon State University – Bulan Campus
          </span>
          <span className="text-white/50">|</span>
          <span className="text-white/95">
            School Facility Damage Reporting System
          </span>
        </div>
      </header>

      {/* Centered Login Card */}
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-xl shadow-lg border border-gray-200/80 px-8 py-9">
          {/* Logo & University Title */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-20 h-20 mb-3 relative">
              <Image
                src="/logo.png"
                alt="Sorsogon State University Seal"
                fill
                className="object-contain"
                priority
              />
            </div>
            <h1 className="text-lg font-bold tracking-tight text-[#7b1122]">
              SORSOGON STATE UNIVERSITY
            </h1>
            <p className="text-base font-bold text-[#7b1122] -mt-0.5">
              Bulan Campus
            </p>
            <p className="text-xs text-gray-500 mt-1">
              School Facility Damage Reporting System
            </p>
          </div>

          {/* Student / Admin Role Toggle */}
          <div className="grid grid-cols-2 bg-[#eceef1] p-1 rounded-md mb-5">
            {(["Student", "Admin"] as Role[]).map((item) => {
              const active = role === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRole(item)}
                  className={`py-2 text-sm font-medium rounded transition-colors cursor-pointer ${
                    active
                      ? "bg-[#7b1122] text-white shadow-xs"
                      : "text-gray-700 hover:text-gray-900"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="identifier"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                {role === "Student"
                  ? "Student ID / Institutional Email"
                  : "Admin ID / Institutional Email"}
              </label>
              <input
                id="identifier"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={
                  role === "Student"
                    ? "2023-00123@sorsu.edu.ph"
                    : "admin@sorsu.edu.ph"
                }
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-300 rounded-md placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7b1122]/30 focus:border-[#7b1122]"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-gray-700 mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-gray-300 rounded-md placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7b1122]/30 focus:border-[#7b1122]"
              />
            </div>

            {/* Remember me & Forgot Password */}
            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="flex items-center gap-2 text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-gray-300 accent-[#7b1122]"
                />
                Remember me
              </label>

              <Link
                href="/forgot-password"
                className="text-[#7b1122] font-medium hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#7b1122] hover:bg-[#620d1b] text-white font-medium py-2.5 h-auto rounded-md cursor-pointer mt-1"
            >
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>

          {/* Card Footer Help */}
          <p className="text-center text-xs text-gray-500 mt-5">
            Need help?{" "}
            <Link
              href="/contact"
              className="text-gray-600 hover:text-[#7b1122] hover:underline"
            >
              Contact Facilities Office
            </Link>
          </p>
        </div>
      </main>

      {/* Bottom Footer */}
      <footer className="bg-[#7b1122] text-white/90 text-xs px-6 py-3 flex items-center justify-between">
        <span>
          Sorsogon State University – Bulan Campus • Facility Damage Reporting
          System
        </span>
        <span>© 2026</span>
      </footer>
    </div>
  );
}