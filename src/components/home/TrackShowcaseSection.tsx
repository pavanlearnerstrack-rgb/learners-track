"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { programs } from "@/lib/programs";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";

const trackConfigs = [
  {
    track: "Data & AI",
    caption: "Applied data pipelines, predictive statistics, generative models, and BI reporting.",
  },
  {
    track: "Development",
    caption: "End to end software craftsmanship spanning front end interfaces, APIs, and distributed storage.",
  },
  {
    track: "Engineering",
    caption: "Cloud automation, IoT sensor architecture, robotics firmware, CAD, and VLSI design.",
  },
  {
    track: "Security",
    caption: "Network defense, penetration testing, vulnerability audits, and ethical hacking.",
  },
  {
    track: "Business",
    caption: "Growth marketing analytics, corporate finance modeling, and human resource platforms.",
  },
  {
    track: "Science",
    caption: "Computational genetics workflows, bioinformatics sequence modeling, and nanoscale simulation.",
  },
] as const;

export default function TrackShowcaseSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = trackConfigs[activeIdx];
  const trackPrograms = programs.filter((p) => p.track === current.track);

  return (
    <section
      aria-label="Program index by discipline track"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-[#E6EAF1]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <EyebrowTag>Six Discipline Tracks</EyebrowTag>
            <h2 className="heading-1 text-[#101B35]">
              Structured directory of short programs
            </h2>
          </div>
          <Link
            href={`/courses?track=${encodeURIComponent(current.track)}`}
            className="text-sm font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Filter catalogue by {current.track}</span>
            <ArrowRight size={15} weight="bold" />
          </Link>
        </Reveal>

        {/* Left Index Tabs + Right Structured Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Rail */}
          <div
            role="tablist"
            aria-label="Discipline tracks"
            className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0"
          >
            {trackConfigs.map((cfg, idx) => {
              const count = programs.filter((p) => p.track === cfg.track).length;
              const selected = idx === activeIdx;
              return (
                <button
                  key={cfg.track}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    "min-h-[48px] px-4 py-3 rounded-xl border text-left flex items-center justify-between gap-3 shrink-0 transition-colors",
                    selected
                      ? "bg-[#101B35] text-white border-[#101B35]"
                      : "bg-[#F6F8FC] text-[#101B35] border-[#E6EAF1] hover:border-[#CBD5E6]"
                  )}
                >
                  <span className="text-sm font-semibold whitespace-nowrap">{cfg.track}</span>
                  <span
                    className={cn(
                      "text-xs tabular-nums",
                      selected ? "text-[#CBD7F2]" : "text-[#596579]"
                    )}
                  >
                    {count} courses
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Track Program Index */}
          <div
            role="tabpanel"
            className="lg:col-span-8 rounded-2xl border border-[#E6EAF1] bg-white overflow-hidden"
          >
            <div className="px-6 py-5 bg-[#F6F8FC] border-b border-[#E6EAF1] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="title-2 text-[#101B35]">{current.track} Track</h3>
                <p className="text-xs text-[#596579] mt-0.5">{current.caption}</p>
              </div>
              <span className="text-xs font-semibold text-[#2855C5] tabular-nums shrink-0">
                {trackPrograms.length} programs
              </span>
            </div>

            <div className="divide-y divide-[#E6EAF1]">
              {trackPrograms.map((p) => (
                <Link
                  key={p.slug}
                  href={`/courses/${p.slug}`}
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F6F8FC] transition-colors group"
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-semibold text-[#101B35] group-hover:text-[#2855C5] transition-colors">
                        {p.name}
                      </span>
                      {p.popular && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#EEF2FA] text-[#2855C5]">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#596579] truncate">
                      {p.duration} · {p.liveHours} · {p.tools.slice(0, 3).join(", ")}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 tabular-nums">
                    <div className="text-left sm:text-right">
                      <span className="text-xs text-[#596579] block">Smart / Advance</span>
                      <span className="text-sm font-semibold text-[#101B35]">
                        {p.smartFee}{" "}
                        <span className="text-[#596579] font-normal">/ {p.advanceFee}</span>
                      </span>
                    </div>
                    <ArrowRight
                      size={15}
                      weight="bold"
                      className="text-[#596579] group-hover:text-[#2855C5] transition-colors"
                    />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
