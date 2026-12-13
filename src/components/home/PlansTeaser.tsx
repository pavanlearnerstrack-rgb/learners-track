"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Minus } from "@phosphor-icons/react";
import { programs } from "@/lib/programs";

const comparisonRows = [
  { label: "Mentored training sessions", smart: "Yes", advance: "Yes" },
  { label: "Live interactive sessions", smart: "Yes", advance: "Yes" },
  { label: "Live recorded session archive", smart: "No", advance: "Yes" },
  { label: "Study material and class notes", smart: "No", advance: "Yes" },
  { label: "LMS access for 1 year", smart: "Yes", advance: "Yes" },
  { label: "Capstone project support", smart: "Yes", advance: "Yes" },
  { label: "3 industry verified certificates", smart: "Yes", advance: "Yes" },
  { label: "Mock interviews and ATS resume help", smart: "Yes", advance: "Yes" },
  { label: "LinkedIn strategy and soft skills", smart: "Yes", advance: "Yes" },
  { label: "100% placement support (3 interviews)", smart: "No", advance: "Yes" },
  { label: "Lifetime community and master classes", smart: "No", advance: "Yes" },
];

export default function PlansTeaser() {
  const [selectedSlug, setSelectedSlug] = useState("full-stack-web-development");
  const [mobilePlanTab, setMobilePlanTab] = useState<"smart" | "advance">("advance");

  const current = programs.find((p) => p.slug === selectedSlug) || programs[0];

  return (
    <section
      aria-label="Smart vs Advance tuition comparison"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-brand-tint border-y border-line"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-2">
              Two ways to take any program
            </span>
            <h2 className="heading-2 text-brand-navy">
              <span className="highlight-word">Smart vs Advance</span> learning format
            </h2>
            <p className="body-3 text-slate mt-2 prose-justify">
              Every short program comes in two transparent formats. Select a program below to inspect its exact fee, duration, and live session hours before booking your demo.
            </p>
          </div>

          <div className="w-full lg:w-80 space-y-1.5">
            <label
              htmlFor="home-plan-program"
              className="text-xs font-bold uppercase tracking-wider text-brand-navy block"
            >
              Inspect fee for program
            </label>
            <select
              id="home-plan-program"
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full min-h-[48px] px-3.5 rounded-xl bg-white border border-line text-base sm:text-xs font-bold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-primary"
            >
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.smartFee} / {p.advanceFee})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Selected Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-line shadow-sm flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] uppercase font-bold tracking-wider text-slate">
                  Format 01
                </span>
                <span className="text-xs font-semibold text-brand-primary">
                  {current.duration} · {current.liveHours}
                </span>
              </div>
              <h3 className="title-2 font-bold text-brand-navy">Smart Learning</h3>
              <div className="mt-3 mb-5">
                <span className="text-3xl font-mono font-bold text-brand-navy tabular-nums">
                  {current.smartFee}
                </span>
                <span className="text-xs text-[#0F7B57] font-semibold block mt-1">
                  EMI available · Global range ₹5,999 to ₹7,999
                </span>
              </div>
              <p className="body-4 text-slate prose-justify">
                Core live mentor sessions, 1 year LMS access, capstone guidance, 3 industry verified certificates, and interview prep.
              </p>
            </div>
            <Link
              href={`/book-demo?course=${encodeURIComponent(current.slug)}&plan=smart`}
              className="btn-navy min-h-[44px] w-full text-xs font-bold inline-flex items-center justify-center gap-2"
            >
              <span>Book demo for Smart ({current.smartFee})</span>
              <ArrowRight size={14} weight="bold" className="text-brand-accent" />
            </Link>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-white border-2 border-brand-primary shadow-md flex flex-col justify-between gap-6 relative">
            <span className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-brand-accent text-brand-navy text-[11px] font-bold shadow-xs">
              Placement Recommended
            </span>
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[11px] uppercase font-bold tracking-wider text-brand-primary">
                  Format 02
                </span>
                <span className="text-xs font-semibold text-brand-primary">
                  {current.duration} · {current.liveHours}
                </span>
              </div>
              <h3 className="title-2 font-bold text-brand-navy">Advance Learning</h3>
              <div className="mt-3 mb-5">
                <span className="text-3xl font-mono font-bold text-brand-primary tabular-nums">
                  {current.advanceFee}
                </span>
                <span className="text-xs text-[#0F7B57] font-semibold block mt-1">
                  EMI available · Global range ₹7,999 to ₹9,999
                </span>
              </div>
              <p className="body-4 text-slate prose-justify">
                Everything in Smart Learning plus live recorded session archives, printed/digital class notes, lifetime community access, and 3 guaranteed interviews.
              </p>
            </div>
            <Link
              href={`/book-demo?course=${encodeURIComponent(current.slug)}&plan=advance`}
              className="btn-sun min-h-[44px] w-full text-xs font-bold inline-flex items-center justify-center gap-2"
            >
              <span>Book demo for Advance ({current.advanceFee})</span>
              <ArrowRight size={14} weight="bold" className="text-brand-navy" />
            </Link>
          </div>
        </div>

        {/* Desktop Side-by-Side Deliverable Matrix */}
        <div className="hidden md:block rounded-2xl bg-white border border-line overflow-hidden shadow-xs">
          <div className="grid grid-cols-12 bg-surface-subtle border-b border-line px-6 py-4 text-xs font-bold uppercase tracking-wider text-brand-navy">
            <div className="col-span-6">What you get ({current.name})</div>
            <div className="col-span-3 text-center">Smart ({current.smartFee})</div>
            <div className="col-span-3 text-center text-brand-primary">Advance ({current.advanceFee})</div>
          </div>
          <div className="divide-y divide-line">
            {comparisonRows.map((row) => (
              <div key={row.label} className="grid grid-cols-12 px-6 py-3.5 text-xs items-center">
                <div className="col-span-6 font-medium text-brand-navy">{row.label}</div>
                <div className="col-span-3 flex justify-center">
                  {row.smart === "Yes" ? (
                    <CheckCircle size={18} weight="fill" className="text-[#0F7B57]" aria-label="Included" />
                  ) : (
                    <Minus size={16} className="text-neutral-400" aria-label="Not included" />
                  )}
                </div>
                <div className="col-span-3 flex justify-center">
                  <CheckCircle size={18} weight="fill" className="text-brand-primary" aria-label="Included" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Tabbed Plan Checklist (<768px) */}
        <div className="md:hidden rounded-2xl bg-white border border-line overflow-hidden shadow-xs">
          <div className="grid grid-cols-2 border-b border-line bg-surface-subtle p-1 gap-1">
            <button
              type="button"
              onClick={() => setMobilePlanTab("smart")}
              className={`min-h-[44px] rounded-xl text-xs font-bold transition-colors ${
                mobilePlanTab === "smart" ? "bg-brand-navy text-white" : "text-slate"
              }`}
            >
              Smart ({current.smartFee})
            </button>
            <button
              type="button"
              onClick={() => setMobilePlanTab("advance")}
              className={`min-h-[44px] rounded-xl text-xs font-bold transition-colors ${
                mobilePlanTab === "advance" ? "bg-brand-navy text-white" : "text-slate"
              }`}
            >
              Advance ({current.advanceFee})
            </button>
          </div>
          <ul className="divide-y divide-line">
            {comparisonRows.map((row) => {
              const included = mobilePlanTab === "advance" || row.smart === "Yes";
              return (
                <li key={row.label} className="px-4 py-3 flex items-center justify-between gap-3 text-xs">
                  <span className={included ? "text-brand-navy font-medium" : "text-neutral-400"}>
                    {row.label}
                  </span>
                  {included ? (
                    <CheckCircle size={18} weight="fill" className="text-[#0F7B57] shrink-0" />
                  ) : (
                    <Minus size={16} className="text-neutral-300 shrink-0" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="text-center">
          <Link
            href="/plans"
            className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center gap-1.5 min-h-[44px]"
          >
            <span>Inspect the full 22 program fee chart on Plans</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
}
