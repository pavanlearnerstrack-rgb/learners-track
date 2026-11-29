"use client";

import React from "react";
import { programs } from "@/lib/programs";

interface FeeBarChartProps {
  selectedSlug?: string;
}

export default function FeeBarChart({ selectedSlug = "full-stack-web-development" }: FeeBarChartProps) {
  // Key comparison programs
  const sampleSlugs = [
    "full-stack-web-development",
    "data-science",
    "generative-ai",
    "cyber-security",
    "aws",
    "digital-marketing",
  ];

  const chartPrograms = sampleSlugs.map(
    (slug) => programs.find((p) => p.slug === slug) || programs[0]
  );

  const maxFee = 11000;

  return (
    <div aria-label="Fee comparison bar chart" className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider">
            Comparative Fee Analysis
          </span>
          <h3 className="heading-3 text-brand-navy mt-0.5">
            Smart vs Advance tuition fees
          </h3>
        </div>
        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-brand-primary" />
            <span className="text-neutral-700">Smart Learning</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded bg-brand-accent border border-brand-navy/20" />
            <span className="text-neutral-700">Advance Learning</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {chartPrograms.map((prog) => {
          const isSelected = prog.slug === selectedSlug;
          const smartWidth = `${(prog.smartFeeNumber / maxFee) * 100}%`;
          const advanceWidth = `${(prog.advanceFeeNumber / maxFee) * 100}%`;

          return (
            <div
              key={prog.slug}
              className={`p-3 rounded-xl transition-all ${
                isSelected ? "bg-brand-tint border border-brand-navy/15 shadow-sm" : "bg-surface-subtle"
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className={`font-bold ${isSelected ? "text-brand-navy" : "text-neutral-700"}`}>
                  {prog.name}
                </span>
                <span className="font-mono text-neutral-500">
                  {prog.smartFee} (Smart) / {prog.advanceFee} (Adv)
                </span>
              </div>

              {/* Stacked comparison bars */}
              <div className="space-y-1">
                <div className="w-full bg-line/60 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-brand-primary h-full rounded-full transition-all duration-500"
                    style={{ width: smartWidth }}
                  />
                </div>
                <div className="w-full bg-line/60 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-brand-accent h-full rounded-full transition-all duration-500"
                    style={{ width: advanceWidth }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p className="caption-3 text-neutral-400 mt-4 text-center">
        All fees are one-time inclusive of LMS access and 3 certified credentials. Flexible monthly EMI available.
      </p>
    </div>
  );
}
