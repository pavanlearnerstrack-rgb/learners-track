"use client";

import React from "react";
import CountUp from "@/components/CountUp";
import AnimatedContent from "@/components/AnimatedContent";

const stats = [
  { value: 22, suffix: "", label: "Short technical programs" },
  { value: 13, suffix: "", label: "MIU Advanced Diplomas" },
  { value: 12, suffix: "", label: "B.Voc specialisations" },
  { value: 4.9, suffix: "/5", decimals: 1, label: "From 1,000+ students" },
  { value: 200, suffix: "+", label: "Hiring partners" },
  { value: 85, suffix: "%", label: "Career transition success" },
  { value: 1, suffix: " year", label: "LMS access included" },
];

export default function StatsBandSection() {
  return (
    <section
      aria-label="Published institutional figures"
      className="py-14 sm:py-16 px-4 sm:px-6 bg-white border-b border-[#E5E9F0]"
    >
      <div className="max-w-[1200px] mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <h2 className="title-3 text-[#101B35]">
            Published institute &amp; placement figures
          </h2>
          <span className="text-xs text-[#596579]">
            Figures published across Learners Track program pages
          </span>
        </div>

        <AnimatedContent distance={20} duration={0.6} trigger="scroll">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 divide-y sm:divide-y-0 sm:divide-x divide-[#E5E9F0] rounded-xl border border-[#E5E9F0] bg-[#F5F7FB]">
            {stats.map((item) => (
              <div key={item.label} className="p-4 sm:p-5 flex flex-col justify-between gap-1.5">
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#101B35] tabular-nums">
                  <CountUp
                    to={item.value}
                    suffix={item.suffix}
                    decimals={item.decimals ?? 0}
                    duration={1.3}
                    trigger="view"
                  />
                </div>
                <p className="text-xs text-[#596579] leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
