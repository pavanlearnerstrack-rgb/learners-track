"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, VideoCamera } from "@phosphor-icons/react";
import { programs, shortCourseImages, trackBadgeColors } from "@/lib/programs";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/utils";

const featuredSlugs = [
  "full-stack-web-development",
  "data-science",
  "generative-ai",
  "cyber-security-and-ethical-hacking",
  "iot",
  "power-bi",
];

function TiltedGlassCourseCard({ slug }: { slug: string }) {
  const program = programs.find((p) => p.slug === slug) || programs[0];
  const imgSrc = shortCourseImages[program.slug] || "/img/courses/fullstackdev-course.webp";
  const badge = trackBadgeColors[program.track] || trackBadgeColors.Development;
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 6,
      ry: (px - 0.5) * 6,
      sx: Math.round(px * 100),
      sy: Math.round(py * 100),
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, sx: 50, sy: 50 })}
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className="relative glass-card overflow-hidden flex flex-col justify-between group focus-within:-translate-y-1"
    >
      {/* Subtle Light Reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(280px circle at ${tilt.sx}% ${tilt.sy}%, rgba(56, 207, 234, 0.14), transparent 70%)`,
        }}
      />

      <div>
        <div className="relative aspect-[16/9] w-full bg-[#070D24] border-b border-white/[0.08] overflow-hidden">
          <Image
            src={imgSrc}
            alt={program.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
          <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#040816]/85 border border-white/[0.14] text-[10px] font-mono text-white tabular-nums">
            {program.duration}
          </span>
        </div>

        <div className="p-5 space-y-3 relative z-10">
          <div className="flex items-center justify-between gap-2">
            <span
              className={cn(
                "text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border",
                badge.glassBg,
                badge.glassText,
                badge.glassBorder
              )}
            >
              {program.track}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#94A3C4]">
              <VideoCamera size={12} weight="bold" />
              <span>{program.liveHours}</span>
            </span>
          </div>

          <h3 className="title-3 text-white group-hover:text-[#38CFEA] transition-colors">
            <Link href={`/courses/${program.slug}`} className="focus:outline-none">
              {program.name}
            </Link>
          </h3>

          <div className="flex flex-wrap gap-1.5">
            {program.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.1] text-[10px] font-mono text-[#D4DFF7]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="p-5 pt-3 border-t border-white/[0.1] flex items-center justify-between relative z-10 tabular-nums">
        <div className="flex items-baseline gap-3">
          <div>
            <span className="text-[10px] uppercase text-[#94A3C4] block">Smart</span>
            <span className="font-mono text-sm font-semibold text-white">{program.smartFee}</span>
          </div>
          <div>
            <span className="text-[10px] uppercase text-[#38CFEA] block">Advance</span>
            <span className="font-mono text-sm font-semibold text-[#38CFEA]">{program.advanceFee}</span>
          </div>
        </div>

        <Link
          href={`/courses/${program.slug}`}
          className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-[#215AEF] border border-white/[0.14] text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
        >
          <span>View</span>
          <ArrowRight size={12} weight="bold" />
        </Link>
      </div>
    </div>
  );
}

export default function FeaturedProgramsSection() {
  return (
    <section
      aria-label="Featured career programs"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#040816] border-b border-white/[0.08]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-3 max-w-2xl">
            <EyebrowTag>Featured Programs</EyebrowTag>
            <h2 className="heading-2 text-white">
              Direct fees, real tool stacks,{" "}
              <span className="hero-text-gradient">live mentorship</span>
            </h2>
            <p className="body-3 text-[#B6C3E0] prose-justify">
              Six flagship technical cohorts with transparent Smart and Advance fee schedules, interactive toolkits, and capstone builds.
            </p>
          </div>

          <Link
            href="/courses"
            className="btn-glass min-h-[44px] px-5 py-3 text-xs inline-flex items-center gap-2 self-start md:self-auto"
          >
            <span>Browse all 47 programs</span>
            <ArrowRight size={14} weight="bold" className="text-[#38CFEA]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredSlugs.map((slug) => (
            <TiltedGlassCourseCard key={slug} slug={slug} />
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-[#94A3C4]">
          <Clock size={14} weight="bold" className="text-[#38CFEA]" />
          <span>Every short program includes 1 year LMS access and EMI availability.</span>
        </div>
      </div>
    </section>
  );
}
