"use client";

import React, { useState } from "react";
import { CheckCircleIcon, SparkleIcon, ArrowRightIcon } from "./Icons";

interface MatrixRow {
  feature: string;
  smart: boolean | string;
  advance: boolean | string;
  category?: string;
}

const matrixRows: MatrixRow[] = [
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
  // Exclusive in Advance Learning
  { feature: "Live interactive doubt rooms", smart: false, advance: true },
  { feature: "Live recorded session archive", smart: false, advance: true },
  { feature: "Study material and class notes", smart: false, advance: true },
  { feature: "100% placement support", smart: false, advance: true },
  { feature: "Guaranteed interview opportunities", smart: false, advance: "3 guaranteed interviews" },
  { feature: "Lifetime community and master classes", smart: false, advance: true },
];

export default function ComparisonMatrix() {
  const [mobileActiveFormat, setMobileActiveFormat] = useState<"smart" | "advance">("advance");

  return (
    <section id="comparison" aria-label="Smart versus Advance learning comparison" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] mb-4">
          <SparkleIcon className="w-3.5 h-3.5 text-brand-cyan" />
          <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium">
            Format options
          </span>
        </div>
        <h2 className="heading-2 text-white">
          Smart vs Advance learning
        </h2>
        <p className="body-3 text-neutral-400 mt-3 text-pretty">
          Choose the learning pace and career support level that fits your goals. Flexible monthly EMI options available for both formats.
        </p>
      </div>

      {/* Mobile Format Switcher */}
      <div className="md:hidden flex rounded-xl bg-[#181818] border border-[#272727] p-1 mb-8 max-w-sm mx-auto">
        <button
          onClick={() => setMobileActiveFormat("smart")}
          className={`flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all ${
            mobileActiveFormat === "smart"
              ? "bg-[#272727] text-white shadow"
              : "text-neutral-400"
          }`}
        >
          Smart Learning
        </button>
        <button
          onClick={() => setMobileActiveFormat("advance")}
          className={`flex-1 py-2.5 rounded-lg text-xs font-semibold transition-all ${
            mobileActiveFormat === "advance"
              ? "bg-brand-accent text-white shadow"
              : "text-neutral-400"
          }`}
        >
          Advance Learning
        </button>
      </div>

      {/* Comparison Table */}
      <div className="rounded-2xl bg-[#181818] border border-[#272727] overflow-hidden shadow-2xl">
        {/* Sticky Header Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#272727] bg-[#1F1F1F] p-6 items-center">
          <div className="hidden md:block md:col-span-6">
            <span className="title-4 text-white block">Curriculum and career features</span>
            <span className="caption-4 text-neutral-400">All deliverables verified with mentor feedback</span>
          </div>

          {/* Smart Learning Column Header */}
          <div className={`md:col-span-3 text-center md:text-left p-4 rounded-xl md:p-0 ${mobileActiveFormat === "smart" ? "block" : "hidden md:block"}`}>
            <span className="caption-4 font-mono text-neutral-400 uppercase tracking-wider block">Format 01</span>
            <h3 className="title-3 text-white">Smart Learning</h3>
            <div className="mt-2">
              <span className="title-2 font-mono text-white">₹5,999 to ₹7,999</span>
              <span className="caption-4 text-emerald-400 block font-medium">EMI available</span>
            </div>
            <a
              href="#demo-class"
              className="mt-4 button-sm bg-[#272727] hover:bg-[#313131] text-white rounded-lg w-full text-center block"
            >
              Select Smart
            </a>
          </div>

          {/* Advance Learning Column Header */}
          <div className={`md:col-span-3 text-center md:text-left p-4 rounded-xl bg-brand-deep/30 border border-brand-accent/40 md:border-0 md:bg-transparent md:p-0 ${mobileActiveFormat === "advance" ? "block" : "hidden md:block"}`}>
            <div className="flex items-center gap-2 mb-1 justify-center md:justify-start">
              <span className="caption-4 font-mono text-brand-cyan uppercase tracking-wider">Format 02</span>
              <span className="caption-5 px-1.5 py-0.5 rounded bg-brand-deep text-brand-cyan border border-brand-accent/40">
                Recommended
              </span>
            </div>
            <h3 className="title-3 text-white">Advance Learning</h3>
            <div className="mt-2">
              <span className="title-2 font-mono text-white">₹7,999 to ₹9,999</span>
              <span className="caption-4 text-emerald-400 block font-medium">EMI available</span>
            </div>
            <a
              href="#demo-class"
              className="mt-4 button-sm bg-brand-accent hover:bg-brand-accentHover text-white rounded-lg w-full text-center block shadow-lg"
            >
              Select Advance
            </a>
          </div>
        </div>

        {/* Feature Rows */}
        <div className="divide-y divide-[#272727]">
          {matrixRows.map((row, idx) => (
            <div
              key={row.feature}
              className={`grid grid-cols-1 md:grid-cols-12 p-4 sm:p-5 items-center transition-colors ${
                idx % 2 === 0 ? "bg-[#181818]" : "bg-[#161616]"
              }`}
            >
              {/* Feature Name */}
              <div className="md:col-span-6 font-medium text-sm text-neutral-200">
                {row.feature}
              </div>

              {/* Smart Learning Value */}
              <div className={`md:col-span-3 py-2 md:py-0 text-sm ${mobileActiveFormat === "smart" ? "block" : "hidden md:block"}`}>
                <div className="flex items-center gap-2">
                  <span className="md:hidden caption-4 text-neutral-500">Smart: </span>
                  {typeof row.smart === "string" ? (
                    <span className="caption-2 font-medium text-neutral-300">{row.smart}</span>
                  ) : row.smart ? (
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs">
                      <CheckCircleIcon className="w-4 h-4" />
                      <span>Included</span>
                    </div>
                  ) : (
                    <span className="text-neutral-600 text-xs">—</span>
                  )}
                </div>
              </div>

              {/* Advance Learning Value */}
              <div className={`md:col-span-3 py-2 md:py-0 text-sm ${mobileActiveFormat === "advance" ? "block" : "hidden md:block"}`}>
                <div className="flex items-center gap-2">
                  <span className="md:hidden caption-4 text-neutral-500">Advance: </span>
                  {typeof row.advance === "string" ? (
                    <span className="caption-2 font-semibold text-brand-cyan">{row.advance}</span>
                  ) : row.advance ? (
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs">
                      <CheckCircleIcon className="w-4 h-4" />
                      <span className="font-medium">Included</span>
                    </div>
                  ) : (
                    <span className="text-neutral-600 text-xs">—</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
