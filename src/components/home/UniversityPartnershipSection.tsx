"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap, Compass, ShieldCheck } from "@phosphor-icons/react";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export default function UniversityPartnershipSection() {
  const ladderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !ladderRef.current || !progressBarRef.current) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    (async () => {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled || !ladderRef.current || !progressBarRef.current) return;
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ladderRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }, ladderRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      aria-label="Manipur International University Partnership"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#040816] border-b border-white/[0.08] overflow-hidden"
    >
      {/* Campus Backdrop under Subtle Dark Glass Scrim */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <Image
          src="/img/miu/campus.webp"
          alt="Manipur International University campus"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#040816] via-[#040816]/85 to-[#040816]" />
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10 space-y-14">
        {/* Header with MIU Seal */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <EyebrowTag>
              <ShieldCheck size={14} weight="bold" />
              <span>UGC Recognised University Partnership</span>
            </EyebrowTag>
            <h2 className="heading-1 text-white">
              Manipur International{" "}
              <span className="hero-text-gradient">University</span>
            </h2>
            <p className="body-2 text-[#B6C3E0] prose-justify">
              Established by Manipur Act No. 8 of 2018 and recognised under Section 2(f) of the UGC Act, 1956. Explore our two separate MIU pathways below.
            </p>
          </div>

          <div className="glass-panel p-4 flex items-center gap-3.5 shrink-0">
            <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
              <Image
                src="/brand/miu-seal.png"
                alt="MIU official seal"
                width={40}
                height={40}
                className="w-9 h-9 object-contain"
              />
            </div>
            <div className="text-xs">
              <strong className="text-white font-semibold block">Official Academic Partner</strong>
              <Link href="/miu" className="text-[#38CFEA] hover:underline font-medium">
                Visit University Hub →
              </Link>
            </div>
          </div>
        </div>

        {/* Two Separate Glass Product Panels (No combined blur) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-7 flex flex-col justify-between gap-6 border-[#2F6BFF]/35">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2F6BFF]/20 border border-[#2F6BFF]/40 text-[#9DC0FF] font-semibold">
                  <Compass size={14} weight="bold" />
                  <span>13 Advanced Diplomas</span>
                </span>
                <span className="font-mono text-[#B6C3E0] tabular-nums">6 to 12 months</span>
              </div>
              <h3 className="heading-3 text-white">MIU Advanced Diplomas</h3>
              <p className="body-4 text-[#B6C3E0] prose-justify">
                Career intensive 6 to 12 month diplomas with single programme tuition ranging from ₹47,000 to ₹80,000. Built for graduates targeting rapid applied specialisation.
              </p>
            </div>
            <Link
              href="/advanced-diploma"
              className="btn-electric min-h-[46px] px-5 text-xs inline-flex items-center justify-center gap-2"
            >
              <span>Browse 13 Advanced Diplomas</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>

          <div className="glass-panel p-7 flex flex-col justify-between gap-6 border-[#38CFEA]/35">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#38CFEA]/15 border border-[#38CFEA]/40 text-[#38CFEA] font-semibold">
                  <GraduationCap size={14} weight="bold" />
                  <span>12 B.Voc Degrees</span>
                </span>
                <span className="font-mono text-[#B6C3E0] tabular-nums">3 years · 6 semesters</span>
              </div>
              <h3 className="heading-3 text-white">UGC Recognised B.Voc Degrees</h3>
              <p className="body-4 text-[#B6C3E0] prose-justify">
                Full undergraduate vocational degrees combining 60% practical workplace labs with 40% general education, aligned with NSQF Levels 4 to 7.
              </p>
            </div>
            <Link
              href="/bvoc"
              className="min-h-[46px] px-5 rounded-xl bg-[#38CFEA]/15 hover:bg-[#38CFEA]/25 border border-[#38CFEA]/45 text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Browse 12 B.Voc Degrees</span>
              <ArrowRight size={14} weight="bold" className="text-[#38CFEA]" />
            </Link>
          </div>
        </div>

        {/* Horizontal Entry & Exit Timeline that draws on scroll */}
        <div ref={ladderRef} className="glass-panel p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] uppercase tracking-wider font-semibold text-[#38CFEA]">
                B.Voc Multiple Entry &amp; Exit Ladder
              </span>
              <h3 className="title-2 text-white mt-0.5">Flexible academic checkpoints</h3>
            </div>
            <span className="text-xs font-mono text-[#94A3C4]">60% Skills / 40% Education</span>
          </div>

          <div className="relative h-1 w-full rounded-full bg-white/[0.1] overflow-hidden hidden md:block">
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[#2F6BFF] to-[#38CFEA]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-1">
              <span className="font-mono text-[11px] text-[#38CFEA] font-semibold">YEAR 1 · NSQF L4 &amp; L5</span>
              <p className="title-4 text-white">Diploma Exit</p>
              <p className="text-xs text-[#94A3C4]">Foundational laboratory practice and domain coursework.</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/[0.08] space-y-1">
              <span className="font-mono text-[11px] text-[#9DC0FF] font-semibold">YEAR 2 · NSQF L6</span>
              <p className="title-4 text-white">Advanced Diploma Exit</p>
              <p className="text-xs text-[#94A3C4]">Intermediate system training and applied capstones.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#38CFEA]/10 border border-[#38CFEA]/35 space-y-1">
              <span className="font-mono text-[11px] text-[#38CFEA] font-semibold">YEAR 3 · NSQF L7</span>
              <p className="title-4 text-white">Full B.Voc Degree</p>
              <p className="text-xs text-[#D4DFF7]">Undergraduate Bachelor of Vocation awarded by MIU.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
