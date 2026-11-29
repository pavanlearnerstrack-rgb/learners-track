"use client";

import React, { useState } from "react";
import { GraduationCapIcon, CloseIcon, ArrowRightIcon } from "./Icons";

export default function AnnouncementBar() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="relative z-50 bg-[#131209] border-b border-[#272727] py-2 px-4 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between text-xs sm:text-sm text-neutral-300">
        <div className="flex items-center gap-2 mx-auto">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-300 text-[11px] font-medium border border-amber-500/20">
            <GraduationCapIcon className="w-3.5 h-3.5" />
            Announcement
          </span>
          <span className="font-normal text-neutral-200">
            B.Voc degrees and advanced diplomas with Manipur International University are now live
          </span>
          <a
            href="#bvoc-story"
            className="hidden sm:inline-flex items-center gap-1 text-brand-cyan hover:underline font-medium ml-1 transition-colors"
          >
            Learn more
            <ArrowRightIcon className="w-3 h-3" />
          </a>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          aria-label="Dismiss announcement"
          className="text-neutral-400 hover:text-white p-1 rounded transition-colors focus:outline-none focus:ring-1 focus:ring-neutral-500"
        >
          <CloseIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
