"use client";

import React from "react";

export default function SkillsRatioChart() {
  return (
    <div aria-label="Curriculum ratio chart" className="glass-panel p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="text-[11px] uppercase font-semibold text-[#38CFEA] tracking-[0.14em] block">
            UGC B.Voc Framework
          </span>
          <h3 className="heading-3 text-white mt-0.5">
            Skills vs general education ratio
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.06] text-[#D4DFF7] border border-white/[0.12] w-fit">
          3 Years · 6 Semesters · NSQF L4 to L7
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#38CFEA"
                strokeWidth="12"
                strokeDasharray={`${2 * Math.PI * 40 * 0.6} ${2 * Math.PI * 40 * 0.4}`}
                strokeDashoffset="0"
                strokeLinecap="round"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#2F6BFF"
                strokeWidth="12"
                strokeDasharray={`${2 * Math.PI * 40 * 0.4} ${2 * Math.PI * 40 * 0.6}`}
                strokeDashoffset={`-${2 * Math.PI * 40 * 0.6}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-2xl font-semibold text-white font-mono tabular-nums block">60 / 40</span>
              <span className="text-[10px] text-[#94A3C4] uppercase font-semibold">Skills / Edu</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.1]">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded bg-[#38CFEA] shrink-0" />
              <h4 className="text-sm font-semibold text-white">60% Vocational &amp; Technical Skills</h4>
            </div>
            <p className="text-xs text-[#B6C3E0] leading-relaxed">
              Practical laboratory sessions, coding projects, clinical rotations, industrial internships and tool stack mastery.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.1]">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded bg-[#2F6BFF] shrink-0" />
              <h4 className="text-sm font-semibold text-white">40% General Education Foundation</h4>
            </div>
            <p className="text-xs text-[#B6C3E0] leading-relaxed">
              Foundational domain theory, technical communication, workplace compliance, and applied sciences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
