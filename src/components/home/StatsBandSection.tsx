"use client";

import React from "react";
import { AnimatedCounter } from "@/components/motion/MotionPrimitives";
import { EyebrowTag } from "@/components/ui/GlassPanel";

const realStats = [
  { value: 22, suffix: "", label: "Short Technical Programs" },
  { value: 13, suffix: "", label: "MIU Advanced Diplomas" },
  { value: 12, suffix: "", label: "UGC B.Voc Specialisations" },
  { value: 4.9, decimals: 1, suffix: "/5", label: "From 1,000+ Students" },
  { value: 200, suffix: "+", label: "Hiring Partners" },
  { value: 85, suffix: "%", label: "Career Transition Success" },
  { value: 1, suffix: " year", label: "LMS Revision Access" },
];

export default function StatsBandSection() {
  return (
    <section
      aria-label="Verified academic and career statistics"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#070D24] border-b border-white/[0.08]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2.5">
            <EyebrowTag>Verified Academic Figures</EyebrowTag>
            <h2 className="heading-2 text-white">Outcomes measured in real numbers</h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4">
          {realStats.map((stat) => (
            <div
              key={stat.label}
              className="glass-card p-5 flex flex-col justify-between gap-2"
            >
              <AnimatedCounter
                value={stat.value}
                decimals={stat.decimals || 0}
                suffix={stat.suffix}
                className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums"
              />
              <span className="text-[11px] leading-snug text-[#94A3C4]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
