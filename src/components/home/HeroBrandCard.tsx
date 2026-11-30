import React from "react";
import Image from "next/image";
import Link from "next/link";
import { StarIcon, CheckCircleIcon, GraduationCapIcon } from "../Icons";

export default function HeroBrandCard() {
  return (
    <div className="w-full max-w-[420px] mx-auto">
      {/* Premium Brand Showcase Card */}
      <div className="relative rounded-3xl bg-gradient-to-b from-[#101F58] to-[#0A1540] border border-[#283B8E]/60 p-6 sm:p-8 shadow-2xl overflow-hidden">
        {/* Subtle decorative glow */}
        <div
          aria-hidden="true"
          className="absolute -top-20 -right-20 w-48 h-48 bg-[#FFDD00]/15 rounded-full blur-3xl pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-20 -left-20 w-48 h-48 bg-[#283B8E]/40 rounded-full blur-3xl pointer-events-none"
        />

        {/* Top Header Badge */}
        <div className="flex items-center justify-between pb-6 border-b border-white/10 relative z-10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#FFDD00] animate-pulse" />
            <span className="caption-4 uppercase tracking-wider text-[#FFDD00] font-bold">
              Official Academic Partner
            </span>
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/15">
            <StarIcon className="w-3.5 h-3.5 fill-[#FFDD00]" />
            <span className="text-xs font-bold text-white">4.9 / 5</span>
          </div>
        </div>

        {/* Central Authentic Logo Display (Normal, crisp logo - NOT a coin) */}
        <div className="py-8 flex flex-col items-center justify-center text-center relative z-10">
          <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-2xl bg-white p-4 shadow-xl flex items-center justify-center border-2 border-[#FFDD00]/30 hover:scale-105 transition-transform duration-200">
            <Image
              src="/brand/logo.png"
              alt="Learners Track official logo"
              width={160}
              height={160}
              priority
              className="w-full h-full object-contain"
            />
          </div>

          <h2 className="title-3 font-bold text-white mt-4 mb-1">
            Learners Track
          </h2>
          <p className="caption-3 text-[#CAD2E8]">
            LT Supercom India Pvt Ltd · Career Training
          </p>
        </div>

        {/* Co-Branded University Partnership Lockup */}
        <div className="pt-6 border-t border-white/10 relative z-10">
          <Link
            href="/miu"
            className="p-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                <Image
                  src="/brand/miu-seal.png"
                  alt="Manipur International University seal"
                  width={36}
                  height={36}
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div className="text-left">
                <span className="caption-5 font-bold uppercase tracking-wider text-[#FFDD00] block">
                  UGC Recognised University
                </span>
                <span className="text-xs font-bold text-white group-hover:text-[#FFDD00] transition-colors leading-tight block">
                  B.Voc Degrees with MIU
                </span>
              </div>
            </div>

            <GraduationCapIcon className="w-5 h-5 text-[#FFDD00] shrink-0" />
          </Link>

          {/* Quick Credential Highlights */}
          <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-[#CAD2E8]">
            <div className="flex items-center gap-1.5 p-2 rounded-xl bg-white/5 border border-white/5">
              <CheckCircleIcon className="w-3.5 h-3.5 text-[#0F7B57] shrink-0" />
              <span className="text-[11px] font-medium">100% Placement</span>
            </div>
            <div className="flex items-center gap-1.5 p-2 rounded-xl bg-white/5 border border-white/5">
              <CheckCircleIcon className="w-3.5 h-3.5 text-[#FFDD00] shrink-0" />
              <span className="text-[11px] font-medium">200+ Hiring Ties</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
