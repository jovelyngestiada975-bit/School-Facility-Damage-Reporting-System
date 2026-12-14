"use client";

import React from "react";
import { Check } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#6b0f14] text-white px-4 md:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs md:text-sm text-center sm:text-left">
      <div className="flex items-center gap-2.5">
        <img
          src="/ssu-logo.png"
          alt="Sorsogon State University Logo"
          className="w-6 h-6 rounded-full object-cover bg-white shrink-0"
        />
        <span className="font-medium">
          Sorsogon State University - Bulan Campus
        </span>
      </div>

      <div className="flex items-center gap-2 text-white/90">
        <span>School Facility Damage Reporting System</span>
        <span className="w-4 h-4 rounded-full bg-white text-[#6b0f14] inline-flex items-center justify-center shrink-0">
          <Check className="w-3 h-3 stroke-[3]" />
        </span>
      </div>
    </footer>
  );
}