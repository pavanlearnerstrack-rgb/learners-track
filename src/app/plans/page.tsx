"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle, Minus, ArrowRight } from "@phosphor-icons/react";
import { programs } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeeBarChart from "@/components/charts/FeeBarChart";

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
    <main id="main-content" className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-[#0A1540] text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#CAD2E8] mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">Plans</span>
          </nav>

          <span className="text-xs uppercase font-bold text-[#FFDD00] tracking-wider block mb-2">
            Transparent pricing across all 22 short programs
          </span>
          <h1 className="heading-1 hero-text-gradient font-bold mb-4">
            Smart vs Advance learning
          </h1>
          <p className="body-2 text-[#E6E9F5] max-w-2xl prose-justify">
            Select any of our 22 short technical programs to inspect its exact Smart Learning and Advance Learning fees, duration, live hours, and deliverables.
          </p>
        </div>
      </section>

      {/* Program Selector Bar */}
      <section className="sticky top-[64px] z-30 bg-[#FAFBFD] border-b border-[#E3E7F1] py-4 px-4 sm:px-6 shadow-xs">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div className="w-full md:w-auto">
            <label htmlFor="program-select" className="text-[11px] uppercase font-bold text-slate block mb-1">
              Select program to view exact fees:
            </label>
            <select
              id="program-select"
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full md:min-w-[320px] min-h-[46px] bg-white border-2 border-[#283B8E] rounded-xl px-3.5 text-base sm:text-sm font-bold text-[#0A1540] focus:outline-none"
            >
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.track})
                </option>
              ))}
            </select>
          </div>

          <div className="text-xs text-slate tabular-nums">
            <div>
              <strong>Global range:</strong> Smart ₹5,999 to ₹7,999 · Advance ₹7,999 to ₹9,999
            </div>
            <div className="text-[#0F7B57] font-semibold mt-0.5">EMI available on both formats</div>
          </div>
        </div>
      </section>

      {/* Dynamic Price Cards & Deliverables Matrix */}
      <section className="py-12 sm:py-14 px-4 sm:px-6 max-w-5xl mx-auto w-full space-y-12">
        <div className="p-5 sm:p-6 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1] flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase font-bold text-[#283B8E] block">{currentProgram.track}</span>
            <h2 className="title-2 font-bold text-[#0A1540]">{currentProgram.name}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#0A1540] tabular-nums">
            <div>
              <span className="text-[11px] text-slate block">Course duration</span>
              <span className="font-bold">{currentProgram.duration}</span>
            </div>
            <div>
              <span className="text-[11px] text-slate block">Instructor live hours</span>
              <span className="font-bold text-[#283B8E]">{currentProgram.liveHours}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Smart Learning Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E3E7F1] shadow-xs flex flex-col justify-between gap-6">
            <div>
              <span className="text-[11px] uppercase font-bold text-slate block mb-1">Format 01</span>
              <h3 className="title-2 font-bold text-[#0A1540] mb-3">Smart Learning</h3>
              <div className="mb-4 tabular-nums">
                <span className="text-4xl font-bold font-mono text-[#0A1540]">
                  {currentProgram.smartFee}
                </span>
                <span className="text-xs text-[#0F7B57] font-semibold block mt-1">
                  EMI available
                </span>
              </div>
              <p className="body-4 text-slate prose-justify">
                Mentored cohort sessions, 1 year LMS revision access, 3 verified certificates, and career readiness preparation.
              </p>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(currentProgram.slug)}&plan=smart`}
              className="btn-navy min-h-[44px] w-full text-center font-bold text-xs inline-flex items-center justify-center gap-2"
            >
              <span>Book demo for Smart ({currentProgram.smartFee})</span>
              <ArrowRight size={14} weight="bold" className="text-brand-accent" />
            </Link>
          </div>

          {/* Advance Learning Card */}
          <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-[#283B8E] shadow-lg flex flex-col justify-between gap-6 relative">
            <span className="absolute -top-3.5 left-6 px-3 py-1 rounded-full bg-[#FFDD00] text-[#0A1540] font-bold text-[11px] shadow-xs">
              Placement Recommended
            </span>

            <div>
              <span className="text-[11px] uppercase font-bold text-[#283B8E] block mb-1">Format 02</span>
              <h3 className="title-2 font-bold text-[#0A1540] mb-3">Advance Learning</h3>
              <div className="mb-4 tabular-nums">
                <span className="text-4xl font-bold font-mono text-[#283B8E]">
                  {currentProgram.advanceFee}
                </span>
                <span className="text-xs text-[#0F7B57] font-semibold block mt-1">
                  EMI available · 3 Guaranteed Interviews
                </span>
              </div>
              <p className="body-4 text-slate prose-justify">
                Everything in Smart plus interactive live doubt rooms, class notes, lifetime community, and 3 guaranteed interview opportunities.
              </p>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(currentProgram.slug)}&plan=advance`}
              className="btn-sun min-h-[44px] w-full text-center font-bold text-xs inline-flex items-center justify-center gap-2"
            >
              <span>Book demo for Advance ({currentProgram.advanceFee})</span>
              <ArrowRight size={14} weight="bold" className="text-brand-navy" />
            </Link>
          </div>
        </div>

        {/* All 22 Programs Fee Comparison Chart */}
        <div>
          <FeeBarChart selectedSlug={currentProgram.slug} />
        </div>

        {/* Desktop Side-by-Side Matrix */}
        <div className="hidden md:block rounded-2xl bg-white border border-[#E3E7F1] overflow-hidden shadow-xs">
          <div className="px-6 py-4 bg-[#FAFBFD] border-b border-[#E3E7F1] grid grid-cols-12 items-center text-xs font-bold uppercase tracking-wider text-brand-navy">
            <div className="col-span-6">Detailed deliverables matrix</div>
            <div className="col-span-3">Smart ({currentProgram.smartFee})</div>
            <div className="col-span-3 text-brand-primary">Advance ({currentProgram.advanceFee})</div>
          </div>

          <div className="divide-y divide-[#E3E7F1]">
            {tickMatrix.map((row, idx) => (
              <div
                key={row.feature}
                className={`grid grid-cols-12 px-6 py-3.5 items-center text-xs ${
                  idx % 2 === 0 ? "bg-white" : "bg-[#FAFBFD]"
                }`}
              >
                <div className="col-span-6 font-semibold text-[#0A1540]">{row.feature}</div>

                <div className="col-span-3">
                  {typeof row.smart === "string" ? (
                    <span className="font-semibold text-[#0A1540]">{row.smart}</span>
                  ) : row.smart ? (
                    <span className="inline-flex items-center gap-1.5 text-[#0F7B57] font-semibold">
                      <CheckCircle size={16} weight="fill" /> Included
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-neutral-400">
                      <Minus size={14} /> —
                    </span>
                  )}
                </div>

                <div className="col-span-3">
                  {typeof row.advance === "string" ? (
                    <span className="font-bold text-[#283B8E]">{row.advance}</span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-[#0F7B57] font-semibold">
                      <CheckCircle size={16} weight="fill" /> Included
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Tabbed Deliverables Matrix (<768px) */}
        <div className="md:hidden rounded-2xl bg-white border border-line overflow-hidden shadow-xs">
          <div className="grid grid-cols-2 p-1 bg-surface-subtle border-b border-line gap-1">
            <button
              type="button"
              onClick={() => setMobilePlanTab("smart")}
              className={`min-h-[44px] rounded-xl text-xs font-bold transition-colors ${
                mobilePlanTab === "smart" ? "bg-brand-navy text-white" : "text-slate"
              }`}
            >
              Smart ({currentProgram.smartFee})
            </button>
            <button
              type="button"
              onClick={() => setMobilePlanTab("advance")}
              className={`min-h-[44px] rounded-xl text-xs font-bold transition-colors ${
                mobilePlanTab === "advance" ? "bg-brand-navy text-white" : "text-slate"
              }`}
            >
              Advance ({currentProgram.advanceFee})
            </button>
          </div>
          <ul className="divide-y divide-line">
            {tickMatrix.map((row) => {
              const val = mobilePlanTab === "smart" ? row.smart : row.advance;
              return (
                <li key={row.feature} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                  <span className={val ? "text-brand-navy font-medium" : "text-neutral-400"}>
                    {row.feature}
                  </span>
                  {typeof val === "string" ? (
                    <span className="font-bold text-brand-primary shrink-0">{val}</span>
                  ) : val ? (
                    <CheckCircle size={17} weight="fill" className="text-[#0F7B57] shrink-0" />
                  ) : (
                    <Minus size={15} className="text-neutral-300 shrink-0" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Footer />
    </main>
  );
}
