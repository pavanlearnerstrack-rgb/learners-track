"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, GraduationCapIcon, CheckCircleIcon } from "@/components/Icons";

export default function BVocTeaser() {
  return (
    <section aria-label="Manipur International University B.Voc degree collaboration" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto bg-surface-light">
      <div className="rounded-3xl bg-brand-navy text-white p-8 sm:p-14 shadow-2xl overflow-hidden relative border border-brand-primary/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20">
              <GraduationCapIcon className="w-4 h-4 text-brand-accent" />
              <span className="caption-3 uppercase tracking-wider text-brand-accent font-bold">
                UGC Recognised University Partnership
              </span>
            </div>

            <h2 className="heading-2 text-white">
              B.Voc degrees with Manipur International University
            </h2>

            <p className="body-2 text-neutral-300 max-w-xl leading-relaxed">
              Three year undergraduate degrees (6 semesters) combining 60% skills training with 40% general education, aligned with NSQF levels L4 through L7 and multiple exit credentials.
            </p>

            {/* 60% / 40% Skills vs General Education Visual Split */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 max-w-xl">
              <div className="flex items-center justify-between text-xs font-semibold mb-2">
                <span className="text-brand-accent">60% Practical skills & coding lab</span>
                <span className="text-neutral-300">40% General education</span>
              </div>
              <div className="h-2.5 w-full bg-white/20 rounded-full overflow-hidden flex">
                <div className="h-full bg-brand-accent w-[60%]" />
                <div className="h-full bg-brand-primary w-[40%]" />
              </div>
            </div>

            {/* Isometric 3D Staircase Exit Ladder */}
            <div className="grid grid-cols-3 gap-3 pt-2 max-w-xl">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col justify-between">
                <span className="font-mono text-xs uppercase text-brand-accent font-bold">Year 1</span>
                <p className="text-sm font-bold text-white mt-1">Diploma</p>
                <span className="text-[10px] text-neutral-400 mt-1">NSQF Level 5</span>
              </div>
              <div className="p-4 rounded-xl bg-white/10 border border-white/15 flex flex-col justify-between">
                <span className="font-mono text-xs uppercase text-brand-accent font-bold">Year 2</span>
                <p className="text-sm font-bold text-white mt-1">Adv. Diploma</p>
                <span className="text-[10px] text-neutral-400 mt-1">NSQF Level 6</span>
              </div>
              <div className="p-4 rounded-xl bg-white/15 border border-brand-accent/30 flex flex-col justify-between shadow-lg">
                <span className="font-mono text-xs uppercase text-brand-accent font-bold">Year 3</span>
                <p className="text-sm font-bold text-white mt-1">B.Voc Degree</p>
                <span className="text-[10px] text-brand-accent font-semibold mt-1">NSQF Level 7</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/miu"
                className="btn-sun inline-flex items-center gap-2 font-bold px-6 py-3.5 rounded-xl shadow-lg"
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
