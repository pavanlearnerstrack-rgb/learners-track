"use client";

import React from "react";
import AnimatedContent from "@/components/AnimatedContent";

const trustItems = [
  { display: "4.9/5", label: "From 1,000+ students" },
  { display: "200+", label: "Hiring partners" },
  { display: "85%", label: "Career transition success" },
  { display: "1 Year", label: "LMS access included" },
];

export default function StatsBandSection() {
  return (
    <section
      aria-label="Verified Learner Outcomes"
      className="bg-[#101B35] text-white border-y border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {trustItems.map((item, idx) => (
            <AnimatedContent key={item.label} delay={idx * 0.05} distance={14}>
              <div className="luxury-glass rounded-2xl p-5 flex flex-col justify-between gap-1">
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                  {item.display}
                </div>
                <span className="text-xs font-medium text-[#A9B5CC] leading-snug">
                  {item.label}
                </span>
              </div>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
