"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  X,
  CheckCircle2,
  Phone,
  Mail,
  KeyRound,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [role, setRole] = useState<"Student" | "Admin">("Student");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [notice, setNotice] = useState("");
  const [activeModal, setActiveModal] = useState<"forgot" | "contact" | null>(
    null
  );
  const [resetId, setResetId] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [copiedContact, setCopiedContact] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isLoggedIn = window.localStorage.getItem("ssu_logged_in") === "true";
    if (isLoggedIn) {
      router.replace("/");
      return;
    }

    const remembered = window.localStorage.getItem("ssu_remember_id");
    if (remembered) {
      setIdentifier(remembered);
      setRememberMe(true);
    }
  }, [router]);

  const handleRoleChange = (nextRole: "Student" | "Admin") => {
    setRole(nextRole);
    setNotice("");
  };

  const handleFillDemo = () => {
    if (role === "Student") {
      setIdentifier("2023-00123@sorsu.edu.ph");
      setPassword("Student@2026");
    } else {
      setIdentifier("admin.bulan@sorsu.edu.ph");
      setPassword("Admin@2026");
    }
    setNotice(`Nalagyan ng sample ${role} credentials. I-click ang Sign In.`);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice("");
    if (!identifier.trim() || !password.trim()) {
      setNotice("Pakilagay ang iyong ID/Email at Password.");
      return;
    }

    try {
      const res = await fetch("/api/backend/login", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: identifier.trim(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setNotice(data.message || "Invalid email or password.");
        return;
      }

      if (typeof window !== "undefined") {
        window.localStorage.setItem("access_token", data.access_token);
        window.localStorage.setItem("ssu_logged_in", "true");
        window.localStorage.setItem("ssu_role", role);
        window.localStorage.setItem("ssu_user", data.user?.name || identifier.trim());
        if (rememberMe) {
          window.localStorage.setItem("ssu_remember_id", identifier.trim());
        } else {
          window.localStorage.removeItem("ssu_remember_id");
        }
      }

      router.push("/");
    } catch {
      setNotice("Hindi makakonekta sa Laravel backend (siguraduhing running ang php artisan serve).");
    }
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetId.trim()) return;
    setResetSent(true);
  };

  const handleCopyHotline = async () => {
    const hotlineText = "SorSU Bulan Campus Facilities Office - Ext. 104";
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(hotlineText);
      } catch {
        // ignore clipboard error in restricted browser contexts
      }
    }
    setCopiedContact(true);
    setTimeout(() => setCopiedContact(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#eef0f2] text-[#2c2523]">
      <header className="bg-[#6b0f14] text-white min-h-14 px-3 sm:px-4 md:px-6 py-2 flex items-center gap-2.5 sm:gap-3 shadow-xs">
        <img
          src="/ssu-logo.png"
          alt="Sorsogon State University Logo"
          className="w-8 h-8 rounded-full object-cover bg-white shrink-0"
        />
        <span className="font-bold text-xs sm:text-sm md:text-base truncate">
          Sorsogon State University – Bulan Campus
        </span>
        <span className="hidden md:inline text-white/50">|</span>
        <span className="hidden md:inline text-sm text-white/90 truncate">
          School Facility Damage Reporting System
        </span>
      </header>

      <main className="flex-1 flex items-center justify-center p-3 sm:p-5">
        <div className="w-full max-w-[420px] bg-white rounded-2xl shadow-md border border-[#e3e6ea] px-5 sm:px-7 py-6 sm:py-8">
          <div className="flex flex-col items-center text-center">
            <img
              src="/logo.png"
              alt="Sorsogon State University Seal"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover bg-white shadow-xs mb-3"
            />
            <h1 className="text-base sm:text-lg font-extrabold tracking-wide text-[#6b0f14] leading-snug">
              SORSOGON STATE UNIVERSITY
              <br />
              Bulan Campus
            </h1>
            <p className="text-xs text-[#5c534e] mt-1">
              School Facility Damage Reporting System
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-[#f3f4f6] p-1 rounded-lg mt-5">
            <button
              type="button"
              onClick={() => handleRoleChange("Student")}
              className={`py-2 rounded-md text-sm font-semibold transition cursor-pointer ${
                role === "Student"
                  ? "bg-[#6b0f14] text-white shadow-2xs"
                  : "text-[#374151] hover:bg-white/70"
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange("Admin")}
              className={`py-2 rounded-md text-sm font-semibold transition cursor-pointer ${
                role === "Admin"
                  ? "bg-[#6b0f14] text-white shadow-2xs"
                  : "text-[#374151] hover:bg-white/70"
              }`}
            >
              Admin
            </button>
          </div>

          <div className="mt-2.5 flex justify-end">
            <button
              type="button"
              onClick={handleFillDemo}
              className="text-[11px] font-medium text-[#6b0f14] hover:underline cursor-pointer"
            >
              Use sample {role} login
            </button>
          </div>

          <form onSubmit={handleSignIn} className="mt-2 space-y-4 text-sm">
            {notice && (
              <div className="text-xs font-medium px-3 py-2 rounded-lg bg-[#fdf2f2] border border-[#f5c2c7] text-[#6b0f14]">
                {notice}
              </div>
            )}

            <div>
              <label
                htmlFor="identifier"
                className="block font-semibold text-[#2c2523] mb-1.5"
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
                    : "admin.bulan@sorsu.edu.ph"
                }
                className="w-full px-3.5 py-2.5 border border-[#d1d5db] rounded-lg text-[#2c2523] placeholder:text-gray-400 focus:outline-none focus:border-[#6b0f14]"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-semibold text-[#2c2523] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-3.5 pr-10 py-2.5 border border-[#d1d5db] rounded-lg text-[#2c2523] placeholder:text-gray-400 focus:outline-none focus:border-[#6b0f14]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#6b0f14] p-1 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-0.5">
              <label className="inline-flex items-center gap-2 text-[#4b5563] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-gray-300 accent-[#6b0f14] cursor-pointer"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => {
                  setResetId(identifier);
                  setResetSent(false);
                  setActiveModal("forgot");
                }}
                className="font-medium text-[#6b0f14] hover:underline cursor-pointer"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full bg-[#6b0f14] hover:bg-[#520a0e] text-white font-semibold py-2.5 rounded-lg shadow-xs transition cursor-pointer mt-1"
            >
              Sign In
            </button>
          </form>

          <div className="mt-5 text-center text-xs text-[#6b7280]">
            Need help?{" "}
            <button
              type="button"
              onClick={() => {
                setCopiedContact(false);
                setActiveModal("contact");
              }}
              className="text-[#4b5563] font-medium hover:text-[#6b0f14] hover:underline cursor-pointer"
            >
              Contact Facilities Office
            </button>
          </div>
        </div>
      </main>

      <footer className="bg-[#6b0f14] text-white px-4 md:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-1 text-xs text-center sm:text-left">
        <span>
          Sorsogon State University – Bulan Campus • Facility Damage Reporting System
        </span>
        <span>© 2026</span>
      </footer>

      {activeModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-lg border border-[#e3e6ea] overflow-hidden">
            <div className="bg-[#6b0f14] text-white px-5 py-3.5 flex items-center justify-between text-sm font-semibold">
              <span className="flex items-center gap-2">
                {activeModal === "forgot" ? (
                  <>
                    <KeyRound className="w-4 h-4" />
                    <span>Reset Password</span>
                  </>
                ) : (
                  <>
                    <Phone className="w-4 h-4" />
                    <span>Facilities Office – Bulan Campus</span>
                  </>
                )}
              </span>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Close modal"
                className="p-1 rounded hover:bg-white/15 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeModal === "forgot" ? (
              <form onSubmit={handleResetSubmit} className="p-5 space-y-4 text-sm">
                {resetSent ? (
                  <div className="space-y-3">
                    <div className="flex items-start gap-2.5 text-[#1e7e34] bg-[#e6f4ea] p-3 rounded-lg text-xs font-medium">
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        Na-record ang reset request para sa{" "}
                        <strong>{resetId}</strong>. Makipag-ugnayan sa Bulan
                        Campus ICT / Facilities Office para ma-verify ang account.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveModal(null)}
                      className="w-full bg-[#6b0f14] text-white font-semibold py-2 rounded-lg cursor-pointer"
                    >
                      Back to Sign In
                    </button>
                  </div>
                ) : (
                  <>
                    <p className="text-xs text-[#5c534e]">
                      Ilagay ang iyong Student/Admin ID o Institutional Email
                      para magpadala ng password reset request.
                    </p>
                    <div>
                      <label className="block font-semibold text-[#2c2523] mb-1.5">
                        ID / Institutional Email
                      </label>
                      <input
                        type="text"
                        value={resetId}
                        onChange={(e) => setResetId(e.target.value)}
                        placeholder="2023-00123@sorsu.edu.ph"
                        className="w-full px-3.5 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#6b0f14]"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveModal(null)}
                        className="px-4 py-2 rounded-lg border border-gray-300 text-xs font-medium cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-[#6b0f14] text-white text-xs font-semibold cursor-pointer"
                      >
                        Send Request
                      </button>
                    </div>
                  </>
                )}
              </form>
            ) : (
              <div className="p-5 space-y-4 text-sm">
                <div className="space-y-2 text-xs text-[#2c2523]">
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#6b0f14] shrink-0" />
                    <span>General Services / Maintenance: Ext. 104</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-[#6b0f14] shrink-0" />
                    <span>facilities.bulan@sorsu.edu.ph</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyHotline}
                    className="px-3.5 py-2 rounded-lg border border-[#6b0f14] text-[#6b0f14] text-xs font-semibold hover:bg-[#fdf2f2] cursor-pointer"
                  >
                    {copiedContact ? "Copied!" : "Copy Hotline"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    className="px-4 py-2 rounded-lg bg-[#6b0f14] text-white text-xs font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}