"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function FinalCTA() {
  return (
    <section
      aria-label="Explore Learners Track programs"
      className="relative overflow-hidden py-24 sm:py-32 px-4 sm:px-6 bg-[#0A1540] border-b border-white/10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(47,107,255,0.22),transparent_72%)]"
      />

      <Reveal className="relative z-10 max-w-[760px] mx-auto text-center space-y-6">
        <h2 className="display-hero text-white">
          Let&apos;s Discuss Your{" "}
          <span className="hero-text-gradient">Learning Goals</span>
        </h2>

        <p className="body-2 text-[#B9C6DF] max-w-xl mx-auto">
          Connect with our admissions team for information about programs, eligibility, fees and upcoming intakes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
          <Link
            href="/courses"
            className="min-h-[48px] px-8 py-3 rounded-xl bg-[#2F6BFF] hover:bg-[#4178FF] text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors shadow-[0_10px_30px_-10px_rgba(47,107,255,0.75)]"
          >
            <span>Explore Programs</span>
            <ArrowRight size={16} weight="bold" />
          </Link>

          <Link
            href="/book-demo"
            className="min-h-[48px] px-6 py-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/18 text-white font-semibold text-sm inline-flex items-center gap-2 transition-colors"
          >
            <span>Book Free Demo</span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
