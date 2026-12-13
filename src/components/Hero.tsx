"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Star,
  CheckCircle,
  MagnifyingGlass,
  GraduationCap,
} from "@phosphor-icons/react";
import { allPrograms } from "@/lib/programs";

const audienceChips = [
  { label: "After 10th or 12th", href: "/courses?type=bvoc" },
  { label: "Graduates", href: "/courses?type=diploma" },
  { label: "Working professionals", href: "/courses?type=short" },
];

export default function Hero() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allPrograms.slice(0, 6);
    return allPrograms
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.track.toLowerCase().includes(q) ||
          p.toolsSummary.toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) {
      router.push("/courses");
      return;
    }
    router.push(`/courses?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section
      aria-label="Learners Track introduction"
      className="bg-brand-navy text-white pt-10 sm:pt-16 pb-16 sm:pb-24 px-4 sm:px-6"
    >
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-dark-card border border-surface-dark-border max-w-full">
          <GraduationCap size={15} weight="fill" className="text-brand-accent shrink-0" />
          <span className="text-[11px] sm:text-xs uppercase tracking-wider text-brand-accent font-bold leading-snug">
            UGC recognised B.Voc &amp; Advanced Diplomas with MIU
          </span>
        </div>

        <h1 className="heading-1 hero-text-gradient max-w-[680px] mx-auto font-bold">
          Future ready career training institute
        </h1>

        <p className="body-2 text-[#E6EAF5] max-w-[640px] mx-auto">
          Live mentor led classes, 1 year LMS access, and placement support from day one. Explore 22 short programs, 13 Advanced Diplomas, and 12 UGC recognised B.Voc degrees.
        </p>

        {/* Primary CTA Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-1">
          <Link
            href="/book-demo"
            className="btn-sun px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2 w-full sm:w-auto min-h-[48px]"
          >
            <span>Book a free demo class</span>
            <ArrowRight size={16} weight="bold" className="text-brand-navy" />
          </Link>

          <Link
            href="/courses"
            className="text-sm font-bold text-white hover:text-brand-accent underline underline-offset-4 decoration-brand-accent inline-flex items-center justify-center gap-1.5 py-2.5 px-3 min-h-[44px]"
          >
            <span>Explore all 47 programs</span>
            <ArrowRight size={16} weight="bold" className="text-brand-accent" />
          </Link>
        </div>

        {/* Instant Program Search across all 47 programs */}
        <div className="max-w-xl mx-auto pt-2 relative">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <MagnifyingGlass
              size={18}
              weight="bold"
              className="text-slate absolute left-4 pointer-events-none"
            />
            <input
              type="search"
              value={query}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 180)}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses, diplomas, B.Voc..."
              aria-label="Search across all 47 programs"
              className="w-full min-h-[50px] pl-11 pr-24 rounded-xl bg-white text-brand-navy placeholder:text-slate/80 text-base sm:text-sm font-medium border-2 border-transparent focus:border-brand-accent focus:outline-none shadow-lg"
            />
            <button
              type="submit"
              className="absolute right-1.5 min-h-[38px] px-4 rounded-lg bg-brand-navy text-white hover:bg-brand-primary text-xs font-bold transition-colors"
            >
              Search
            </button>
          </form>

          {/* Instant Suggestions Dropdown */}
          {focused && suggestions.length > 0 && (
            <div
              role="listbox"
              aria-label="Matching programs"
              className="absolute left-0 right-0 top-[56px] z-30 rounded-xl bg-white border border-line shadow-2xl text-left overflow-hidden divide-y divide-line"
            >
              {suggestions.map((p) => (
                <Link
                  key={p.id}
                  href={p.href}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-brand-tint transition-colors min-h-[44px]"
                >
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold text-brand-navy truncate">
                      {p.name}
                    </p>
                    <p className="text-[11px] text-slate truncate">
                      {p.levelLabel} · {p.track} · {p.duration}
                    </p>
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-primary shrink-0 tabular-nums">
                    {p.smartFee}
                  </span>
                </Link>
              ))}
            </div>
          )}

          {/* Audience Quick Chips */}
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-[11px] text-[#CAD2E8] font-medium mr-1">
              Find by stage:
            </span>
            {audienceChips.map((chip) => (
              <Link
                key={chip.label}
                href={chip.href}
                className="min-h-[36px] px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors inline-flex items-center"
              >
                {chip.label}
              </Link>
            ))}
          </div>
        </div>

        {/* 3 Static Credibility Metrics */}
        <div className="pt-6 border-t border-white/15 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl mx-auto">
          <div>
            <div className="flex items-center justify-center gap-1.5 text-brand-accent mb-0.5">
              <Star size={16} weight="fill" className="text-brand-accent shrink-0" />
              <span className="text-lg sm:text-2xl font-bold font-mono text-white tabular-nums">4.9 / 5</span>
            </div>
            <span className="text-[11px] sm:text-xs text-[#CAD2E8] font-medium block">
              from 1,000+ students
            </span>
          </div>

          <div className="border-x border-white/15 px-2">
            <div className="flex items-center justify-center gap-1.5 text-brand-accent mb-0.5">
              <CheckCircle size={16} weight="fill" className="text-brand-accent shrink-0" />
              <span className="text-lg sm:text-2xl font-bold font-mono text-white tabular-nums">200+</span>
            </div>
            <span className="text-[11px] sm:text-xs text-[#CAD2E8] font-medium block">
              hiring partners
            </span>
          </div>

          <div>
            <div className="flex items-center justify-center gap-1.5 text-brand-accent mb-0.5">
              <CheckCircle size={16} weight="fill" className="text-brand-accent shrink-0" />
              <span className="text-lg sm:text-2xl font-bold font-mono text-white tabular-nums">85%</span>
            </div>
            <span className="text-[11px] sm:text-xs text-[#CAD2E8] font-medium block">
              success rate
            </span>
          </div>
        </div>
      </div>

      {/* Wide framed real classroom photograph (caption docked below image on mobile) */}
      <div className="max-w-5xl mx-auto mt-10 sm:mt-14">
        <div className="rounded-2xl overflow-hidden border border-white/15 bg-surface-dark-card shadow-2xl">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src="/img/site/hero-classroom.webp"
              alt="Learners Track interactive classroom session in Banjara Hills, Hyderabad"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover"
            />
            {/* Caption floating cleanly inside corner on desktop only */}
            <div className="hidden sm:block absolute bottom-5 left-5 max-w-md p-4 rounded-xl bg-brand-navy/95 border border-white/15 text-left">
              <p className="text-sm font-bold text-white">
                Live, mentor led classes with LMS access for 1 year
              </p>
              <p className="text-[11px] text-[#CAD2E8] mt-0.5">
                Banjara Hills, Hyderabad campus and live online cohorts across India
              </p>
            </div>
          </div>
          {/* Caption docked below image on small viewports */}
          <div className="sm:hidden p-4 bg-surface-dark-card border-t border-white/15 text-left">
            <p className="text-xs font-bold text-white">
              Live, mentor led classes with LMS access for 1 year
            </p>
            <p className="text-[11px] text-[#CAD2E8] mt-0.5">
              Banjara Hills, Hyderabad campus and live online cohorts across India
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
