"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  SealCheck,
  Phone,
  WhatsappLogo,
  CalendarCheck,
  Compass,
} from "@phosphor-icons/react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import SlideTextButton from "@/components/kokonutui/slide-text-button";

const HeroGlobe = dynamic(() => import("@/components/hero/HeroGlobe"), {
  ssr: false,
  loading: () => (
    <div className="w-full max-w-[480px] aspect-square mx-auto flex items-center justify-center">
      <div className="w-64 h-64 rounded-full border border-[#2F6BFF]/25 bg-[radial-gradient(circle_at_35%_35%,#101F5C,#040816)]" />
    </div>
  ),
});

export default function Hero() {
  const [advisorOpen, setAdvisorOpen] = useState(false);

  return (
    <section
      aria-label="Learners Track introduction"
      className="relative overflow-hidden bg-[#040816] text-white pt-14 pb-20 sm:pt-20 sm:pb-28 px-4 sm:px-6 border-b border-white/10"
    >
      {/* Subtle Ambient Electric-Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_75%_42%,rgba(47,107,255,0.2),rgba(56,207,234,0.06)_48%,transparent_75%)]"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/12 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9BC0FF]">
            <SealCheck size={14} weight="fill" className="text-[#38CFEA]" />
            <span>UGC Recognised Partner · Manipur International University</span>
          </div>

          <h1 className="display-hero text-white">
            <SplitText
              text="Education That Moves"
              tag="span"
              className="block text-white"
              splitType="words"
              effect="rise"
              trigger="load"
              delay={35}
              duration={0.65}
              textAlign="left"
            />
            <SplitText
              text="Your Career Forward."
              tag="span"
              className="block hero-text-gradient"
              splitType="words"
              effect="rise"
              trigger="load"
              delay={55}
              duration={0.7}
              textAlign="left"
            />
          </h1>

          <BlurText
            text="Explore professional programs, practical learning opportunities and university-linked academic pathways designed to help you develop relevant skills for today's workplace."
            animateBy="words"
            trigger="load"
            delay={22}
            stepDuration={0.28}
            distance={10}
            className="body-1 text-[#B9C6DF] max-w-[560px]"
          />

          {/* Primary & Secondary Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <SlideTextButton
              href="/courses"
              text="Explore Programs"
              hoverText="View All 47 Programs"
              className="min-h-[48px] px-7 py-3 rounded-xl bg-[#2F6BFF] hover:bg-[#4178FF] text-white shadow-[0_10px_30px_-10px_rgba(47,107,255,0.75)]"
            />

            <Dialog open={advisorOpen} onOpenChange={setAdvisorOpen}>
              <DialogTrigger className="min-h-[48px] px-6 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-sm font-semibold text-white inline-flex items-center justify-center gap-2 cursor-pointer transition-colors">
                <span>Speak to Our Team</span>
              </DialogTrigger>
              <DialogContent className="bg-[#070D24] border border-white/15 text-white sm:max-w-md rounded-2xl p-6 shadow-2xl">
                <DialogHeader>
                  <DialogTitle className="text-lg font-semibold text-white">
                    Connect with an Academic Advisor
                  </DialogTitle>
                </DialogHeader>
                <p className="text-xs text-[#B9C6DF] leading-relaxed">
                  Speak with our team in Banjara Hills, Hyderabad or Weehawken, NJ to compare our 22 short programs, 13 Advanced Diplomas, and 12 B.Voc degrees.
                </p>
                <div className="grid grid-cols-1 gap-2.5 pt-2">
                  <a
                    href="tel:+919646362327"
                    className="min-h-[48px] px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 flex items-center justify-between text-sm font-medium text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Phone size={18} weight="bold" className="text-[#38CFEA]" />
                      <span>Call +91 9646362327</span>
                    </span>
                    <ArrowRight size={14} className="text-[#9AA8C4]" />
                  </a>

                  <a
                    href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20would%20like%20counselling%20for%20a%20program."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-4 rounded-xl bg-[#0F3D34] hover:bg-[#145044] border border-[#2DD4BF]/30 flex items-center justify-between text-sm font-semibold text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <WhatsappLogo size={18} weight="fill" className="text-[#34D399]" />
                      <span>Message on WhatsApp</span>
                    </span>
                    <ArrowRight size={14} />
                  </a>

                  <Link
                    href="/book-demo"
                    onClick={() => setAdvisorOpen(false)}
                    className="min-h-[48px] px-4 rounded-xl bg-[#2F6BFF] hover:bg-[#4178FF] flex items-center justify-between text-sm font-semibold text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <CalendarCheck size={18} weight="bold" />
                      <span>Book free 45 min live demo</span>
                    </span>
                    <ArrowRight size={14} />
                  </Link>

                  <Link
                    href="/career-advisor"
                    onClick={() => setAdvisorOpen(false)}
                    className="min-h-[48px] px-4 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/12 flex items-center justify-between text-sm font-medium text-white transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Compass size={18} weight="bold" className="text-[#38CFEA]" />
                      <span>Open Guided Pathway FAQ</span>
                    </span>
                    <ArrowRight size={14} className="text-[#9AA8C4]" />
                  </Link>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Right 3D Digital Globe */}
        <div className="lg:col-span-6">
          <HeroGlobe />
        </div>
      </div>
    </section>
  );
}
