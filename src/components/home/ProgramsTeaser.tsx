"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, VideoCamera } from "@phosphor-icons/react";
import { programs, shortCourseImages, trackBadgeColors } from "@/lib/programs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const tracks = [
  "Popular",
  "Development",
  "Data & AI",
  "Engineering",
  "Security",
  "Business",
  "Science",
] as const;

export default function ProgramsTeaser() {
  const [activeTrack, setActiveTrack] = useState<(typeof tracks)[number]>("Popular");

  const visiblePrograms = useMemo(() => {
    if (activeTrack === "Popular") {
      return programs.filter((p) => p.popular).slice(0, 4);
    }
    return programs.filter((p) => p.track === activeTrack).slice(0, 4);
  }, [activeTrack]);

  return (
    <section
      aria-label="Explore short career programs by track"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-surface-subtle border-b border-line"
    >
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-2">
              Short technical programs (22)
            </span>
            <h2 className="heading-2 text-brand-navy">
              Explore live <span className="highlight-word">mentor led cohorts</span> by track
            </h2>
            <p className="body-3 text-slate mt-2 prose-justify">
              Switch between our six training tracks to inspect duration, live session hours, industry tool stacks, and transparent Smart or Advance tuition fees per program.
            </p>
          </div>

          <Link
            href="/courses"
            className="btn-navy shrink-0 inline-flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl w-full sm:w-auto min-h-[44px]"
          >
            <span>Browse all 47 programs</span>
            <ArrowRight size={15} weight="bold" className="text-brand-accent" />
          </Link>
        </div>

        {/* Track Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Filter home programs by track"
          className="flex items-center gap-2 overflow-x-auto pb-2"
        >
          {tracks.map((track) => {
            const isSelected = activeTrack === track;
            return (
              <button
                key={track}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTrack(track)}
                className={cn(
                  "min-h-[42px] px-4 rounded-xl text-xs font-bold whitespace-nowrap transition-colors border",
                  isSelected
                    ? "bg-brand-navy text-white border-brand-navy shadow-xs"
                    : "bg-white text-slate hover:text-brand-navy border-line"
                )}
              >
                {track}
              </button>
            );
          })}
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visiblePrograms.map((p) => {
            const badgeStyle = trackBadgeColors[p.track] || trackBadgeColors.Development;
            const imgSrc = shortCourseImages[p.slug] || "/img/courses/fullstackdev-course.webp";
            return (
              <Card
                key={p.slug}
                className="border border-line border-t-4 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between overflow-hidden py-0 gap-0"
                style={{ borderTopColor: badgeStyle.bar }}
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-brand-tint overflow-hidden border-b border-line">
                    <Image
                      src={imgSrc}
                      alt={p.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                    {p.popular && (
                      <Badge className="absolute top-3 left-3 bg-brand-accent text-brand-navy text-[10px] font-bold">
                        Popular
                      </Badge>
                    )}
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold bg-brand-navy/90 text-white">
                      {p.duration}
                    </span>
                  </div>

                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={cn(
                          "font-bold uppercase tracking-wider px-2 py-0.5 rounded border text-[10px]",
                          badgeStyle.bg,
                          badgeStyle.text,
                          badgeStyle.border
                        )}
                      >
                        {p.track}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate font-medium">
                        <VideoCamera size={12} weight="bold" />
                        <span>{p.liveHours}</span>
                      </span>
                    </div>

                    <h3 className="title-4 font-bold text-brand-navy leading-snug line-clamp-2 min-h-[2.6rem]">
                      <Link href={`/courses/${p.slug}`} className="hover:text-brand-primary transition-colors">
                        {p.name}
                      </Link>
                    </h3>

                    <div className="flex flex-wrap gap-1">
                      {p.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="px-2 py-0.5 rounded bg-surface-subtle border border-line text-[10px] font-mono text-brand-navy"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </div>

                <div className="p-5 pt-3 border-t border-line/70 space-y-3 bg-white">
                  <div className="flex items-baseline justify-between gap-2 tabular-nums">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate block">
                        Smart
                      </span>
                      <span className="font-mono text-base font-bold text-brand-navy">
                        {p.smartFee}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-brand-primary block">
                        Advance
                      </span>
                      <span className="font-mono text-base font-bold text-brand-primary">
                        {p.advanceFee}
                      </span>
                    </div>
                  </div>

                  <Link
                    href={`/courses/${p.slug}`}
                    className="btn-navy min-h-[42px] w-full text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>View program</span>
                    <ArrowRight size={13} weight="bold" className="text-brand-accent" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-slate">
          <div className="inline-flex items-center gap-1.5">
            <Clock size={14} weight="bold" className="text-brand-primary" />
            <span>Flexible EMI available on every program. Live classes plus 1 year LMS recordings.</span>
          </div>
          <Link
            href="/courses?type=short"
            className="font-bold text-brand-primary hover:underline inline-flex items-center gap-1 min-h-[36px]"
          >
            <span>Compare all 22 short programs side by side</span>
            <ArrowRight size={13} weight="bold" />
          </Link>
        </div>
      </div>
    </section>
  );
}
