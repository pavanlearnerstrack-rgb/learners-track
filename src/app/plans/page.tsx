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
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      {/* Hero Header */}
      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-7xl mx-auto space-y-4 relative z-10">
          <nav className="flex items-center gap-2 text-xs text-[#9CB0DE]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">Plans</span>
          </nav>

          <EyebrowTag>Transparent pricing across all 22 short programs</EyebrowTag>
          <h1 className="heading-1 font-semibold max-w-3xl text-balance">
            Smart vs <span className="hero-text-gradient">Advance learning</span>
          </h1>
          <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
            Select any of our 22 short technical programs to inspect its exact Smart Learning and Advance Learning fees, duration, live hours, and deliverables.
          </p>
        </div>
      </header>

      {/* Program Selector Bar */}
      <section className="sticky top-16 sm:top-[72px] z-30 glass-nav border-b border-white/12 py-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="w-full md:w-auto">
            <label htmlFor="program-select" className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#9CB0DE] block mb-1.5">
              Select program to view exact fees:
            </label>
            <select
              id="program-select"
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full md:min-w-[340px] min-h-[48px] bg-[#070D24] border border-white/20 rounded-xl px-3.5 text-base sm:text-sm font-semibold text-white focus:outline-none focus:border-[#38CFEA]"
            >
              {programs.map((p) => (
                <option key={p.slug} value={p.slug} className="bg-[#070D24] text-white">
                  {p.name} ({p.track})
                </option>
              ))}
            </select>
          </div>

          <div className="text-xs text-[#C7D4F2] tabular-nums">
            <div>
              <strong className="text-white">Global range:</strong> Smart ₹5,999 to ₹7,999 · Advance ₹7,999 to ₹9,999
            </div>
            <div className="text-[#4AE0AD] font-semibold mt-0.5">EMI available on both formats</div>
          </div>
        </div>
      </section>

      {/* Dynamic Price Cards & Deliverables Matrix */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full space-y-12">
        <div className="glass-panel p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#38CFEA] block">
              {currentProgram.track}
            </span>
            <h2 className="title-2 font-semibold text-white mt-0.5">{currentProgram.name}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-white tabular-nums">
            <div>
              <span className="text-[11px] text-[#9CB0DE] block">Course duration</span>
              <span className="font-semibold">{currentProgram.duration}</span>
            </div>
            <div>
              <span className="text-[11px] text-[#9CB0DE] block">Instructor live hours</span>
              <span className="font-semibold text-[#38CFEA]">{currentProgram.liveHours}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Smart Learning Card */}
          <div className="glass-card p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#9CB0DE] block mb-1">
                Format 01
              </span>
              <h3 className="title-2 font-semibold text-white mb-3">Smart Learning</h3>
              <div className="mb-4 tabular-nums">
                <div className="text-4xl font-semibold font-sans tracking-tight text-white">
                  <AnimatedPrice value={currentProgram.smartFee} />
                </div>
                <span className="text-xs text-[#4AE0AD] font-semibold block mt-1">
                  EMI available
                </span>
              </div>
              <p className="body-4 text-[#C7D4F2] prose-justify">
                Mentored cohort sessions, 1 year LMS revision access, 3 verified certificates, and career readiness preparation.
              </p>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(currentProgram.slug)}&plan=smart`}
              className="btn-glass min-h-[48px] w-full text-center font-semibold text-xs inline-flex items-center justify-center gap-2 rounded-xl"
            >
              <span>Book demo for Smart ({currentProgram.smartFee})</span>
              <ArrowRight size={14} weight="bold" className="text-[#38CFEA]" />
            </Link>
          </div>

          {/* Advance Learning Card */}
          <div className="gradient-border-card p-6 sm:p-8 bg-[#0A1540]/85 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#38CFEA]">
                  Format 02
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FFDD00] text-[#040816] font-semibold text-[11px]">
                  Placement Recommended
                </span>
              </div>
              <h3 className="title-2 font-semibold text-white mb-3">Advance Learning</h3>
              <div className="mb-4 tabular-nums">
                <div className="text-4xl font-semibold font-sans tracking-tight text-[#38CFEA]">
                  <AnimatedPrice value={currentProgram.advanceFee} />
                </div>
                <span className="text-xs text-[#4AE0AD] font-semibold block mt-1">
                  EMI available · 3 Guaranteed Interviews
                </span>
              </div>
              <p className="body-4 text-[#D9E3FA] prose-justify">
                Everything in Smart plus interactive live doubt rooms, class notes, lifetime community, and 3 guaranteed interview opportunities.
              </p>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(currentProgram.slug)}&plan=advance`}
              className="btn-electric min-h-[48px] w-full text-center font-semibold text-xs inline-flex items-center justify-center gap-2 rounded-xl"
            >
              <span>Book demo for Advance ({currentProgram.advanceFee})</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </div>

        {/* All 22 Programs Fee Comparison Chart */}
        <div>
          <FeeBarChart selectedSlug={currentProgram.slug} />
        </div>

        {/* Desktop Side-by-Side Matrix inside Crisp Paper Reading Panel */}
        <PaperPanel className="hidden md:block p-0 overflow-hidden">
          <div className="px-6 py-4 bg-[#E9EFFA] border-b border-[#DCE3F1] grid grid-cols-12 items-center text-xs font-semibold uppercase tracking-wider text-[#070D24]">
            <div className="col-span-6">Detailed deliverables matrix</div>
            <div className="col-span-3">Smart ({currentProgram.smartFee})</div>
            <div className="col-span-3 text-[#215AEF]">Advance ({currentProgram.advanceFee})</div>
          </div>

          <div className="divide-y divide-[#DCE3F1]">
            {tickMatrix.map((row, idx) => (
              <div
                key={row.feature}
                className={`grid grid-cols-12 px-6 py-3.5 items-center text-xs ${
                  idx % 2 === 0 ? "bg-[#F4F7FC]" : "bg-white"
                }`}
              >
                <div className="col-span-6 font-semibold text-[#070D24]">{row.feature}</div>

                <div className="col-span-3">
                  {typeof row.smart === "string" ? (
                    <span className="font-semibold text-[#070D24]">{row.smart}</span>
                  ) : row.smart ? (
                    <span className="inline-flex items-center gap-1.5 text-[#0F7B57] font-semibold">
                      <CheckCircle size={16} weight="fill" /> Included
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#64748B]">
                      <Minus size={14} /> —
                    </span>
                  )}
                </div>

                <div className="col-span-3">
                  {typeof row.advance === "string" ? (
                    <span className="font-semibold text-[#215AEF]">{row.advance}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[#0F7B57] font-semibold">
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
          <div className="grid grid-cols-2 p-1.5 bg-[#E9EFFA] border-b border-[#DCE3F1] gap-1.5">
            <button
              type="button"
              onClick={() => setMobilePlanTab("smart")}
              className={`min-h-[44px] rounded-xl text-xs font-semibold transition-colors ${
                mobilePlanTab === "smart" ? "bg-[#0A1540] text-white" : "text-[#334155]"
              }`}
            >
              Smart ({currentProgram.smartFee})
            </button>
            <button
              type="button"
              onClick={() => setMobilePlanTab("advance")}
              className={`min-h-[44px] rounded-xl text-xs font-semibold transition-colors ${
                mobilePlanTab === "advance" ? "bg-[#215AEF] text-white" : "text-[#334155]"
              }`}
            >
              Advance ({currentProgram.advanceFee})
            </button>
          </div>
          <ul className="divide-y divide-[#DCE3F1]">
            {tickMatrix.map((row) => {
              const val = mobilePlanTab === "smart" ? row.smart : row.advance;
              return (
                <li key={row.feature} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                  <span className={val ? "text-[#070D24] font-medium" : "text-[#64748B]"}>
                    {row.feature}
                  </span>
                  {typeof val === "string" ? (
                    <span className="font-semibold text-[#215AEF] shrink-0">{val}</span>
                  ) : val ? (
                    <CheckCircle size={17} weight="fill" className="text-[#0F7B57] shrink-0" />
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
