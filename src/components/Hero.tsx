"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import AnimatedContent from "@/components/AnimatedContent";
import SlideTextButton from "@/components/kokonutui/slide-text-button";

export default function Hero() {
  const [advisorOpen, setAdvisorOpen] = useState(false);

  return (
    <section
      aria-label="Learners Track introduction"
      className="bg-white text-[#101B35] pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 border-b border-[#E6EAF1]"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#EEF2FA] border border-[#DCE4F5] text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2855C5]">
            <SealCheck size={14} weight="fill" />
            <span>UGC Recognised Partner · MIU</span>
          </div>

          <h1 className="display-hero text-[#101B35]">
            <SplitText
              text="Learn Today."
              tag="span"
              className="block"
              splitType="words"
              effect="rise"
              trigger="load"
              delay={40}
              duration={0.65}
              textAlign="left"
            />
            <SplitText
              text="Lead Tomorrow."
              tag="span"
              className="block text-[#2855C5]"
              splitType="words"
              effect="rise"
              trigger="load"
              delay={55}
              duration={0.7}
              textAlign="left"
            />
          </h1>

          <BlurText
            text="Industry focused education, practical learning and career development for the next generation."
            animateBy="words"
            trigger="load"
            delay={25}
            stepDuration={0.28}
            distance={10}
            className="body-1 text-[#596579] max-w-[540px]"
          />

          {/* Primary & Secondary Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <SlideTextButton
              href="/courses"
              text="Explore Programs"
              hoverText="Browse 47 Programs"
              className="min-h-[48px] px-6 py-3 rounded-xl shadow-sm"
            />

            <Dialog open={advisorOpen} onOpenChange={setAdvisorOpen}>
              <DialogTrigger className="btn-secondary min-h-[48px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2 cursor-pointer">
                <span>Talk to an Advisor</span>
              </DialogTrigger>
              <DialogContent className="bg-white border border-[#E6EAF1] text-[#101B35] sm:max-w-md rounded-2xl p-6 shadow-xl">
                <DialogHeader>
                  <DialogTitle className="text-lg font-semibold text-[#101B35]">
                    Connect with an Academic Advisor
                  </DialogTitle>
                </DialogHeader>
                <p className="text-xs text-[#596579] leading-relaxed">
                  Speak with our team in Banjara Hills, Hyderabad or Weehawken, NJ to compare our 22 short programs, 13 Advanced Diplomas, and 12 B.Voc degrees.
                </p>
                <div className="grid grid-cols-1 gap-2.5 pt-2">
                  <a
                    href="tel:+919646362327"
                    className="min-h-[48px] px-4 rounded-xl bg-[#F6F8FC] hover:bg-[#EEF2FA] border border-[#E6EAF1] flex items-center justify-between text-sm font-medium text-[#101B35] transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Phone size={18} weight="bold" className="text-[#2855C5]" />
                      <span>Call +91 9646362327</span>
                    </span>
                    <ArrowRight size={14} className="text-[#596579]" />
                  </a>

                  <a
                    href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20would%20like%20counselling%20for%20a%20program."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] px-4 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] flex items-center justify-between text-sm font-semibold text-[#0F6E4E] transition-colors"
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
                    className="min-h-[48px] px-4 rounded-xl bg-[#2855C5] hover:bg-[#1E44A8] flex items-center justify-between text-sm font-semibold text-white transition-colors"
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
                    className="min-h-[48px] px-4 rounded-xl bg-[#F6F8FC] hover:bg-[#EEF2FA] border border-[#E6EAF1] flex items-center justify-between text-sm font-medium text-[#101B35] transition-colors"
                  >
                    <span className="inline-flex items-center gap-3">
                      <Compass size={18} weight="bold" className="text-[#2855C5]" />
                      <span>Open Guided Pathway FAQ</span>
                    </span>
                    <ArrowRight size={14} className="text-[#596579]" />
                  </Link>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Published Trust Indicators */}
          <div className="pt-5 border-t border-[#E6EAF1] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[#596579]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#101B35]">
              <Star size={14} weight="fill" className="text-[#2855C5]" />
              <span>4.9/5 from 1,000+ students</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#101B35]">
              <Buildings size={14} weight="bold" className="text-[#2855C5]" />
              <span>200+ hiring partners</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#101B35]">
              <SealCheck size={14} weight="bold" className="text-[#2855C5]" />
              <span>UGC recognised</span>
            </span>
          </div>
        </div>

        {/* Right Editorial Photography */}
        <AnimatedContent
          trigger="mount"
          distance={24}
          duration={0.7}
          delay={0.1}
          className="lg:col-span-6"
        >
          <div className="rounded-2xl overflow-hidden border border-[#E5E9F0] bg-[#F5F7FB] shadow-[0_14px_40px_-14px_rgba(16,27,53,0.14)]">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src="/img/site/hero-classroom.webp"
                alt="Learners Track live mentor led classroom session in Hyderabad"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 580px"
                className="object-cover"
              />
            </div>
            <div className="px-5 py-3.5 bg-white border-t border-[#E5E9F0] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#101B35]">
                Live mentor led cohorts · 1 year LMS access
              </span>
              <span className="text-[#596579]">Hyderabad &amp; Online</span>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
