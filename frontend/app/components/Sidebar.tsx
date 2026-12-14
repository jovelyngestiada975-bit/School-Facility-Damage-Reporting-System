"use client";

import React, { useState } from "react";
import {
  Home,
  FileWarning,
  PlusCircle,
  ClipboardList,
  Bell,
  ShieldAlert,
  PhoneCall,
  ChevronDown,
} from "lucide-react";

interface SidebarProps {
  activeNav: string;
  setActiveNav: React.Dispatch<React.SetStateAction<string>>;
  setRole: React.Dispatch<React.SetStateAction<"Student" | "Admin">>;
  unreadCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectStatusFilter: (
    filter: "All" | "Pending" | "In Progress" | "Resolved"
  ) => void;
}

export default function Sidebar({
  activeNav,
  setActiveNav,
  setRole,
  unreadCount,
  mobileOpen,
  onCloseMobile,
  onSelectStatusFilter,
}: SidebarProps) {
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  const navItems = [
    { label: "Dashboard", icon: Home, hasSubmenu: false, badge: null },
    { label: "Report Damage", icon: FileWarning, hasSubmenu: false, badge: null },
    { label: "Track Reports", icon: PlusCircle, hasSubmenu: true, badge: null },
    { label: "Report History", icon: ClipboardList, hasSubmenu: true, badge: null },
    {
      label: "Notifications",
      icon: Bell,
      hasSubmenu: false,
      badge: unreadCount > 0 ? unreadCount : null,
    },
    { label: "Admin Dashboard", icon: ShieldAlert, hasSubmenu: false, badge: null },
    { label: "Emergency Contacts", icon: PhoneCall, hasSubmenu: false, badge: null },
  ];

  const handleSelect = (label: string, hasSubmenu: boolean) => {
    setActiveNav(label);

    if (hasSubmenu) {
      setExpandedMenu((prev) => (prev === label ? null : label));
    }

    if (label === "Admin Dashboard") {
      setRole("Admin");
      if (typeof window !== "undefined") {
        window.localStorage.setItem("ssu_role", "Admin");
      }
    } else if (label === "Dashboard" || label === "Report Damage") {
      setRole("Student");
      if (typeof window !== "undefined") {
        window.localStorage.setItem("ssu_role", "Student");
      }
    }

    if (!hasSubmenu) {
      onCloseMobile();
    }
  };

  const sidebarContent = (
    <aside className="w-60 bg-[#6b0f14] text-white flex flex-col justify-between shrink-0 min-h-full">
      <div>
        <div className="p-5 flex flex-col items-center text-center border-b border-white/10">
          <img
            src="/logo.png"
            alt="Sorsogon State University Seal"
            className="w-20 h-20 rounded-full object-cover bg-white p-0.5 shadow-sm mb-3"
          />
          <div className="text-sm font-bold leading-snug">
            Sorsogon State University
          </div>
          <div className="text-xs text-white/80 mt-0.5">- Bulan Campus |</div>
        </div>

        <nav className="py-3 px-2.5 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.label;
            const isExpanded = expandedMenu === item.label;

            return (
              <div key={item.label}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.label, item.hasSubmenu)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm transition cursor-pointer ${
                    isActive
                      ? "bg-white/15 font-semibold text-white ring-1 ring-white/30"
                      : "text-white/85 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>

                  {item.badge !== null && (
                    <span className="bg-[#e53935] text-white text-[11px] font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}

                  {item.hasSubmenu && (
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-white/70 shrink-0 transition-transform ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>

                {item.hasSubmenu && isExpanded && (
                  <div className="mt-1 ml-7 pl-2.5 border-l border-white/20 space-y-1 text-xs">
                    {(
                      ["All", "Pending", "In Progress", "Resolved"] as const
                    ).map((statusOpt) => (
                      <button
                        key={statusOpt}
                        type="button"
                        onClick={() => {
                          setActiveNav(item.label);
                          onSelectStatusFilter(statusOpt);
                          onCloseMobile();
                        }}
                        className="block w-full text-left py-1.5 px-2 rounded text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
                      >
                        {statusOpt} Reports
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      <div className="pt-8 overflow-hidden pointer-events-none select-none opacity-90">
        <svg
          viewBox="0 0 240 90"
          className="w-full h-20 fill-[#f3efe6]"
          aria-hidden="true"
        >
          <path d="M120 78 C95 52, 48 34, 6 38 C32 56, 72 72, 120 78 Z" />
          <path d="M120 78 C145 52, 192 34, 234 38 C208 56, 168 72, 120 78 Z" />
          <path d="M120 76 C104 42, 74 18, 34 14 C56 38, 86 60, 120 76 Z" />
          <path d="M120 76 C136 42, 166 18, 206 14 C184 38, 154 60, 120 76 Z" />
        </svg>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block shrink-0">{sidebarContent}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-30 lg:hidden flex pt-14">
          <div className="relative z-10 h-full overflow-y-auto">
            {sidebarContent}
          </div>
          <button
            type="button"
            aria-label="Close menu"
            onClick={onCloseMobile}
            className="flex-1 bg-black/40 cursor-pointer"
          />
        </div>
      )}
    </>
  );
}