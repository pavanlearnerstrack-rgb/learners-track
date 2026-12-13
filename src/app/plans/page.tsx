"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle, Minus, ArrowRight } from "@phosphor-icons/react";
import { programs } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeeBarChart from "@/components/charts/FeeBarChart";
import { EyebrowTag, PaperPanel } from "@/components/ui/GlassPanel";
import { AnimatedPrice } from "@/components/motion/MotionPrimitives";
import { SMART_PLAN_BENEFITS, ADVANCED_PLAN_BENEFITS } from "@/lib/benefits";

const tickMatrix = [
  { feature: "Live mentor led sessions", smart: true, advance: true },
  { feature: "LMS access duration", smart: "1 year access", advance: "1 year access" },
  { feature: "Capstone project support", smart: true, advance: true },
  { feature: "Industry verified certificates", smart: "3 certificates", advance: "3 certificates" },
  { feature: "Industry skills and tool stacks", smart: true, advance: true },
  { feature: "Credential stacks and verification", smart: true, advance: true },
  { feature: "Globally recognised credentials", smart: true, advance: true },
  { feature: "Mock technical interviews", smart: true, advance: true },
  { feature: "ATS friendly resume design", smart: true, advance: true },
  { feature: "LinkedIn profile strategy", smart: true, advance: true },
  { feature: "Soft skills and workplace training", smart: true, advance: true },
  { feature: "Live interactive doubt rooms", smart: false, advance: true },
  { feature: "Live recorded session archive", smart: false, advance: true },
  { feature: "Study material and class notes", smart: false, advance: true },
  { feature: "100% placement support", smart: false, advance: true },
  { feature: "Guaranteed interview opportunities", smart: false, advance: "3 guaranteed interviews" },
  { feature: "Lifetime community and master class access", smart: false, advance: true },
];

export default function PlansPage() {
  const [selectedSlug, setSelectedSlug] = useState<string>("full-stack-web-development");
  const [mobilePlanTab, setMobilePlanTab] = useState<"smart" | "advance">("advance");
  const currentProgram = programs.find((p) => p.slug === selectedSlug) || programs[0];

  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      {/* Editorial White Header */}
      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto space-y-4">
          <nav className="flex items-center gap-2 text-xs text-[#596579]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Plans</span>
          </nav>

          <EyebrowTag>Transparent pricing across all 22 short programs</EyebrowTag>
          <h1 className="heading-1 text-[#101B35]">Smart vs Advance learning</h1>
          <p className="body-2 text-[#596579] max-w-2xl">
            Select any of our 22 short technical programs to inspect its exact Smart Learning and Advance Learning fees, duration, live hours, and deliverables.
          </p>
        </div>
      </header>

      {/* Program Selector Bar */}
      <section className="sticky top-16 sm:top-[72px] z-30 bg-white/95 backdrop-blur-sm border-b border-[#E6EAF1] py-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="w-full md:w-auto">
            <label htmlFor="program-select" className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#596579] block mb-1.5">
              Select program to view exact fees:
            </label>
            <select
              id="program-select"
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full md:min-w-[340px] min-h-[46px] bg-[#F6F8FC] border border-[#D8DFEC] rounded-xl px-3.5 text-base sm:text-sm font-semibold text-[#101B35] focus:outline-none focus:border-[#2855C5]"
            >
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.track})
                </option>
              ))}
            </select>
          </div>

          <div className="text-xs text-[#596579] tabular-nums">
            <div>
              <strong className="text-[#101B35]">Global range:</strong> Smart ₹5,999 to ₹7,999 · Advance ₹7,999 to ₹9,999
            </div>
            <div className="text-[#0F6E4E] font-semibold mt-0.5">EMI available on both formats</div>
          </div>
        </div>
      </section>

      {/* Dynamic Price Cards & Deliverables Matrix */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full space-y-12">
        <div className="editorial-card p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5] block">
              {currentProgram.track}
            </span>
            <h2 className="title-2 text-[#101B35] mt-0.5">{currentProgram.name}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#101B35] tabular-nums">
            <div>
              <span className="text-[11px] text-[#596579] block">Course duration</span>
              <span className="font-semibold">{currentProgram.duration}</span>
            </div>
            <div>
              <span className="text-[11px] text-[#596579] block">Instructor live hours</span>
              <span className="font-semibold text-[#2855C5]">{currentProgram.liveHours}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          <div className="editorial-card p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#596579] block mb-1">
                  Format 01
                </span>
                <h3 className="title-2 text-[#101B35] mb-3">Smart Learning</h3>
                <div className="mb-3 tabular-nums">
                  <div className="text-4xl font-bold tracking-tight text-[#101B35]">
                    <AnimatedPrice value={currentProgram.smartFee} />
                  </div>
                  <span className="text-xs text-[#0F6E4E] font-semibold block mt-1">
                    EMI available
                  </span>
                </div>
                <p className="body-4 text-[#596579]">
                  All {SMART_PLAN_BENEFITS.length} Smart Plan benefits included:
                </p>
              </div>

              <ul className="space-y-2.5 pt-3 border-t border-[#E6EAF1] text-left">
                {SMART_PLAN_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#101B35]">
                    <CheckCircle size={17} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
                    <span className="leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(currentProgram.slug)}&plan=smart`}
              className="btn-secondary min-h-[48px] w-full text-center font-semibold text-xs inline-flex items-center justify-center gap-2"
            >
              <span>Book demo for Smart ({currentProgram.smartFee})</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>

          <div className="rounded-2xl bg-white border-2 border-[#2855C5] shadow-[0_12px_30px_-12px_rgba(40,85,197,0.2)] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5]">
                    Format 02
                  </span>
                  <span className="px-3 py-1 rounded-md bg-[#EEF2FA] text-[#2855C5] font-semibold text-[11px]">
                    Placement Recommended
                  </span>
                </div>
                <h3 className="title-2 text-[#101B35] mb-3">Advance Learning</h3>
                <div className="mb-3 tabular-nums">
                  <div className="text-4xl font-bold tracking-tight text-[#2855C5]">
                    <AnimatedPrice value={currentProgram.advanceFee} />
                  </div>
                  <span className="text-xs text-[#0F6E4E] font-semibold block mt-1">
                    EMI available · 3 Guaranteed Interviews
                  </span>
                </div>
                <p className="body-4 text-[#596579]">
                  All {ADVANCED_PLAN_BENEFITS.length} Advanced Plan benefits included:
                </p>
              </div>

              <ul className="space-y-2.5 pt-3 border-t border-[#E6EAF1] text-left">
                {ADVANCED_PLAN_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#101B35]">
                    <CheckCircle size={17} weight="fill" className="text-[#2855C5] shrink-0 mt-0.5" />
                    <span className="leading-snug">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(currentProgram.slug)}&plan=advance`}
              className="btn-primary min-h-[48px] w-full text-center font-semibold text-xs inline-flex items-center justify-center gap-2"
            >
              <span>Book demo for Advance ({currentProgram.advanceFee})</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </div>

        <div>
          <FeeBarChart selectedSlug={currentProgram.slug} />
        </div>

        {/* Desktop Side-by-Side Matrix */}
        <PaperPanel className="hidden md:block p-0 overflow-hidden">
          <div className="px-6 py-4 bg-[#F6F8FC] border-b border-[#E6EAF1] grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wider text-[#101B35]">
            <div className="col-span-6">Detailed deliverables matrix</div>
            <div className="col-span-3">Smart ({currentProgram.smartFee})</div>
            <div className="col-span-3 text-[#2855C5]">Advance ({currentProgram.advanceFee})</div>
          </div>

          <div className="divide-y divide-[#E6EAF1]">
            {tickMatrix.map((row, idx) => (
              <div
                key={row.feature}
                className={`grid grid-cols-12 px-6 py-3.5 items-center text-xs ${
                  idx % 2 === 0 ? "bg-white" : "bg-[#F6F8FC]/60"
                }`}
              >
                <div className="col-span-6 font-semibold text-[#101B35]">{row.feature}</div>

                <div className="col-span-3">
                  {typeof row.smart === "string" ? (
                    <span className="font-semibold text-[#101B35]">{row.smart}</span>
                  ) : row.smart ? (
                    <span className="inline-flex items-center gap-1.5 text-[#0F6E4E] font-semibold">
                      <CheckCircle size={16} weight="fill" /> Included
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#596579]">
                      <Minus size={14} /> —
                    </span>
                  )}
                </div>

                <div className="col-span-3">
                  {typeof row.advance === "string" ? (
                    <span className="font-semibold text-[#2855C5]">{row.advance}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[#0F6E4E] font-semibold">
                      <CheckCircle size={16} weight="fill" /> Included
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </PaperPanel>

        {/* Mobile Tabbed Deliverables Matrix (<768px) */}
        <PaperPanel className="md:hidden p-0 overflow-hidden">
          <div className="grid grid-cols-2 p-1.5 bg-[#F6F8FC] border-b border-[#E6EAF1] gap-1.5">
            <button
              type="button"
              onClick={() => setMobilePlanTab("smart")}
              className={`min-h-[44px] rounded-xl text-xs font-semibold transition-colors ${
                mobilePlanTab === "smart" ? "bg-[#101B35] text-white" : "text-[#596579]"
              }`}
            >
              Smart ({currentProgram.smartFee})
            </button>
            <button
              type="button"
              onClick={() => setMobilePlanTab("advance")}
              className={`min-h-[44px] rounded-xl text-xs font-semibold transition-colors ${
                mobilePlanTab === "advance" ? "bg-[#2855C5] text-white" : "text-[#596579]"
              }`}
            >
              Advance ({currentProgram.advanceFee})
            </button>
          </div>
          <ul className="divide-y divide-[#E6EAF1]">
            {tickMatrix.map((row) => {
              const val = mobilePlanTab === "smart" ? row.smart : row.advance;
              return (
                <li key={row.feature} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                  <span className={val ? "text-[#101B35] font-medium" : "text-[#596579]"}>
                    {row.feature}
                  </span>
                  {typeof val === "string" ? (
                    <span className="font-semibold text-[#2855C5] shrink-0">{val}</span>
                  ) : val ? (
                    <CheckCircle size={17} weight="fill" className="text-[#0F6E4E] shrink-0" />
                  ) : (
                    <Minus size={15} className="text-[#94A3B8] shrink-0" />
                  )}
                </li>
              );
            })}
          </ul>
        </PaperPanel>
      </section>

      <Footer />
    </main>
  );
}
