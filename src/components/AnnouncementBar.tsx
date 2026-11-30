"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GraduationCapIcon, CloseIcon, ArrowRightIcon } from "./Icons";

export default function AnnouncementBar() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="relative z-50 bg-[#070E2C] border-b border-[#1C2B72] py-2 px-4 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm text-white">
        <div className="flex items-center gap-2 mx-auto">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FFDD00]/15 text-[#FFDD00] text-[11px] font-bold border border-[#FFDD00]/30">
            <GraduationCapIcon className="w-3.5 h-3.5" />
            Announcement
          </span>
          <span className="font-medium text-white">
            B.Voc degrees and advanced diplomas with Manipur International University are now live
          </span>
          <Link
            href="/miu"
            className="hidden sm:inline-flex items-center gap-1 text-[#FFDD00] hover:underline font-bold ml-1 transition-colors"
          >
            Learn more
            <ArrowRightIcon className="w-3 h-3 text-[#FFDD00]" />
          </Link>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Dismiss announcement"
          className="text-neutral-300 hover:text-white p-1 rounded transition-colors focus:outline-none focus:ring-1 focus:ring-white"
        >
          <CloseIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
