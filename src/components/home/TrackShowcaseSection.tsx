"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react";
import { programs } from "@/lib/programs";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/utils";

const TrackObjectCanvas = dynamic(() => import("@/components/home/TrackObjectCanvas"), {
  ssr: false,
  loading: () => null,
});

const trackConfigs = [
  {
    track: "Data & AI",
    formLabel: "Particle Torus",
    accent: "#38CFEA",
    caption: "Applied data pipelines, predictive statistics, generative models, and BI reporting.",
  },
  {
    track: "Development",
    formLabel: "Cube Lattice",
    accent: "#2F6BFF",
    caption: "End to end software craftsmanship spanning front end interfaces, APIs, and distributed storage.",
  },
  {
    track: "Engineering",
    formLabel: "Concentric Ring Gear",
    accent: "#5B8DEF",
    caption: "Cloud automation, IoT sensor architecture, robotics firmware, CAD, and VLSI design.",
  },
  {
    track: "Security",
    formLabel: "Faceted Shield",
    accent: "#10B981",
    caption: "Network defense, penetration testing, vulnerability audits, and ethical hacking.",
  },
  {
    track: "Business",
    formLabel: "Hexagonal Hierarchy",
    accent: "#82A6FF",
    caption: "Growth marketing analytics, corporate finance modeling, and human resource platforms.",
  },
  {
    track: "Science",
    formLabel: "Orbital Helix",
    accent: "#4CC9F0",
    caption: "Computational genetics workflows, bioinformatics sequence modeling, and nanoscale simulation.",
  },
] as const;

export default function TrackShowcaseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [inView, setInView] = useState(false);
  const [useWebGL, setUseWebGL] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(navConn?.saveData);

    let hasWebGL = false;
    try {
      const c = document.createElement("canvas");
      hasWebGL = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      hasWebGL = false;
    }

    if (isDesktop && !reduced && !saveData && hasWebGL) {
      setUseWebGL(true);
    }

    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { threshold: 0.08 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);

    if (!isDesktop || reduced || !sectionRef.current) {
      return () => obs.disconnect();
    }

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 80px",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => {
            const next = Math.min(
              trackConfigs.length - 1,
              Math.floor(self.progress * trackConfigs.length)
            );
            setActiveIdx(next);
          },
        });
      }, sectionRef);
    })();

    return () => {
      cancelled = true;
      obs.disconnect();
      ctx?.revert();
    };
  }, []);

  const current = trackConfigs[activeIdx];
  const trackPrograms = programs.filter((p) => p.track === current.track);

  return (
    <section
      ref={sectionRef}
      aria-label="Program showcase by track"
      className="relative py-20 lg:py-24 px-4 sm:px-6 bg-[#070D24] border-b border-white/[0.08] lg:min-h-[165vh]"
    >
      <div aria-hidden="true" className="absolute inset-0 ambient-glow-section pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10 lg:sticky lg:top-24 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <EyebrowTag>Six Discipline Tracks</EyebrowTag>
            <h2 className="heading-2 text-white">
              Inspect every <span className="hero-text-gradient">technical track</span>
            </h2>
          </div>

          {/* Clickable / Scrollable Track Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0">
            {trackConfigs.map((cfg, idx) => (
              <button
                key={cfg.track}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "min-h-[40px] px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition-colors",
                  idx === activeIdx
                    ? "bg-[#215AEF] text-white border-[#2F6BFF]"
                    : "bg-white/[0.05] text-[#B6C3E0] hover:text-white border-white/[0.1]"
                )}
              >
                {cfg.track}
              </button>
            ))}
          </div>
        </div>

        {/* Desktop Two-Column Pinned Stage */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-center glass-panel p-8 min-h-[440px]">
          <div className="lg:col-span-5 relative h-[360px] flex items-center justify-center">
            {useWebGL && inView ? (
              <TrackObjectCanvas activeIndex={activeIdx} inView={inView} />
            ) : (
              <div className="relative w-72 h-72">
                <Image
                  src="/img/posters/tracks-showcase-poster.webp"
                  alt={`${current.track} 3D geometry`}
                  fill
                  className="object-contain"
                />
              </div>
            )}
            <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.16em] font-mono text-[#94A3C4]">
              {current.formLabel}
            </span>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span
                className="text-xs font-mono uppercase tracking-wider font-semibold"
                style={{ color: current.accent }}
              >
                0{activeIdx + 1} / 06 · {current.track}
              </span>
              <h3 className="heading-2 text-white">{current.track} Track</h3>
              <p className="body-3 text-[#B6C3E0] prose-justify">{current.caption}</p>
            </div>

            <div className="space-y-2.5">
              <span className="text-[11px] uppercase tracking-wider text-[#94A3C4] font-semibold block">
                Programs in this track
              </span>
              <div className="flex flex-wrap gap-2.5">
                {trackPrograms.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/courses/${p.slug}`}
                    className="min-h-[42px] px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] hover:border-[#38CFEA]/45 text-xs font-medium text-white inline-flex items-center gap-2 transition-colors"
                  >
                    <span>{p.name}</span>
                    <span className="font-mono text-[#38CFEA] tabular-nums">{p.smartFee}</span>
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href={`/courses?track=${encodeURIComponent(current.track)}`}
              className="text-xs font-semibold text-[#38CFEA] hover:underline inline-flex items-center gap-1.5"
            >
              <span>Filter catalogue by {current.track}</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>
        </div>

        {/* Mobile Swipeable Glass Track Cards (no pinning) */}
        <div className="lg:hidden flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory">
          {trackConfigs.map((cfg) => {
            const list = programs.filter((p) => p.track === cfg.track);
            return (
              <div
                key={cfg.track}
                className="glass-card min-w-[290px] max-w-[320px] shrink-0 snap-start p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-semibold" style={{ color: cfg.accent }}>
                      {cfg.track}
                    </span>
                    <span className="text-[10px] font-mono text-[#94A3C4]">
                      {list.length} programs
                    </span>
                  </div>
                  <p className="text-xs text-[#B6C3E0] leading-relaxed">{cfg.caption}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {list.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/courses/${p.slug}`}
                      className="min-h-[44px] inline-flex items-center px-3.5 py-2 rounded-full bg-white/[0.06] border border-white/[0.12] text-xs font-medium text-white hover:border-[#38CFEA]"
                    >
                      {p.name}
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
