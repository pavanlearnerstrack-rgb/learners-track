import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRightIcon, GraduationCapIcon } from "@/components/Icons";

export default function BVocTeaser() {
  return (
    <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto bg-white">
      <div className="rounded-3xl bg-[#0A1540] text-white p-8 sm:p-14 shadow-2xl overflow-hidden relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111C4E] border border-[#1C2B72]">
              <GraduationCapIcon className="w-3.5 h-3.5 text-[#FFD400]" />
              <span className="caption-3 uppercase tracking-wider text-[#FFD400] font-bold">
                UGC Recognised University Partnership
              </span>
            </div>

            <h2 className="heading-2 text-white">
              B.Voc degrees with Manipur International University
            </h2>

            <p className="body-3 text-[#E6E9F5] text-pretty max-w-xl">
              Three year undergraduate degrees (6 semesters) combining 60% skills training with 40% general education, aligned with NSQF levels L4 through L7 and multiple exit credentials.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#1C2B72] text-center max-w-md">
              <div className="p-3 rounded-xl bg-[#111C4E]">
                <span className="title-3 font-bold text-[#FFD400] font-mono block">Year 1</span>
                <span className="caption-4 text-[#A8B3D6]">Diploma</span>
              </div>
              <div className="p-3 rounded-xl bg-[#111C4E]">
                <span className="title-3 font-bold text-[#FFD400] font-mono block">Year 2</span>
                <span className="caption-4 text-[#A8B3D6]">Adv. Diploma</span>
              </div>
              <div className="p-3 rounded-xl bg-[#111C4E]">
                <span className="title-3 font-bold text-[#FFD400] font-mono block">Year 3</span>
                <span className="caption-4 text-[#A8B3D6]">B.Voc Degree</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/miu"
                className="button-md btn-sun gap-2 font-bold inline-flex"
              >
                <span>Explore all 12 specialisations</span>
                <ArrowRightIcon className="w-4 h-4 text-[#0A1540]" />
              </Link>
            </div>
          </div>

          {/* Right Campus Photo */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#1C2B72] aspect-[4/3] w-full shadow-xl">
              <Image
                src="/img/miu/campus.webp"
                alt="Manipur International University campus"
                fill
                sizes="(max-width: 900px) 100vw, 420px"
                className="object-cover"
              />
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0A1540]/90 backdrop-blur-sm border border-white/20 text-[11px] font-bold text-[#FFD400]">
                UGC Recognised
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
