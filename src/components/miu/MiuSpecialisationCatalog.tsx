"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MiuProgram } from "@/data/miu";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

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
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Horizontal Scrollable Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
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
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-[#0A1540] text-white shadow-sm"
                    : "bg-[#FAFBFD] text-[#555F80] hover:text-[#0A1540] border border-[#E3E7F1]"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isSelected ? "bg-[#FFD400] text-[#0A1540]" : "bg-neutral-200 text-[#555F80]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Search Input */}
        <div className="relative min-w-[260px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search degrees, tools, or careers..."
            className="w-full bg-white border border-[#E3E7F1] rounded-xl pl-9 pr-4 py-2 text-xs text-[#0A1540] placeholder-[#718096] focus:outline-none focus:border-[#283B8E]"
          />
          <svg
            className="w-4 h-4 text-[#718096] absolute left-3 top-2.5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* Degree Cards Grid */}
      {filtered.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1]">
          <p className="text-sm font-semibold text-[#555F80]">
            No degree programs matched &quot;{searchQuery}&quot;. Try adjusting your search query.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((spec) => (
            <div
              key={spec.slug}
              className="p-6 rounded-2xl bg-white border border-[#E3E7F1] hover:border-[#283B8E] shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="caption-5 uppercase font-bold text-[#283B8E] bg-[#283B8E]/5 px-2 py-0.5 rounded">
                    {spec.category}
                  </span>
                  <span className="caption-5 font-bold text-[#0F7B57]">
                    60% Practical
                  </span>
                </div>

                <h3 className="title-3 font-bold text-[#0A1540] group-hover:text-[#283B8E] transition-colors leading-snug">
                  {spec.name}
                </h3>

                <p className="text-xs text-[#555F80] line-clamp-2 leading-relaxed">
                  {spec.summary}
                </p>

                {/* Key Roles Tagline */}
                <div className="pt-2">
                  <span className="text-[10px] uppercase font-bold text-[#718096] block mb-1">
                    Career Roles:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {spec.careerRoles.slice(0, 3).map((role) => (
                      <span
                        key={role}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-[#FAFBFD] border border-[#E3E7F1] text-[#0A1540] font-medium"
                      >
                        {role}
                      </span>
                    ))}
                    {spec.careerRoles.length > 3 && (
                      <span className="text-[10px] px-1.5 py-0.5 text-[#555F80]">
                        +{spec.careerRoles.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="pt-4 mt-5 border-t border-[#E3E7F1] flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-[#718096] font-semibold block">
                    Programme Fee
                  </span>
                  <span className="font-mono text-sm font-bold text-[#0A1540]">
                    {spec.fee}
                  </span>
                </div>

                <Link
                  href={`/miu/${spec.slug}`}
                  className="px-3.5 py-2 rounded-xl bg-[#0A1540] text-white hover:bg-[#283B8E] text-xs font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>View degree</span>
                  <ArrowRightIcon className="w-3 h-3 text-[#FFD400]" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
