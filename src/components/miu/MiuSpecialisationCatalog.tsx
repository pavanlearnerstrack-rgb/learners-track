"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react";
import { MiuProgram } from "@/data/miu";
import { cn } from "@/lib/utils";

interface Props {
  specialisations: MiuProgram[];
}

const tabs = [
  "All 12 Specialisations",
  "Health and allied sciences",
  "Computing and IT",
  "Data, AI and robotics",
] as const;

export default function MiuSpecialisationCatalog({ specialisations }: Props) {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All 12 Specialisations");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = specialisations.filter((spec) => {
    const matchesTab =
      activeTab === "All 12 Specialisations" || spec.category === activeTab;
    const matchesSearch =
      spec.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spec.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spec.careerRoles.some((r) => r.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesTab && matchesSearch;
  });

  return (
    <div id="specialisations" className="space-y-8 scroll-mt-24">
      {/* Category Tabs & Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab;
            const count =
              tab === "All 12 Specialisations"
                ? specialisations.length
                : specialisations.filter((s) => s.category === tab).length;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "min-h-[42px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-2 border",
                  isSelected
                    ? "bg-[#38CFEA]/15 text-[#38CFEA] border-[#38CFEA]/45"
                    : "bg-white/[0.04] text-[#B6C3E0] hover:text-white border-white/[0.1]"
                )}
              >
                <span>{tab}</span>
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded-full tabular-nums",
                    isSelected ? "bg-[#38CFEA] text-[#040816] font-bold" : "bg-white/[0.08] text-[#B6C3E0]"
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[260px]">
          <MagnifyingGlass
            size={16}
            weight="bold"
            className="text-[#94A3C4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search B.Voc degrees or careers..."
            aria-label="Search B.Voc specialisations"
            className="w-full min-h-[44px] bg-white/[0.06] border border-white/[0.14] rounded-xl pl-10 pr-4 text-base sm:text-xs text-white placeholder-[#94A3C4] focus:outline-none focus:border-[#38CFEA]"
          />
        </div>
      </div>

      {/* Degree Cards Grid */}
      {filtered.length === 0 ? (
        <div className="glass-panel p-12 text-center">
          <p className="text-sm font-medium text-[#B6C3E0]">
            No B.Voc specialisations matched &quot;{searchQuery}&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((spec) => (
            <div
              key={spec.slug}
              className="glass-card p-6 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#38CFEA] bg-[#38CFEA]/12 border border-[#38CFEA]/30 px-2.5 py-1 rounded-full">
                    {spec.category}
                  </span>
                  <span className="text-[11px] font-medium text-[#6EE7B7]">
                    NSQF L4 to L7
                  </span>
                </div>

                <h3 className="title-3 font-semibold text-white group-hover:text-[#38CFEA] transition-colors leading-snug">
                  <Link href={`/miu/${spec.slug}`}>{spec.name}</Link>
                </h3>

                <p className="text-xs text-[#B6C3E0] line-clamp-2 leading-relaxed">
                  {spec.summary}
                </p>

                <div className="pt-1">
                  <span className="text-[10px] uppercase font-semibold text-[#94A3C4] block mb-1.5">
                    Target Roles
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {spec.careerRoles.slice(0, 3).map((role) => (
                      <span
                        key={role}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.1] text-[#D4DFF7]"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-5 border-t border-white/[0.1] flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase text-[#94A3C4] font-semibold block">
                    Duration
                  </span>
                  <span className="font-mono text-xs font-semibold text-white tabular-nums">
                    3 Years · 6 Semesters
                  </span>
                </div>

                <Link
                  href={`/miu/${spec.slug}`}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-[#38CFEA]/20 border border-white/[0.14] hover:border-[#38CFEA]/50 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>View degree</span>
                  <ArrowRight size={12} weight="bold" className="text-[#38CFEA]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
