"use client";

import React from "react";
import CountUp from "@/components/CountUp";
import AnimatedContent from "@/components/AnimatedContent";

const trustItems = [
  { value: 4.9, suffix: "/5", decimals: 1, label: "From 1,000+ students" },
  { value: 200, suffix: "+", decimals: 0, label: "Hiring partners" },
  { value: 85, suffix: "%", decimals: 0, label: "Career transition success" },
  { value: 1, suffix: " Year", decimals: 0, label: "LMS access included" },
];

export default function StatsBandSection() {
  return (
    <section
      aria-label="Brand trust indicators"
      className="py-10 sm:py-12 px-4 sm:px-6 bg-[#070D24] border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto">
        <AnimatedContent distance={16} duration={0.55} trigger="scroll">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {trustItems.map((item) => (
              <div
                key={item.label}
                className="luxury-glass rounded-2xl px-5 py-5 flex flex-col justify-between gap-1"
              >
                <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                  <CountUp
                    to={item.value}
                    suffix={item.suffix}
                    decimals={item.decimals}
                    duration={1.25}
                    trigger="view"
                  />
                </div>
                <p className="text-xs text-[#9AA8C4] leading-snug">{item.label}</p>
              </div>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
