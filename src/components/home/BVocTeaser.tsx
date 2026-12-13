import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap } from "@phosphor-icons/react/dist/ssr";

export default function BVocTeaser() {
  return (
    <section
      aria-label="Manipur International University B.Voc degree collaboration"
      className="py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto bg-white"
    >
      <div className="rounded-3xl bg-brand-navy text-white p-6 sm:p-10 md:p-14 shadow-xl border border-brand-primary/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20">
              <Image
                src="/brand/miu-seal.png"
                alt="MIU seal"
                width={20}
                height={20}
                className="w-5 h-5 rounded-full bg-white object-contain p-0.5"
              />
              <span className="text-[11px] sm:text-xs uppercase tracking-wider text-brand-accent font-bold">
                UGC Recognised University Partnership
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl text-white font-bold leading-tight">
              B.Voc degrees &amp; diplomas with Manipur International University
            </h2>

            <p className="body-3 text-[#E6EAF5] max-w-xl leading-relaxed prose-justify">
              Kickstart your career with a three year Bachelor of Vocation degree (6 semesters) or a 6 to 12 month Advanced Diploma offered with Manipur International University. Backed by 100+ expert faculty, 50+ academic programs, and 10+ research centres.
            </p>

            {/* 60% / 40% Skills vs General Education Flat Bar */}
            <div className="p-4 rounded-2xl bg-white/10 border border-white/20 max-w-xl">
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="text-brand-accent">60% Practical skills training</span>
                <span className="text-white">40% General education</span>
              </div>
              <div className="h-3 w-full bg-white/20 rounded-full overflow-hidden flex">
                <div className="h-full bg-brand-accent w-[60%]" />
                <div className="h-full bg-brand-primary w-[40%]" />
              </div>
            </div>

            {/* Exit Ladder */}
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3 max-w-xl">
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-white/20">
                <span className="font-mono text-[10px] sm:text-xs uppercase text-brand-accent font-bold">Year 1</span>
                <p className="text-xs sm:text-sm font-bold text-white mt-0.5">Diploma</p>
                <span className="text-[10px] sm:text-[11px] text-[#CAD2E8] block mt-0.5">NSQF L4 &amp; L5</span>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-white/10 border border-white/20">
                <span className="font-mono text-[10px] sm:text-xs uppercase text-brand-accent font-bold">Year 2</span>
                <p className="text-xs sm:text-sm font-bold text-white mt-0.5">Adv. Diploma</p>
                <span className="text-[10px] sm:text-[11px] text-[#CAD2E8] block mt-0.5">NSQF L6</span>
              </div>
              <div className="p-3 sm:p-4 rounded-xl bg-brand-primary/60 border border-brand-accent/50">
                <span className="font-mono text-[10px] sm:text-xs uppercase text-brand-accent font-bold">Year 3</span>
                <p className="text-xs sm:text-sm font-bold text-white mt-0.5">B.Voc Degree</p>
                <span className="text-[10px] sm:text-[11px] text-brand-accent font-bold block mt-0.5">NSQF L7</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href="/miu"
                className="btn-sun inline-flex items-center justify-center gap-2 font-bold px-6 py-3.5 rounded-xl min-h-[44px]"
              >
                <span>Explore 12 B.Voc degrees</span>
                <ArrowRight size={15} weight="bold" className="text-brand-navy" />
              </Link>
              <Link
                href="/advanced-diploma"
                className="min-h-[44px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2"
              >
                <GraduationCap size={16} weight="bold" className="text-brand-accent" />
                <span>Explore 13 Advanced Diplomas</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-white/20 bg-surface-dark-card">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src="/img/miu/campus.webp"
                  alt="Manipur International University campus academic block"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div className="p-4 border-t border-white/15">
                <p className="text-xs font-bold text-white">Manipur International University (MIU)</p>
                <p className="text-[11px] text-[#CAD2E8] mt-0.5">
                  Established under Manipur Act No. 8 of 2018 &amp; UGC Act 1956 · 100+ Faculty · 50+ Programs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
