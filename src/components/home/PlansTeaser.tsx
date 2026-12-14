import React from "react";
import Link from "next/link";
import { CheckCircle, ArrowRight } from "@phosphor-icons/react/dist/ssr";

const smartHighlights = [
  "Mentored training sessions",
  "1 year LMS access",
  "3 industry verified certificates",
  "Mock interviews and ATS resume",
];

const advanceHighlights = [
  "Live interactive sessions and notes",
  "100% placement support, 3 interviews",
  "Lifetime community and masterclasses",
  "All Smart plan benefits",
];

export default function PlansTeaser() {
  return (
    <section
      aria-label="Learning plans"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F5F7FB] border-y border-[#E5E9F0] text-[#101B35]"
    >
      <div className="max-w-[1200px] mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="heading-2 text-[#101B35]">Smart vs Advance</h2>
            <p className="body-4 text-[#687386]">
              Choose self-paced mentorship or full placement support.
            </p>
          </div>
          <Link
            href="/plans"
            className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>Compare plans</span>
            <ArrowRight size={13} weight="bold" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Smart */}
          <div className="rounded-xl border border-[#E5E9F0] bg-white p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="title-2 text-[#101B35]">Smart</h3>
                <span className="text-sm font-bold text-[#101B35] tabular-nums">
                  ₹5,999 – ₹7,999
                </span>
              </div>
              <ul className="space-y-2.5">
                {smartHighlights.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#101B35]">
                    <CheckCircle size={16} weight="fill" className="text-[#16A34A] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/plans"
              className="btn-secondary min-h-[44px] w-full text-xs font-semibold inline-flex items-center justify-center"
            >
              View Smart
            </Link>
          </div>

          {/* Advance */}
          <div className="rounded-xl border-2 border-[#2855C5] bg-white p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="title-2 text-[#101B35]">Advance</h3>
                <span className="text-sm font-bold text-[#2855C5] tabular-nums">
                  ₹7,999 – ₹9,999
                </span>
              </div>
              <ul className="space-y-2.5">
                {advanceHighlights.map((b) => (
                  <li key={b} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#101B35]">
                    <CheckCircle size={16} weight="fill" className="text-[#2855C5] shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/plans"
              className="btn-primary min-h-[44px] w-full text-xs font-semibold inline-flex items-center justify-center"
            >
              View Advance
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
