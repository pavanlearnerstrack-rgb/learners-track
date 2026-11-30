"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, GraduationCapIcon, CheckCircleIcon } from "@/components/Icons";

export default function BVocTeaser() {
  return (
    <section aria-label="Manipur International University B.Voc degree collaboration" className="py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto bg-surface-light">
      <div className="rounded-3xl bg-brand-navy text-white p-5 sm:p-10 md:p-14 shadow-2xl overflow-hidden relative border border-brand-primary/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20">
              <GraduationCapIcon className="w-4 h-4 text-brand-accent" />
              <span className="caption-4 sm:caption-3 uppercase tracking-wider text-brand-accent font-bold">
                UGC Recognised University Partnership
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl text-white font-bold leading-tight">
              B.Voc degrees with Manipur International University
            </h2>

            <p className="text-xs sm:text-base text-[#E6EAF5] max-w-xl leading-relaxed">
              Three year undergraduate degrees (6 semesters) combining 60% skills training with 40% general education, aligned with NSQF levels L4 through L7 and multiple exit credentials.
            </p>

            {/* 60% / 40% Skills vs General Education Visual Split */}
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white/10 border border-white/20 max-w-xl">
              <div className="flex items-center justify-between text-[11px] sm:text-xs font-bold mb-2">
                <span className="text-[#FFDD00]">60% Practical skills</span>
                <span className="text-white">40% General education</span>
              </div>
              <div className="h-2.5 sm:h-3 w-full bg-white/20 rounded-full overflow-hidden flex">
                <div className="h-full bg-[#FFDD00] w-[60%]" />
                <div className="h-full bg-[#283B8E] w-[40%]" />
              </div>
            </div>

            {/* Isometric Staircase Exit Ladder */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1 max-w-xl">
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-white/20 flex flex-col justify-between text-center sm:text-left">
                <span className="font-mono text-[10px] sm:text-xs uppercase text-[#FFDD00] font-bold">Year 1</span>
                <p className="text-xs sm:text-sm font-bold text-white mt-0.5 sm:mt-1">Diploma</p>
                <span className="text-[10px] sm:text-[11px] text-neutral-300 font-medium mt-0.5 sm:mt-1">NSQF L5</span>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-white/20 flex flex-col justify-between text-center sm:text-left">
                <span className="font-mono text-[10px] sm:text-xs uppercase text-[#FFDD00] font-bold">Year 2</span>
                <p className="text-xs sm:text-sm font-bold text-white mt-0.5 sm:mt-1">Adv. Dip.</p>
                <span className="text-[10px] sm:text-[11px] text-neutral-300 font-medium mt-0.5 sm:mt-1">NSQF L6</span>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-[#283B8E]/60 border border-[#FFDD00]/40 flex flex-col justify-between shadow-lg text-center sm:text-left">
                <span className="font-mono text-[10px] sm:text-xs uppercase text-[#FFDD00] font-bold">Year 3</span>
                <p className="text-xs sm:text-sm font-bold text-white mt-0.5 sm:mt-1">B.Voc</p>
                <span className="text-[10px] sm:text-[11px] text-[#FFDD00] font-bold mt-0.5 sm:mt-1">NSQF L7</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/miu"
                className="btn-sun inline-flex items-center justify-center gap-2 font-bold px-6 py-3.5 rounded-xl shadow-lg w-full sm:w-auto text-center"
              >
                <span>Explore all 12 specialisations</span>
                <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
              </Link>
            </div>
          </div>

          {/* Right Campus Photo */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-white/20 aspect-[4/3] w-full shadow-2xl">
              <Image
                src="/img/miu/campus.webp"
                alt="Manipur International University campus"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-transparent to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-brand-navy/80 backdrop-blur-md border border-white/15">
                <p className="text-xs font-bold text-white">Manipur International University</p>
                <p className="text-[10px] text-neutral-300">Established under Manipur Act No. 8 of 2018 & UGC Act 1956</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
