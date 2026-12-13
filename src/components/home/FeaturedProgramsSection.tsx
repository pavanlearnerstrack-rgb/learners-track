"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react";
import { programs } from "@/lib/programs";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import SpotlightCard from "@/components/SpotlightCard";

const featuredSlugs = [
  "full-stack-web-development",
  "data-science",
  "generative-ai",
  "cyber-security-and-ethical-hacking",
];

export default function FeaturedProgramsSection() {
  const featured = featuredSlugs
    .map((s) => programs.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section
      aria-label="Featured programs"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#070D24] border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto space-y-12">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38CFEA] block">
              Featured Programs
            </span>
            <h2 className="heading-1 text-white">
              Flagship industry-aligned cohorts
            </h2>
            <p className="body-2 text-[#9AA8C4]">
              A curated preview of our most requested technical cohorts. Explore the complete 47-program catalogue for full syllabi and fees.
            </p>
          </div>

          <Link
            href="/courses"
            className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#2F6BFF] hover:bg-[#4178FF] text-white font-semibold text-xs inline-flex items-center gap-2 self-start sm:self-auto transition-colors shrink-0 shadow-[0_8px_24px_-8px_rgba(47,107,255,0.65)]"
          >
            <span>Explore All Programs</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((course) => (
            <StaggerItem key={course.slug} className="h-full">
              <SpotlightCard
                theme="dark"
                spotlightColor="#2F6BFF"
                intensity={0.14}
                borderGlow={0.15}
                className="luxury-card overflow-hidden flex flex-col justify-between group h-full"
              >
                <div>
                  <div className="relative aspect-[16/10] w-full bg-[#040816] border-b border-white/10 overflow-hidden">
                    <Image
                      src={course.image}
                      alt={course.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  </div>

                  <div className="p-5 space-y-2.5">
                    <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#38CFEA]">
                      {course.track}
                    </span>
                    <h3 className="title-3 text-white group-hover:text-[#93B8FF] transition-colors leading-snug">
                      <Link href={`/courses/${course.slug}`}>{course.name}</Link>
                    </h3>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <Link
                    href={`/courses/${course.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C6D2E8] group-hover:text-white transition-colors"
                  >
                    <span>View Program</span>
                    <ArrowRight size={13} weight="bold" />
                  </Link>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
