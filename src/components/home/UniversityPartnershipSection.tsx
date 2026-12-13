"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function UniversityPartnershipSection() {
  return (
    <section
      aria-label="Manipur International University Partnership"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#040816] text-white border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Institutional Narrative */}
          <div className="lg:col-span-6 space-y-6">
            {/* Official Dual Institutional Lockup: Learners Track -> MIU */}
            <div className="inline-flex flex-wrap items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/[0.05] border border-white/12 max-w-full">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
                  <Image
                    src="/brand/logo.png"
                    alt="Learners Track official logo"
                    width={28}
                    height={28}
                    className="w-6 h-6 object-contain"
                  />
                </span>
                <span className="text-xs font-semibold text-white whitespace-nowrap">
                  Learners Track
                </span>
              </div>

              <span aria-hidden="true" className="h-5 w-px bg-white/20" />

              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
                  <Image
                    src="/brand/miu-seal.png"
                    alt="Manipur International University official logo"
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain"
                  />
                </span>
                <span className="text-xs font-semibold text-[#DCE6F8] sm:whitespace-nowrap">
                  Manipur International University
                </span>
              </div>
            </div>

            <h2 className="heading-1 text-white">
              Academic Partnerships
            </h2>

            <p className="body-2 text-[#B9C6DF]">
              We work with academic institutions and organisations to support structured learning opportunities and professional development. In collaboration with Manipur International University (established under Manipur Act No. 8 of 2018 and recognised under Section 2(f) of the UGC Act, 1956), students gain practical workplace training alongside university-linked credentials.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/miu"
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-[#2F6BFF] hover:bg-[#4178FF] text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
              >
                <span>Explore MIU Partnership</span>
                <ArrowRight size={14} weight="bold" />
              </Link>
              <Link
                href="/bvoc"
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
              >
                <span>B.Voc Degrees</span>
              </Link>
              <Link
                href="/advanced-diploma"
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-semibold text-xs inline-flex items-center gap-2 transition-colors"
              >
                <span>Advanced Diplomas</span>
              </Link>
            </div>
          </div>

          {/* Right Campus Photography */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-[#070D24] shadow-[0_20px_50px_-20px_rgba(4,8,22,0.85)]">
              <Image
                src="/img/miu/campus.webp"
                alt="Manipur International University academic campus"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
