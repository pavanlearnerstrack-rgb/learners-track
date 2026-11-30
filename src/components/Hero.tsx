import React from "react";
import Link from "next/link";
import { ArrowRightIcon, StarIcon, CheckCircleIcon } from "./Icons";
import HeroBrandCard from "./home/HeroBrandCard";

export default function Hero() {
  return (
    <section
      aria-label="Learners Track introduction"
      className="bg-brand-navy text-white pt-10 sm:pt-20 pb-14 sm:pb-20 px-4 sm:px-6 relative overflow-hidden"
    >
      {/* Subtle ambient brand color background glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-1/4 w-72 sm:w-96 h-72 sm:h-96 bg-[#283B8E]/30 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-10 w-60 sm:w-80 h-60 sm:h-80 bg-[#FFDD00]/15 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Column: Heading, Value Proposition, Action CTAs */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
          {/* Announcement Badge in Logo Royal Blue & Sun Gold */}
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-[#283B8E]/40 border border-[#FFDD00]/50 backdrop-blur-md max-w-full">
            <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#FFDD00] animate-pulse shrink-0" />
            <span className="text-[11px] sm:text-xs uppercase tracking-wider text-[#FFDD00] font-extrabold truncate">
              B.Voc degrees with Manipur International University
            </span>
          </div>

          {/* Heading with Brand Gradient */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black hero-text-gradient max-w-2xl leading-tight text-balance">
            Future ready career training institute
          </h1>

          {/* Value Proposition with high-contrast visible text */}
          <p className="text-sm sm:text-base text-[#E6EAF5] max-w-xl leading-relaxed text-pretty font-normal">
            Live mentor led classes, 1 year LMS access, and dedicated placement support from day one. UGC recognised B.Voc vocational degrees and 22 industry certified programs.
          </p>

          {/* Primary Action Button & Secondary Path */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <Link
              href="/book-demo"
              className="btn-sun px-6 py-3.5 rounded-xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 shadow-md hover:shadow-lg text-center"
            >
              <span>Book a free demo class</span>
              <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
            </Link>

            <Link
              href="/courses"
              className="text-xs sm:text-sm font-bold text-white hover:text-[#FFDD00] underline underline-offset-4 decoration-[#FFDD00] hover:decoration-white transition-colors flex items-center justify-center sm:justify-start gap-1.5 py-2.5 px-2 text-center"
            >
              <span>Explore 22 programs</span>
              <ArrowRightIcon className="w-3.5 h-3.5 text-[#FFDD00]" />
            </Link>
          </div>

          {/* Key Verified Statistics Row */}
          <div className="pt-5 border-t border-white/20 grid grid-cols-3 gap-2 sm:gap-4 max-w-xl">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-1 text-[#FFDD00] mb-0.5">
                <StarIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#FFDD00]" />
                <span className="text-base sm:text-2xl font-black font-mono text-white">4.9 / 5</span>
              </div>
              <span className="text-[10px] sm:text-xs text-[#CAD2E8] font-semibold block leading-tight">
                1,000+ students
              </span>
            </div>

            <div className="border-x border-white/20 px-1 sm:px-4 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-1 text-[#FFDD00] mb-0.5">
                <CheckCircleIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFDD00]" />
                <span className="text-base sm:text-2xl font-black font-mono text-white">200+</span>
              </div>
              <span className="text-[10px] sm:text-xs text-[#CAD2E8] font-semibold block leading-tight">
                hiring partners
              </span>
            </div>

            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-1 text-[#FFDD00] mb-0.5">
                <CheckCircleIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFDD00]" />
                <span className="text-base sm:text-2xl font-black font-mono text-white">85%</span>
              </div>
              <span className="text-[10px] sm:text-xs text-[#CAD2E8] font-semibold block leading-tight">
                success rate
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Normal Official Logo Presentation (No 3D coin) */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0">
          <HeroBrandCard />
        </div>
      </div>
    </section>
  );
}
