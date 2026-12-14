"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star, Briefcase, TrendUp } from "@phosphor-icons/react";

export default function Hero() {
  const openAdvisor = () => {
    window.dispatchEvent(new CustomEvent("lt:open-advisor"));
  };

  return (
    <section
      aria-label="Learners Track introduction"
      className="bg-[#101B35] text-white border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Copy & Trust Facts */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/8 border border-white/15 text-xs font-medium text-[#DCE6F8]">
            UGC Recognised Partner · Manipur International University
          </div>

          <div className="space-y-4">
            <h1 className="display-hero text-white">
              Learn Today. Lead Tomorrow.
            </h1>
            <p className="body-2 text-[#C8D4EC] max-w-xl">
              Industry focused education, practical learning and career development for the next generation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/courses"
              className="btn-primary min-h-[48px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
            >
              <span>Explore Programs</span>
              <ArrowRight size={15} weight="bold" />
            </Link>
            <button
              type="button"
              onClick={openAdvisor}
              className="btn-outline-light min-h-[48px] px-6 py-3 text-sm inline-flex items-center justify-center"
            >
              Talk to Advisor
            </button>
          </div>

          {/* One compact row of existing trust facts */}
          <div className="pt-4 border-t border-white/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#C8D4EC] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Star size={14} weight="fill" className="text-[#FFDD00]" />
              <strong className="text-white font-semibold">4.9/5</strong> from 1,000+ students
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase size={14} weight="fill" className="text-[#93B8FF]" />
              <strong className="text-white font-semibold">200+</strong> hiring partners
            </span>
            <span className="inline-flex items-center gap-1.5">
              <TrendUp size={14} weight="bold" className="text-[#93B8FF]" />
              <strong className="text-white font-semibold">85%</strong> career transition
            </span>
          </div>
        </div>

        {/* Right: Plain framed real classroom photo */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/15 bg-[#0A1540]">
            <Image
              src="/img/site/hero-classroom.webp"
              alt="Learners Track classroom mentorship session"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
