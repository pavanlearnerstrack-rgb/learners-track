"use client";

import React from "react";
import Link from "next/link";
import {
  Sparkle,
  Phone,
  WhatsappLogo,
  CalendarCheck,
} from "@phosphor-icons/react";

export default function FloatingHelpers() {
  return (
    <aside
      aria-label="Quick help actions"
      className="hidden lg:flex fixed bottom-5 right-5 z-40 flex-col gap-2 bg-white border border-line rounded-2xl p-2 shadow-xl"
    >
      <Link
        href="/career-advisor"
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-brand-tint hover:bg-brand-navy hover:text-white text-brand-navy text-xs font-semibold transition-colors"
      >
        <Sparkle size={15} weight="fill" className="text-brand-primary" />
        <span>Track Advisor</span>
      </Link>

      <a
        href="tel:+919646362327"
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-surface-subtle hover:bg-brand-tint text-brand-navy text-xs font-semibold transition-colors"
      >
        <Phone size={15} weight="bold" className="text-brand-primary" />
        <span>Call +91 9646362327</span>
      </a>

      <a
        href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20would%20like%20to%20learn%20more%20about%20your%20programs."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-3 py-2 rounded-xl bg-ok text-white hover:opacity-95 text-xs font-semibold transition-opacity"
      >
        <WhatsappLogo size={16} weight="fill" />
        <span>WhatsApp</span>
      </a>

      <Link
        href="/book-demo"
        className="btn-sun flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold"
      >
        <CalendarCheck size={15} weight="bold" />
        <span>Free demo</span>
      </Link>
    </aside>
  );
}
