"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, VideoCamera } from "@phosphor-icons/react";
import { programs, trackBadgeColors } from "@/lib/programs";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import SpotlightCard from "@/components/SpotlightCard";
import { cn } from "@/lib/utils";

const featuredSlugs = [
  "full-stack-web-development",
  "data-science",
  "generative-ai",
  "cyber-security-and-ethical-hacking",
  "iot",
  "power-bi",
];

export default function FeaturedProgramsSection() {
  const featured = featuredSlugs
    .map((s) => programs.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      aria-label="Featured technical programs"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F5F7FB] border-b border-[#E5E9F0]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3 max-w-2xl">
              <EyebrowTag>Featured Programs</EyebrowTag>
              <h2 className="heading-1 text-[#101B35]">
                Popular career focused cohorts
              </h2>
              <p className="body-3 text-[#596579]">
                Six flagship technical cohorts with transparent Smart and Advance fee schedules, interactive toolkits, and capstone builds.
              </p>
            </div>

            <Link
              href="/courses"
              className="btn-secondary min-h-[44px] px-4 py-2 text-xs self-start sm:self-auto inline-flex items-center gap-2"
            >
              <span>Browse all 47 programs</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((course) => {
            const badge = trackBadgeColors[course.track] || trackBadgeColors.Development;
            return (
              <StaggerItem key={course.slug} className="h-full">
                <SpotlightCard
                  theme="light"
                  spotlightColor="#2855C5"
                  intensity={0.07}
                  borderGlow={0.08}
                  className="editorial-card overflow-hidden flex flex-col justify-between group h-full rounded-2xl border border-[#E5E9F0] bg-white"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full bg-[#EEF2FA] border-b border-[#E5E9F0] overflow-hidden">
                      <Image
                        src={course.image}
                        alt={course.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 380px"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span
                          className={cn(
                            "px-2.5 py-0.5 rounded-md font-semibold border text-[11px]",
                            badge.bg,
                            badge.text,
                            badge.border
                          )}
                        >
                          {course.track}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#596579] tabular-nums">
                          <Clock size={13} weight="bold" />
                          <span>{course.duration}</span>
                          <span>·</span>
                          <VideoCamera size={13} weight="bold" />
                          <span>{course.liveHours}</span>
                        </span>
                      </div>

                      <h3 className="title-2 text-[#101B35] group-hover:text-[#2855C5] transition-colors leading-snug">
                        <Link href={`/courses/${course.slug}`}>{course.name}</Link>
                      </h3>

                      <div className="flex flex-wrap gap-1.5">
                        {course.tools.slice(0, 3).map((tool) => (
                          <span
                            key={tool}
                            className="text-[11px] px-2.5 py-0.5 rounded-md bg-[#F5F7FB] border border-[#E5E9F0] text-[#101B35] font-medium"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 py-4 bg-[#F5F7FB] border-t border-[#E5E9F0] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-4 tabular-nums">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#596579] block">
                          Smart
                        </span>
                        <span className="text-sm font-semibold text-[#101B35]">
                          {course.smartFee}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#2855C5] block">
                          Advance
                        </span>
                        <span className="text-sm font-semibold text-[#2855C5]">
                          {course.advanceFee}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/courses/${course.slug}`}
                      className="btn-secondary min-h-[38px] px-3.5 py-1.5 text-xs inline-flex items-center gap-1.5"
                    >
                      <span>View program</span>
                      <ArrowRight size={13} weight="bold" />
                    </Link>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
