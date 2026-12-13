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

  const filteredPrograms =
    activeTrack === "All"
      ? programs
      : programs.filter((p) => p.track === activeTrack);

  return (
    <div
      aria-label="Fee comparison bar chart"
      className="surface-paper p-6 sm:p-8 rounded-3xl border border-[#DCE3F1] shadow-sm"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-[#DCE3F1]">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-[#E8EEF8] border border-[#DCE3F1] text-[11px] uppercase font-semibold text-[#215AEF] tracking-wider mb-2">
            Catalogue Fee Matrix
          </span>
          <h3 className="heading-3 text-[#070D24]">
            Smart vs Advance tuition fees across all 22 programs
          </h3>
          <p className="caption-2 text-[#475569] mt-1">
            Compare exact fees per program. Every fee includes 1 year LMS access, tool stacks, and 3 verified certificates.
          </p>
        </div>

        <div className="flex items-center gap-5 text-xs font-semibold shrink-0 text-[#070D24]">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-[#0A1540]" />
            <span>Smart Learning</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-[#215AEF]" />
            <span>Advance Learning</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
        <button
          type="button"
          onClick={() => setActiveTrack("All")}
          className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
            activeTrack === "All"
              ? "bg-[#0A1540] text-white"
              : "bg-white text-[#334155] hover:text-[#070D24] border border-[#DCE3F1]"
          }`}
        >
          All 22 Programs
        </button>
        {tracksOrder.map((track) => (
          <button
            type="button"
            key={track}
            onClick={() => setActiveTrack(track)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              activeTrack === track
                ? "bg-[#0A1540] text-white"
                : "bg-white text-[#334155] hover:text-[#070D24] border border-[#DCE3F1]"
            }`}
          >
            {track} ({programs.filter((p) => p.track === track).length})
          </button>
        ))}
      </div>

      <div className="space-y-3.5">
        {filteredPrograms.map((prog) => {
          const isSelected = prog.slug === selectedSlug;
          const smartWidth = `${(prog.smartFeeNumber / maxFee) * 100}%`;
          const advanceWidth = `${(prog.advanceFeeNumber / maxFee) * 100}%`;
          const advanceDiff = prog.advanceFeeNumber - prog.smartFeeNumber;

          return (
            <div
              key={prog.slug}
              className={`p-4 rounded-2xl border transition-colors ${
                isSelected
                  ? "bg-white border-[#215AEF] shadow-sm ring-1 ring-[#215AEF]/35"
                  : "bg-white/75 border-[#DCE3F1] hover:border-[#215AEF]/40"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 mb-2.5">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider bg-[#E8EEF8] text-[#215AEF] border border-[#DCE3F1]">
                    {prog.track}
                  </span>
                  <span className="text-sm font-semibold text-[#070D24]">{prog.name}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs tabular-nums">
                  <span className="font-semibold text-[#070D24]">Smart: {prog.smartFee}</span>
                  <span className="text-[#94A3B8]">·</span>
                  <span className="font-semibold text-[#215AEF]">Advance: {prog.advanceFee}</span>
                  <span className="text-[11px] font-sans text-[#0F7B57] font-semibold bg-[#D1FAE5] px-2 py-0.5 rounded">
                    +₹{advanceDiff.toLocaleString("en-IN")} adds placement
                  </span>
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-semibold text-[#475569] w-14 shrink-0">
                    Smart
                  </span>
                  <div className="w-full bg-[#E2E8F0] rounded-full h-2.5 overflow-hidden">
                    <div
                      className="bg-[#0A1540] h-full rounded-full"
                      style={{ width: smartWidth }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-semibold text-[#215AEF] w-14 shrink-0">
                    Advance
                  </span>
                  <div className="w-full bg-[#E2E8F0] rounded-full h-2.5 overflow-hidden">
                    <div
                      className="bg-[#215AEF] h-full rounded-full"
                      style={{ width: advanceWidth }}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="pt-6 mt-6 border-t border-[#DCE3F1] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569] tabular-nums">
        <p>EMI available on both Smart Learning and Advance Learning plans.</p>
        <p className="font-semibold text-[#070D24]">
          Showing {filteredPrograms.length} of 22 programs
        </p>
      </div>
    </div>
  );
}
