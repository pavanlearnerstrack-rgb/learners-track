import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function FinalCTA() {
  return (
    <section
      aria-label="Final enrollment call to action"
      className="py-12 sm:py-20 px-4 sm:px-6 bg-brand-navy text-white border-t border-brand-primary/40 text-center"
    >
      <div className="max-w-4xl mx-auto space-y-5 sm:space-y-6">
        <span className="caption-4 sm:caption-3 uppercase font-bold text-brand-accent tracking-wider block">
          Begin your journey
        </span>
        <h2 className="text-2xl sm:text-4xl md:text-5xl hero-text-gradient max-w-2xl mx-auto font-black leading-tight">
          Start your career transition today
        </h2>
        <p className="text-xs sm:text-base text-[#E6EAF5] max-w-xl mx-auto leading-relaxed">
          Book a free 45 minute live demo class with an industry mentor. Experience practical code instruction with no upfront commitment required.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5">
          <Link
            href="/book-demo"
            className="btn-sun px-6 py-3.5 rounded-xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 w-full sm:w-auto text-center"
          >
            <span>Book a free demo class</span>
            <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
          </Link>

          <Link
            href="/courses"
            className="text-xs sm:text-sm font-medium text-white hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors flex items-center justify-center gap-1.5 py-2 w-full sm:w-auto text-center"
          >
            <span>Explore all programs</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>

        <p className="caption-3 text-[#CAD2E8] pt-3">
          Daily slots open at 11:00, 15:00, 18:00, and 20:00 IST. Confirmation sent immediately via WhatsApp.
        </p>
      </div>
    </section>
  );
}
