"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle, Minus } from "@phosphor-icons/react";
import { programs } from "@/lib/programs";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { AnimatedPrice } from "@/components/motion/MotionPrimitives";

const comparisonRows = [
  { label: "Mentored live training sessions", smart: true, advance: true },
  { label: "LMS access for 1 year", smart: true, advance: true },
  { label: "Capstone project guidance", smart: true, advance: true },
  { label: "3 industry verified certificates", smart: true, advance: true },
  { label: "Mock interviews & ATS resume prep", smart: true, advance: true },
  { label: "Live recorded session archive", smart: false, advance: true },
  { label: "Study material & class notes", smart: false, advance: true },
  { label: "100% placement support (3 interviews)", smart: false, advance: true },
  { label: "Lifetime community & master classes", smart: false, advance: true },
];

export default function PlansTeaser() {
  const [selectedSlug, setSelectedSlug] = useState("full-stack-web-development");
  const [mobileTab, setMobileTab] = useState<"smart" | "advance">("advance");
  const current = programs.find((p) => p.slug === selectedSlug) || programs[0];

  return (
    <section
      aria-label="Smart vs Advance learning plans"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#040816] border-b border-white/[0.08]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <EyebrowTag>Transparent Short Program Pricing</EyebrowTag>
            <h2 className="heading-2 text-white">
              Two formats for{" "}
              <span className="hero-text-gradient">any short program</span>
            </h2>
            <p className="body-3 text-[#B6C3E0] prose-justify">
              Switch programs below to animate exact Smart and Advance tuition, session hours, and cohort length. EMI is available on both formats.
            </p>
          </div>

          <div className="w-full lg:w-80 space-y-1.5">
            <label htmlFor="home-plan-select" className="text-xs font-semibold text-[#D4DFF7] block">
              Inspect exact tuition for
            </label>
            <select
              id="home-plan-select"
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="w-full min-h-[48px] px-3.5 rounded-xl bg-[#070D24] border border-white/[0.16] text-base sm:text-xs font-semibold text-white focus:outline-none focus:border-[#38CFEA]"
            >
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.smartFee} / {p.advanceFee})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Two Plan Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[#94A3C4]">
                <span className="uppercase tracking-wider font-semibold">Smart Learning</span>
                <span className="font-mono">{current.duration} · {current.liveHours}</span>
              </div>
              <div className="min-h-[44px] flex items-baseline">
                <AnimatedPrice
                  value={current.smartFee}
                  className="font-mono text-4xl font-semibold text-white tabular-nums"
                />
              </div>
              <p className="text-xs text-[#6EE7B7] font-medium">
                EMI available · Global range ₹5,999 to ₹7,999
              </p>
              <p className="body-4 text-[#B6C3E0]">
                Core mentored classes, 1 year LMS video revision, 3 industry certificates, and resume/interview coaching.
              </p>
            </div>
            <Link
              href={`/book-demo?course=${encodeURIComponent(current.slug)}&plan=smart`}
              className="btn-glass min-h-[46px] w-full text-xs inline-flex items-center justify-center gap-2"
            >
              <span>Book demo for Smart ({current.smartFee})</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>

          <div className="gradient-border-card">
            <div className="p-7 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase tracking-wider font-semibold text-[#38CFEA]">
                    Advance Learning · Recommended
                  </span>
                  <span className="font-mono text-[#B6C3E0]">{current.duration} · {current.liveHours}</span>
                </div>
                <div className="min-h-[44px] flex items-baseline">
                  <AnimatedPrice
                    value={current.advanceFee}
                    className="font-mono text-4xl font-semibold text-[#38CFEA] tabular-nums"
                  />
                </div>
                <p className="text-xs text-[#6EE7B7] font-medium">
                  EMI available · Global range ₹7,999 to ₹9,999
                </p>
                <p className="body-4 text-[#B6C3E0]">
                  Everything in Smart plus recorded session downloads, study material, lifetime alumni access, and 3 guaranteed interviews.
                </p>
              </div>
              <Link
                href={`/book-demo?course=${encodeURIComponent(current.slug)}&plan=advance`}
                className="btn-electric min-h-[46px] w-full text-xs inline-flex items-center justify-center gap-2"
              >
                <span>Book demo for Advance ({current.advanceFee})</span>
                <ArrowRight size={13} weight="bold" />
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Paper Deliverables Table */}
        <div className="hidden md:block surface-paper rounded-3xl border border-[#DCE3F1] overflow-hidden shadow-lg">
          <div className="grid grid-cols-12 px-6 py-4 bg-[#E9EEF7] border-b border-[#DCE3F1] text-xs font-semibold uppercase tracking-wider text-[#070D24]">
            <div className="col-span-6">What you get ({current.name})</div>
            <div className="col-span-3 text-center">Smart ({current.smartFee})</div>
            <div className="col-span-3 text-center text-[#215AEF]">Advance ({current.advanceFee})</div>
          </div>
          <div className="divide-y divide-[#DCE3F1]">
            {comparisonRows.map((r) => (
              <div key={r.label} className="grid grid-cols-12 px-6 py-3 text-xs items-center">
                <div className="col-span-6 font-medium text-[#070D24]">{r.label}</div>
                <div className="col-span-3 flex justify-center">
                  {r.smart ? (
                    <CheckCircle size={17} weight="fill" className="text-[#0F7B57]" />
                  ) : (
                    <Minus size={15} className="text-[#94A3B8]" />
                  )}
                </div>
                <div className="col-span-3 flex justify-center">
                  <CheckCircle size={17} weight="fill" className="text-[#215AEF]" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Tabbed Checklist */}
        <div className="md:hidden surface-paper rounded-2xl border border-[#DCE3F1] overflow-hidden">
          <div className="grid grid-cols-2 p-1 bg-[#E9EEF7] border-b border-[#DCE3F1] gap-1">
            <button
              type="button"
              onClick={() => setMobileTab("smart")}
              className={`min-h-[44px] rounded-xl text-xs font-semibold ${
                mobileTab === "smart" ? "bg-[#0A1540] text-white" : "text-[#334155]"
              }`}
            >
              Smart ({current.smartFee})
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("advance")}
              className={`min-h-[44px] rounded-xl text-xs font-semibold ${
                mobileTab === "advance" ? "bg-[#215AEF] text-white" : "text-[#334155]"
              }`}
            >
              Advance ({current.advanceFee})
            </button>
          </div>
          <ul className="divide-y divide-[#DCE3F1]">
            {comparisonRows.map((r) => {
              const inc = mobileTab === "advance" || r.smart;
              return (
                <li key={r.label} className="px-4 py-3 flex items-center justify-between text-xs">
                  <span className={inc ? "text-[#070D24] font-medium" : "text-[#94A3B8]"}>
                    {r.label}
                  </span>
                  {inc ? (
                    <CheckCircle size={17} weight="fill" className="text-[#0F7B57] shrink-0" />
                  ) : (
                    <Minus size={15} className="text-[#CBD5E1] shrink-0" />
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="text-center">
          <Link href="/plans" className="text-xs font-semibold text-[#38CFEA] hover:underline inline-flex items-center gap-1.5">
            <span>Inspect full 22 program fee chart on Plans</span>
            <ArrowRight size={13} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
}
