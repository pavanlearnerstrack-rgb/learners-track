"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Star,
  Buildings,
  SealCheck,
  Phone,
  WhatsappLogo,
  CalendarCheck,
  Compass,
} from "@phosphor-icons/react";
import HeroVisual from "@/components/hero/HeroVisual";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function Hero() {
  const [advisorOpen, setAdvisorOpen] = useState(false);

  return (
    <section
      aria-label="Learners Track introduction"
      className="relative min-h-[88svh] flex items-center bg-[#040816] text-white pt-28 pb-16 sm:pt-36 sm:pb-24 px-4 sm:px-6 overflow-hidden border-b border-white/[0.08]"
    >
      {/* Ambient Midnight Blue Glow */}
      <div aria-hidden="true" className="absolute inset-0 ambient-glow-hero animate-glow-drift pointer-events-none" />

      <div className="max-w-[1200px] mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Plain HTML above the fold (renders instantaneously) */}
        <div className="lg:col-span-7 space-y-7 max-w-[680px]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38CFEA]">
            <SealCheck size={14} weight="fill" className="text-[#38CFEA]" />
            <span>UGC Recognised Partner · MIU</span>
          </div>

          <h1 className="display-hero text-white">
            Learn Today.{" "}
            <span className="hero-text-gradient block">Lead Tomorrow.</span>
          </h1>

          <p className="body-1 text-[#B6C3E0] max-w-[560px]">
            Industry focused education, practical learning and career development for the next generation.
          </p>

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
            <Link
              href="/courses"
              className="btn-electric min-h-[50px] px-7 py-3.5 text-sm inline-flex items-center justify-center gap-2"
            >
              <span>Explore Programs</span>
              <ArrowRight size={16} weight="bold" />
            </Link>

            <Dialog open={advisorOpen} onOpenChange={setAdvisorOpen}>
              <DialogTrigger
                className="btn-glass min-h-[50px] px-6 py-3.5 text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Talk to an Advisor</span>
              </DialogTrigger>
              <DialogContent className="bg-[#070D24]/95 backdrop-blur-2xl border border-white/[0.14] text-white sm:max-w-md rounded-3xl p-6">
                <DialogHeader>
                  <DialogTitle className="text-lg font-semibold text-white">
                    Connect with an Academic Advisor
                  </DialogTitle>
                </DialogHeader>
                <p className="text-xs text-[#B6C3E0] leading-relaxed">
                  Speak with our team in Banjara Hills, Hyderabad or Weehawken, NJ to pick between our 22 short programs, 13 Advanced Diplomas, and 12 B.Voc degrees.
                </p>
                <div className="grid grid-cols-1 gap-2.5 pt-2">
                  <a
                    href="tel:+919646362327"
                    className="min-h-[48px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.12] flex items-center justify-between text-sm font-medium text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Phone size={18} weight="bold" className="text-[#38CFEA]" />
                      <span>Call +91 9646362327</span>
                    </span>
                    <ArrowRight size={14} className="text-[#94A3C4]" />
                  </a>

                  <a
                    href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20would%20like%20counselling%20for%20a%20program."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-4 rounded-xl bg-[#10B981]/15 hover:bg-[#10B981]/25 border border-[#10B981]/35 flex items-center justify-between text-sm font-medium text-[#6EE7B7] transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <WhatsappLogo size={18} weight="fill" />
                      <span>Message on WhatsApp</span>
                    </span>
                    <ArrowRight size={14} />
                  </a>

                  <Link
                    href="/book-demo"
                    onClick={() => setAdvisorOpen(false)}
                    className="btn-electric min-h-[48px] px-4 flex items-center justify-between text-sm"
                  >
                    <span className="inline-flex items-center gap-3">
                      <CalendarCheck size={18} weight="bold" />
                      <span>Book a free demo (45 mins IST)</span>
                    </span>
                    <ArrowRight size={14} weight="bold" />
                  </Link>

                  <Link
                    href="/career-advisor"
                    onClick={() => setAdvisorOpen(false)}
                    className="min-h-[48px] px-4 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.12] flex items-center justify-between text-sm font-medium text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Compass size={18} weight="bold" className="text-[#38CFEA]" />
                      <span>Ask Track Advisor FAQ</span>
                    </span>
                    <ArrowRight size={14} className="text-[#94A3C4]" />
                  </Link>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Quiet Trust Row */}
          <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[#94A3C4] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Star size={14} weight="fill" className="text-[#FFDD00]" />
              <span>4.9/5 from 1,000+ students</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Buildings size={14} weight="bold" className="text-[#38CFEA]" />
              <span>200+ hiring partners</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <SealCheck size={14} weight="bold" className="text-[#38CFEA]" />
              <span>UGC recognised</span>
            </span>
          </div>
        </div>

        {/* Right Column (Desktop) / Below Text (Mobile): 3D Digital Globe + Poster Fallback */}
        <div className="lg:col-span-5">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
