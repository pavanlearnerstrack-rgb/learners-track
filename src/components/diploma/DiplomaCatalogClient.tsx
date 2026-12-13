"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, MagnifyingGlass } from "@phosphor-icons/react";
import { DiplomaProgram } from "@/data/diplomas";
import { trackBadgeColors } from "@/lib/programs";
import { cn } from "@/lib/utils";

interface Props {
  diplomas: DiplomaProgram[];
}

const categories = ["All", "Data & AI", "Development", "Engineering", "Business"] as const;

export default function DiplomaCatalogClient({ diplomas }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return diplomas.filter((d) => {
      const catMatch = selectedCategory === "All" || d.track === selectedCategory;
      const queryMatch =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.tools.some((t) => t.toLowerCase().includes(q)) ||
        d.track.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [diplomas, selectedCategory, query]);

  return (
    <div id="diploma-catalog" className="space-y-8 scroll-mt-24">
      {/* Category Filter + Search Bar */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 pb-6 border-b border-[#E5E9F0]">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? diplomas.length
                : diplomas.filter((d) => d.track === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "min-h-[42px] px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap inline-flex items-center gap-2 border transition-colors",
                  active
                    ? "bg-[#101B35] text-white border-[#101B35]"
                    : "bg-white text-[#596579] hover:text-[#101B35] border-[#E5E9F0]"
                )}
              >
                <span>{cat}</span>
                <span
                  className={cn(
                    "text-[10px] px-1.5 py-0.5 rounded tabular-nums",
                    active ? "bg-white/20 text-white" : "bg-[#F5F7FB] text-[#101B35]"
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
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search diplomas or tools..."
            aria-label="Search Advanced Diplomas"
            className="w-full min-h-[44px] bg-white border border-[#D8DFEC] rounded-xl pl-10 pr-4 text-base sm:text-xs text-[#101B35] placeholder-[#596579] focus:outline-none focus:border-[#2855C5]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="editorial-card p-12 text-center space-y-3">
          <p className="text-sm font-medium text-[#596579]">
            No diploma programs matched your search.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="btn-secondary min-h-[40px] px-4 text-xs"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((d) => {
            const trackStyle = trackBadgeColors[d.track] || trackBadgeColors.Development;
            return (
              <article
                key={d.slug}
                className="editorial-card flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <Link
                    href={`/advanced-diploma/${d.slug}`}
                    className="block relative aspect-[16/10] w-full bg-[#EEF2FA] border-b border-[#E5E9F0] overflow-hidden"
                  >
                    <Image
                      src={d.image}
                      alt={d.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#101B35] text-white text-[10px] font-semibold">
                        MIU Diploma
                      </span>
                      <span className="px-2.5 py-0.5 rounded-md bg-white/95 border border-[#E5E9F0] text-[#101B35] text-[10px] font-semibold">
                        {d.duration}
                      </span>
                    </div>
                  </Link>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border",
                          trackStyle.bg,
                          trackStyle.text,
                          trackStyle.border
                        )}
                      >
                        {d.track}
                      </span>
                      <span className="text-[11px] text-[#596579] font-medium inline-flex items-center gap-1">
                        <Clock size={12} weight="bold" />
                        <span>{d.mode}</span>
                      </span>
                    </div>

                    <h3 className="title-3 font-semibold text-[#101B35] leading-snug">
                      <Link
                        href={`/advanced-diploma/${d.slug}`}
                        className="hover:text-[#2855C5] transition-colors"
                      >
                        {d.name}
                      </Link>
                    </h3>

                    <p className="text-xs text-[#596579] line-clamp-2 leading-relaxed">
                      {d.outcomes[0]}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {d.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="text-[10px] px-2 py-0.5 rounded bg-[#F5F7FB] border border-[#E5E9F0] text-[#101B35] font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                      {d.tools.length > 3 && (
                        <span className="text-[10px] px-1.5 py-0.5 text-[#596579]">
                          +{d.tools.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-3 border-t border-[#E5E9F0] bg-[#F5F7FB] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-[#596579] block">
                      Programme fee
                    </span>
                    <span className="text-base font-bold text-[#101B35] tabular-nums">
                      {d.fee}
                    </span>
                  </div>

                  <Link
                    href={`/advanced-diploma/${d.slug}`}
                    className="btn-primary min-h-[42px] px-4 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <span>View Details</span>
                    <ArrowRight size={13} weight="bold" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
