"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GraduationCap, X, ArrowRight } from "@phosphor-icons/react";

export default function AnnouncementBar() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="relative z-40 bg-[#070E2C] border-b border-surface-dark-border py-2 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 text-xs text-white">
        <div className="flex items-center gap-2 min-w-0 flex-1 sm:justify-center">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-accent/15 text-brand-accent text-[10px] font-bold border border-brand-accent/30 shrink-0">
            <GraduationCap size={12} weight="bold" />
            <span>New</span>
          </span>
          <span className="font-medium text-white truncate sm:whitespace-normal">
            B.Voc degrees and Advanced Diplomas with Manipur International University live
          </span>
          <Link
            href="/miu"
            className="hidden sm:inline-flex items-center gap-1 text-brand-accent hover:underline font-bold shrink-0"
          >
            <span>Explore MIU programs</span>
            <ArrowRight size={12} weight="bold" />
          </Link>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Dismiss announcement"
          className="text-neutral-300 hover:text-white p-1.5 rounded-lg transition-colors shrink-0 min-w-[32px] min-h-[32px] inline-flex items-center justify-center"
        >
          <X size={14} weight="bold" />
        </button>
      </div>
    </div>
  );
}
