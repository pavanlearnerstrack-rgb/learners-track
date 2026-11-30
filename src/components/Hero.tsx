import React from "react";
import Link from "next/link";
import { ArrowRightIcon, StarIcon, CheckCircleIcon } from "./Icons";

export default function Hero() {
  return (
    <section
      aria-label="Learners Track introduction"
      className="bg-brand-navy text-white pt-24 sm:pt-28 pb-20 px-4 sm:px-6 text-center"
    >
      <div className="max-w-[680px] mx-auto flex flex-col items-center">
        {/* Announcement Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 mb-6">
          <span className="w-2 h-2 rounded-full bg-brand-accent" />
          <span className="caption-3 uppercase tracking-wider text-neutral-200 font-semibold">
            B.Voc degrees with Manipur International University live
          </span>
        </div>

        {/* Heading capped at 680px, centred */}
        <h1 className="heading-1 hero-text-gradient font-black max-w-[680px] mb-6">
          Future ready career training institute
        </h1>

        {/* Value Proposition paragraph capped at 680px */}
        <p className="body-1 text-neutral-300 max-w-[680px] mb-8 leading-relaxed">
          Live mentor led classes, 1 year LMS access, and dedicated placement support from day one. UGC recognised B.Voc vocational degrees and 22 industry certified programs.
        </p>

        {/* Primary Action & Plain Secondary Text Link */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-14">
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
            <span>Explore programs</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Static Row of Three Verified Facts */}
        <div className="w-full pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 text-center">
          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center gap-1.5 text-brand-accent mb-1">
              <StarIcon className="w-4 h-4 fill-brand-accent" />
              <span className="text-xl sm:text-2xl font-bold font-mono text-white">4.9 / 5</span>
            </div>
            <span className="caption-2 text-neutral-300">from 1,000+ students</span>
          </div>

          <div className="flex flex-col items-center justify-center border-y sm:border-y-0 sm:border-x border-white/10 py-4 sm:py-0">
            <div className="flex items-center gap-1.5 text-brand-accent mb-1">
              <CheckCircleIcon className="w-4 h-4 text-brand-accent" />
              <span className="text-xl sm:text-2xl font-bold font-mono text-white">200+</span>
            </div>
            <span className="caption-2 text-neutral-300">hiring partners</span>
          </div>

          <div className="flex flex-col items-center justify-center">
            <div className="flex items-center gap-1.5 text-brand-accent mb-1">
              <CheckCircleIcon className="w-4 h-4 text-brand-accent" />
              <span className="text-xl sm:text-2xl font-bold font-mono text-white">85%</span>
            </div>
            <span className="caption-2 text-neutral-300">success rate</span>
          </div>
        </div>
      </div>
    </section>
  );
}
