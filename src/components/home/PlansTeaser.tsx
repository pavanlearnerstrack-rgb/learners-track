"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "@phosphor-icons/react";
import { programs } from "@/lib/programs";
import { AnimatedPrice, Reveal } from "@/components/motion/MotionPrimitives";
import { EyebrowTag } from "@/components/ui/GlassPanel";

const smartHighlights = [
  "Live mentor led sessions",
  "1 year LMS access included",
  "3 industry verified certificates",
  "Mock technical interviews and ATS resume design",
];

const advanceHighlights = [
  "Everything in Smart Learning",
  "Live interactive doubt rooms & session archive",
  "Study material and comprehensive class notes",
  "100% placement support with 3 guaranteed interviews",
];

export default function PlansTeaser() {
  const [slug, setSlug] = useState("full-stack-web-development");
  const current = programs.find((p) => p.slug === slug) || programs[0];

  return (
    <section
      aria-label="Smart vs Advance learning plans"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F6F8FC] border-b border-[#E6EAF1]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <EyebrowTag>Smart vs Advance Pricing</EyebrowTag>
            <h2 className="heading-1 text-[#101B35]">
              Choose the learning format for your program
            </h2>
            <p className="body-3 text-[#596579]">
              Fees vary by short program (Smart ₹5,999–₹7,999 · Advance ₹7,999–₹9,999). EMI available on both formats.
            </p>
          </div>

          <div className="w-full lg:w-auto">
            <label
              htmlFor="home-plans-select"
              className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#596579] block mb-1.5"
            >
              Inspect fees by program:
            </label>
            <select
              id="home-plans-select"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full lg:min-w-[320px] h-12 px-3.5 rounded-xl bg-white border border-[#D8DFEC] text-base sm:text-sm font-semibold text-[#101B35] focus:outline-none focus:border-[#2855C5]"
            >
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.duration})
                </option>
              ))}
            </select>
          </div>
        </Reveal>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="editorial-card p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#596579]">
                  Format 01 · Smart Learning
                </span>
                <span className="text-xs text-[#596579] tabular-nums">
                  {current.duration} · {current.liveHours}
                </span>
              </div>

              <div className="text-4xl font-bold text-[#101B35] tabular-nums">
                <AnimatedPrice value={current.smartFee} />
              </div>

              <ul className="space-y-2.5 pt-3 border-t border-[#E6EAF1]">
                {smartHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#101B35]">
                    <CheckCircle size={17} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(current.slug)}&plan=smart`}
              className="btn-secondary min-h-[46px] w-full text-xs inline-flex items-center justify-center gap-2"
            >
              <span>Book demo for Smart ({current.smartFee})</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>

          <div className="rounded-xl bg-white border-2 border-[#2855C5] shadow-[0_12px_30px_-12px_rgba(40,85,197,0.2)] p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#2855C5]">
                  Format 02 · Advance Learning
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#EEF2FA] text-[#2855C5] font-semibold text-[11px]">
                  Placement Recommended
                </span>
              </div>

              <div className="text-4xl font-bold text-[#2855C5] tabular-nums">
                <AnimatedPrice value={current.advanceFee} />
              </div>

              <ul className="space-y-2.5 pt-3 border-t border-[#E6EAF1]">
                {advanceHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#101B35]">
                    <CheckCircle size={17} weight="fill" className="text-[#2855C5] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(current.slug)}&plan=advance`}
              className="btn-primary min-h-[46px] w-full text-xs inline-flex items-center justify-center gap-2"
            >
              <span>Book demo for Advance ({current.advanceFee})</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/plans"
            className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Inspect full 17-item feature matrix &amp; 22-program fee chart</span>
            <ArrowRight size={13} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
}
