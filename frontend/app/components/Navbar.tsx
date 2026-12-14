"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Bell, User, ChevronDown, LogOut, Menu, X } from "lucide-react";

interface NavbarProps {
  role: "Student" | "Admin";
  setRole: React.Dispatch<React.SetStateAction<"Student" | "Admin">>;
  unreadCount: number;
  onNotificationClick: () => void;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export default function Navbar({
  role,
  setRole,
  unreadCount,
  onNotificationClick,
  mobileMenuOpen,
  onToggleMobileMenu,
}: NavbarProps) {
  const router = useRouter();

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("ssu_logged_in");
      window.localStorage.removeItem("ssu_role");
      window.localStorage.removeItem("ssu_user");
    }
    router.replace("/login");
  };

  return (
    <header className="bg-[#6b0f14] text-white h-14 px-3 sm:px-4 md:px-6 flex items-center justify-between shadow-sm sticky top-0 z-40">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          type="button"
          onClick={onToggleMobileMenu}
          aria-label="Toggle Menu"
          className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 transition cursor-pointer shrink-0"
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>

        <img
          src="/logo.png"
          alt="Sorsogon State University Logo"
          className="w-8 h-8 rounded-full object-cover bg-white shrink-0"
        />
        <span className="font-bold text-xs sm:text-sm md:text-base truncate">
          Sorsogon State University - Bulan Campus
        </span>
        <span className="hidden xl:inline text-white/50">|</span>
        <span className="hidden xl:inline text-sm text-white/90 truncate">
          School Facility Damage Reporting System
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 md:gap-4 shrink-0">
        <button
          type="button"
          onClick={onNotificationClick}
          className="relative p-1.5 rounded-full hover:bg-white/10 transition cursor-pointer"
          aria-label="Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-[#e53935] text-white text-[10px] font-bold min-w-4 h-4 px-1 rounded-full flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>

        <div className="flex items-center gap-1 text-xs sm:text-sm font-medium">
          <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5" />
          </div>
          <div className="relative inline-flex items-center">
            <select
              value={role}
              onChange={(e) => {
                const nextRole = e.target.value as "Student" | "Admin";
                setRole(nextRole);
                if (typeof window !== "undefined") {
                  window.localStorage.setItem("ssu_role", nextRole);
                }
              }}
              aria-label="Select Role"
              className="appearance-none bg-transparent text-white font-medium pr-4 py-0.5 text-xs sm:text-sm focus:outline-none cursor-pointer"
            >
              <option value="Student" className="text-[#2c2523] bg-white">
                Student
              </option>
              <option value="Admin" className="text-[#2c2523] bg-white">
                Admin
              </option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 pointer-events-none absolute right-0 text-white/90" />
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Logout"
          className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/15 hover:bg-white/25 px-2 sm:px-2.5 py-1.5 rounded-lg transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}