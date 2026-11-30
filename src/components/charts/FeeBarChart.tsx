"use client";

import React, { useState } from "react";
import { programs, Program } from "@/lib/programs";

interface FeeBarChartProps {
  selectedSlug?: string;
}

const tracksOrder: Program["track"][] = [
  "Development",
  "Data & AI",
  "Engineering",
  "Security",
  "Business",
  "Science",
];

export default function FeeBarChart({ selectedSlug = "full-stack-web-development" }: FeeBarChartProps) {
  const [activeTrack, setActiveTrack] = useState<string>("All");
  const maxFee = 11000;

  const filteredPrograms = activeTrack === "All"
    ? programs
    : programs.filter((p) => p.track === activeTrack);

  return (
    <div aria-label="Fee comparison bar chart" className="p-6 sm:p-8 rounded-3xl bg-surface-light border border-line shadow-sm">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-line">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy/5 border border-brand-navy/10 mb-2">
            <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider">
              Comprehensive Catalogue Economics
            </span>
          </div>
          <h3 className="heading-3 text-brand-navy">
            Smart vs Advance tuition fees across all 22 programs
          </h3>
          <p className="caption-2 text-neutral-500 mt-1">
            Compare one time tuition investments across tracks. Every fee includes 1 year LMS access, tools, and 3 verified certificates.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-5 text-xs font-semibold shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-brand-primary" />
            <span className="text-neutral-700">Smart Learning</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-brand-accent border border-brand-navy/20" />
            <span className="text-neutral-700">Advance Learning (adds guaranteed interviews)</span>
          </div>
        </div>
      </div>

      {/* Track Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
        <button
          onClick={() => setActiveTrack("All")}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTrack === "All"
              ? "bg-brand-navy text-white shadow-sm"
              : "bg-surface-subtle text-neutral-600 hover:text-brand-navy border border-line"
          }`}
        >
          All 22 Programs
        </button>
        {tracksOrder.map((track) => (
          <button
            key={track}
            onClick={() => setActiveTrack(track)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTrack === track
                ? "bg-brand-navy text-white shadow-sm"
                : "bg-surface-subtle text-neutral-600 hover:text-brand-navy border border-line"
            }`}
          >
            {track} ({programs.filter((p) => p.track === track).length})
          </button>
        ))}
      </div>

      {/* Program Fee Bars */}
      <div className="space-y-3.5">
        {filteredPrograms.map((prog) => {
          const isSelected = prog.slug === selectedSlug;
          const smartWidth = `${(prog.smartFeeNumber / maxFee) * 100}%`;
          const advanceWidth = `${(prog.advanceFeeNumber / maxFee) * 100}%`;
          const advanceDiff = prog.advanceFeeNumber - prog.smartFeeNumber;

          return (
            <div
              key={prog.slug}
              className={`p-4 rounded-2xl transition-all border ${
                isSelected
                  ? "bg-brand-tint border-brand-primary shadow-sm ring-1 ring-brand-primary/40"
                  : "bg-surface-subtle border-line/70 hover:border-brand-primary/30"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 mb-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-brand-navy/5 text-brand-primary border border-brand-primary/15">
                    {prog.track}
                  </span>
                  <span className={`text-sm font-bold ${isSelected ? "text-brand-navy" : "text-neutral-800"}`}>
                    {prog.name}
                  </span>
                  {prog.popular && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-brand-accent text-brand-navy">
                      Popular
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="font-bold text-brand-navy">
                    Smart: {prog.smartFee}
                  </span>
                  <span className="text-neutral-300">•</span>
                  <span className="font-bold text-brand-primary">
                    Advance: {prog.advanceFee}
                  </span>
                  <span className="text-[11px] font-sans text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    +₹{advanceDiff.toLocaleString("en-IN")} adds interviews
                  </span>
                </div>
              </div>

              {/* Two stacked comparison bars */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 w-14 shrink-0">Smart</span>
                  <div className="w-full bg-line/80 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="bg-brand-primary h-full rounded-full transition-all duration-500"
                      style={{ width: smartWidth }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-bold text-neutral-400 w-14 shrink-0">Advance</span>
                  <div className="w-full bg-line/80 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="bg-brand-accent h-full rounded-full transition-all duration-500"
                      style={{ width: advanceWidth }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-6 mt-6 border-t border-line flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
        <p>
          Flexible monthly EMI plans available on both tiers with leading Indian payment partners.
        </p>
        <p className="font-medium text-brand-navy">
          Showing {filteredPrograms.length} of 22 programs
        </p>
      </div>
    </div>
  );
}
