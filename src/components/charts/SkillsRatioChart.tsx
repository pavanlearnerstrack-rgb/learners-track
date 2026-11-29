"use client";

import React from "react";

export default function SkillsRatioChart() {
  return (
    <div aria-label="Curriculum credit ratio chart" className="p-8 rounded-2xl bg-surface-light border border-line shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider">
            UGC B.Voc Framework
          </span>
          <h3 className="heading-3 text-brand-navy mt-0.5">
            Credit distribution ratio
          </h3>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-tint text-brand-navy border border-brand-navy/10">
          6 Semesters (180 Credits)
        </span>
      </div>

      {/* Visual Radial / Donut Ring */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-5 flex justify-center">
          <div className="relative w-44 h-44 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
              {/* Background track circle */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#E3E7F1"
                strokeWidth="12"
              />
              {/* 60% Skills Arc */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#283B8E"
                strokeWidth="12"
                strokeDasharray={`${2 * Math.PI * 40 * 0.6} ${2 * Math.PI * 40 * 0.4}`}
                strokeDashoffset="0"
                strokeLinecap="round"
              />
              {/* 40% General Education Arc */}
              <circle
                cx="50"
                cy="50"
                r="40"
                fill="none"
                stroke="#FFD400"
                strokeWidth="12"
                strokeDasharray={`${2 * Math.PI * 40 * 0.4} ${2 * Math.PI * 40 * 0.6}`}
                strokeDashoffset={`-${2 * Math.PI * 40 * 0.6}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-2xl font-black text-brand-navy font-mono block">60 / 40</span>
              <span className="text-[10px] text-neutral-500 uppercase font-semibold">Skills / Edu</span>
            </div>
          </div>
        </div>

        <div className="md:col-span-7 space-y-4">
          <div className="p-4 rounded-xl bg-brand-tint border border-brand-navy/10">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded bg-brand-primary" />
              <h4 className="text-sm font-bold text-brand-navy">60% Vocational & Technical Skills</h4>
            </div>
            <p className="caption-2 text-neutral-600 leading-relaxed">
              108 practical credits awarded through live coding labs, industrial projects, equipment training, and corporate internship semesters.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-surface-subtle border border-line">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3 h-3 rounded bg-brand-accent border border-brand-navy/20" />
              <h4 className="text-sm font-bold text-brand-navy">40% General Education Foundation</h4>
            </div>
            <p className="caption-2 text-neutral-600 leading-relaxed">
              72 credits covering technical communication, software ethics, workplace compliance, and applied mathematics.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
