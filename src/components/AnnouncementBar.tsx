"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GraduationCap, X, ArrowRight } from "@phosphor-icons/react";

export default function AnnouncementBar() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="relative z-40 bg-[#070D24] border-b border-white/[0.08] py-2 px-3 sm:px-6">
      <div className="max-w-[1320px] mx-auto flex items-center justify-between gap-2 text-xs text-white">
        <div className="flex items-center gap-2 min-w-0 flex-1 sm:justify-center">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#2F6BFF]/20 text-[#38CFEA] text-[10px] font-semibold border border-[#38CFEA]/30 shrink-0">
            <GraduationCap size={12} weight="bold" />
            <span>UGC Recognised</span>
          </span>
          <span className="font-medium text-[#D4DFF7] truncate sm:whitespace-normal">
            13 Advanced Diplomas &amp; 12 B.Voc Degrees with Manipur International University
          </span>
          <Link
            href="/miu"
            className="hidden sm:inline-flex items-center gap-1 text-[#38CFEA] hover:underline font-semibold shrink-0"
          >
            <span>Explore MIU partnership</span>
            <ArrowRight size={12} weight="bold" />
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Dismiss announcement"
          className="text-[#94A3C4] hover:text-white p-1 rounded-lg transition-colors shrink-0 min-w-[32px] min-h-[32px] inline-flex items-center justify-center"
        >
          <X size={14} weight="bold" />
        </button>
      </div>
    </div>
  );
}
