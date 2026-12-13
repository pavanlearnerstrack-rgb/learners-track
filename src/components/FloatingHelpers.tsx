"use client";

import React from "react";
import Link from "next/link";
import {
  Compass,
  Phone,
  WhatsappLogo,
  CalendarCheck,
} from "@phosphor-icons/react";

export default function FloatingHelpers() {
  return (
    <aside
      aria-label="Quick help actions"
      className="hidden lg:flex fixed bottom-5 right-5 z-40 flex-col gap-1.5 glass-panel p-2 shadow-2xl"
    >
      <Link
        href="/career-advisor"
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.1] text-white text-xs font-medium transition-colors"
      >
        <Compass size={15} weight="bold" className="text-[#38CFEA]" />
        <span>Track Advisor</span>
      </Link>

      <a
        href="tel:+919646362327"
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.1] text-white text-xs font-medium transition-colors font-mono tabular-nums"
      >
        <Phone size={15} weight="bold" className="text-[#38CFEA]" />
        <span>+91 9646362327</span>
      </a>

      <a
        href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20would%20like%20to%20learn%20more%20about%20your%20programs."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#10B981]/20 hover:bg-[#10B981]/30 border border-[#10B981]/40 text-[#6EE7B7] text-xs font-semibold transition-colors"
      >
        <WhatsappLogo size={16} weight="fill" />
        <span>WhatsApp</span>
      </a>

      <Link
        href="/book-demo"
        className="btn-electric flex items-center justify-center gap-1.5 px-3 py-2 text-xs"
      >
        <CalendarCheck size={15} weight="bold" />
        <span>Free demo</span>
      </Link>
    </aside>
  );
}
