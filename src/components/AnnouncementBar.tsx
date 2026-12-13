"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X } from "@phosphor-icons/react";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      role="region"
      aria-label="Admissions announcement"
      className="bg-[#101B35] border-b border-[#1D2B50] text-white py-2 px-4 text-xs"
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-3">
        <p className="flex-1 text-center font-medium text-[#E5ECF8]">
          UGC recognised B.Voc degrees and Advanced Diplomas with{" "}
          <strong className="font-semibold text-white">Manipur International University</strong> ·{" "}
          <Link href="/book-demo" className="font-semibold text-[#9EB7F5] underline underline-offset-2 hover:text-white">
            Book a free 45 min demo
          </Link>
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="w-8 h-8 rounded-md flex items-center justify-center text-[#B8C5DF] hover:text-white hover:bg-white/10 shrink-0"
        >
          <X size={14} weight="bold" />
        </button>
      </div>
    </div>
  );
}
