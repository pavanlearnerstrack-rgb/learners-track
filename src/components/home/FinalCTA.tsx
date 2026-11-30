import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function FinalCTA() {
  return (
    <section
      aria-label="Final enrollment call to action"
      className="py-20 sm:py-24 px-4 sm:px-6 bg-brand-navy text-white border-t border-brand-primary/40 text-center"
    >
      <div className="max-w-4xl mx-auto space-y-6">
        <span className="caption-3 uppercase font-bold text-brand-accent tracking-wider block">
          Begin your journey
        </span>
        <h2 className="heading-1 hero-text-gradient max-w-2xl mx-auto font-bold">
          Start your career transition today
        </h2>
        <p className="body-1 text-neutral-300 max-w-xl mx-auto leading-relaxed">
          Book a free 45 minute live demo class with an industry mentor. Experience practical code instruction with no upfront commitment required.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link
            href="/book-demo"
            className="btn-sun px-6 py-3.5 rounded-xl font-bold text-sm tracking-tight flex items-center gap-2"
          >
            <span>Book a free demo class</span>
            <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
          </Link>

          <Link
            href="/courses"
            className="caption-2 font-medium text-neutral-300 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors flex items-center gap-1.5 py-2"
          >
            <span>Explore all programs</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>

        <p className="caption-3 text-neutral-400 pt-3">
          Daily slots open at 11:00, 15:00, 18:00, and 20:00 IST. Confirmation sent immediately via WhatsApp.
        </p>
      </div>
    </section>
  );
}
