"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
                  "min-h-[42px] px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-2 border",
                  isSelected
                    ? "bg-[#101B35] text-white border-[#101B35]"
                    : "bg-white text-[#596579] hover:text-[#101B35] border-[#E6EAF1]"
                )}
              >
                <span>{tab}</span>
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded tabular-nums",
                    isSelected ? "bg-white/20 text-white font-bold" : "bg-[#F6F8FC] text-[#101B35]"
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
            className="text-[#596579] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search B.Voc degrees or careers..."
            aria-label="Search B.Voc specialisations"
            className="w-full min-h-[44px] bg-white border border-[#D8DFEC] rounded-xl pl-10 pr-4 text-base sm:text-xs text-[#101B35] placeholder-[#596579] focus:outline-none focus:border-[#2855C5]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="editorial-card p-12 text-center">
          <p className="text-sm font-medium text-[#596579]">
            No B.Voc specialisations matched &quot;{searchQuery}&quot;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((spec) => (
            <div
              key={spec.slug}
              className="editorial-card overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <Link
                  href={`/miu/${spec.slug}`}
                  className="block relative aspect-[16/10] w-full bg-[#EEF2FA] border-b border-[#E6EAF1] overflow-hidden"
                >
                  <Image
                    src={`/img/bvoc/${spec.slug}.webp`}
                    alt={`${spec.name} — B.Voc Degree`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-md bg-white/95 border border-[#E6EAF1] text-[#101B35] text-[10px] font-semibold">
                      UGC B.Voc Degree
                    </span>
                  </div>
                </Link>

                <div className="p-6 pb-0 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2855C5] bg-[#EEF2FA] border border-[#DCE4F5] px-2.5 py-1 rounded-md">
                      {spec.category}
                    </span>
                    <span className="text-[11px] font-semibold text-[#0F6E4E]">
                      NSQF L4 to L7
                    </span>
                  </div>

                  <h3 className="title-3 font-semibold text-[#101B35] group-hover:text-[#2855C5] transition-colors leading-snug">
                    <Link href={`/miu/${spec.slug}`}>{spec.name}</Link>
                  </h3>

                  <p className="text-xs text-[#596579] line-clamp-2 leading-relaxed">
                    {spec.summary}
                  </p>

                  <div className="pt-1">
                    <span className="text-[10px] uppercase font-semibold text-[#596579] block mb-1.5">
                      Target Roles
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {spec.careerRoles.slice(0, 3).map((role) => (
                        <span
                          key={role}
                          className="text-[10px] px-2 py-0.5 rounded bg-[#F6F8FC] border border-[#E6EAF1] text-[#101B35]"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-4 mt-5 border-t border-[#E6EAF1] flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase text-[#596579] font-semibold block">
                    Duration
                  </span>
                  <span className="text-xs font-semibold text-[#101B35] tabular-nums">
                    3 Years · 6 Semesters
                  </span>
                </div>

                <Link
                  href={`/miu/${spec.slug}`}
                  className="btn-secondary min-h-[40px] px-3.5 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <span>View degree</span>
                  <ArrowRight size={12} weight="bold" className="text-[#2855C5]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
