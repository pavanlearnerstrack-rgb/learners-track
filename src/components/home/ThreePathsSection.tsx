import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code, Certificate, GraduationCap } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export default function ThreePathsSection() {
  return (
    <section
      aria-label="Three learning pathways"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F6F8FC] border-b border-[#E6EAF1]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <EyebrowTag>Three Distinct Pathways</EyebrowTag>
            <h2 className="heading-1 text-[#101B35]">
              Structured formats for every career stage
            </h2>
          </div>
          <Link
            href="/courses"
            className="text-sm font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1.5"
          >
            <span>Compare all 47 programs</span>
            <ArrowRight size={15} weight="bold" />
          </Link>
        </Reveal>

        {/* Asymmetric Split Composition: Tall Lead Card + Two Stacked Academic Tracks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Primary Short Programs Pathway */}
          <div className="lg:col-span-5 editorial-card p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-[#EEF2FA] border border-[#DCE4F5] flex items-center justify-center text-[#2855C5]">
                  <Code size={20} weight="bold" />
                </div>
                <span className="text-xs font-semibold text-[#2855C5] tabular-nums">
                  22 Programs
                </span>
              </div>

              <div>
                <h3 className="title-1 text-[#101B35]">Short Technical Programs</h3>
                <p className="text-xs font-semibold text-[#596579] mt-1 tabular-nums">
                  3 to 6 months · Smart ₹5,999–₹7,999 · Advance ₹7,999–₹9,999
                </p>
              </div>

              <p className="body-4 text-[#596579]">
                Focused job ready skill cohorts across Development, Data and AI, Engineering, Security, Business, and Science. Ideal for students and working professionals building practical project portfolios.
              </p>

              <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#E6EAF1] bg-[#F6F8FC]">
                <Image
                  src="/img/courses/fullstackdev-course.webp"
                  alt="Short technical programs software engineering workspace"
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6EAF1] flex items-center justify-between gap-3">
              <span className="text-xs text-[#596579]">EMI available</span>
              <Link
                href="/courses?type=short"
                className="btn-primary min-h-[42px] px-4 py-2 text-xs inline-flex items-center gap-1.5"
              >
                <span>Browse 22 programs</span>
                <ArrowRight size={13} weight="bold" />
              </Link>
            </div>
          </div>

          {/* Right Stacked Academic Pathways */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* MIU Advanced Diplomas */}
            <div className="editorial-card p-7 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#EEF2FA] border border-[#DCE4F5] flex items-center justify-center text-[#2855C5]">
                    <Certificate size={18} weight="bold" />
                  </div>
                  <span className="text-xs font-semibold text-[#2855C5] tabular-nums">
                    13 Specialisations · With MIU
                  </span>
                </div>

                <div>
                  <h3 className="title-2 text-[#101B35]">MIU Advanced Diplomas</h3>
                  <p className="text-xs font-semibold text-[#596579] mt-0.5 tabular-nums">
                    6 to 12 months · ₹47,000 to ₹80,000 (single fee)
                  </p>
                </div>

                <p className="body-4 text-[#596579]">
                  University endorsed diplomas and master certifications for graduates and professionals seeking deeper production engineering and analytics depth.
                </p>

                <Link
                  href="/advanced-diploma"
                  className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1.5 pt-1"
                >
                  <span>Explore 13 diplomas</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>

              <div className="sm:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden border border-[#E6EAF1] bg-[#F6F8FC]">
                <Image
                  src="/img/courses/datascience.webp"
                  alt="MIU Advanced Diploma in Data Science and Analytics"
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>
            </div>

            {/* UGC Recognised B.Voc Degrees */}
            <div className="editorial-card p-7 flex-1 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-7 space-y-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-[#101B35] flex items-center justify-center text-white">
                    <GraduationCap size={18} weight="bold" />
                  </div>
                  <span className="text-xs font-semibold text-[#101B35] tabular-nums">
                    12 Degrees · NSQF L4–L7
                  </span>
                </div>

                <div>
                  <h3 className="title-2 text-[#101B35]">UGC Recognised B.Voc Degrees</h3>
                  <p className="text-xs font-semibold text-[#596579] mt-0.5 tabular-nums">
                    3 years (6 semesters) · ₹1,80,000 · 60% skills / 40% education
                  </p>
                </div>

                <p className="body-4 text-[#596579]">
                  Undergraduate Bachelor of Vocation degrees awarded by Manipur International University with Diploma and Advanced Diploma exit milestones.
                </p>

                <Link
                  href="/bvoc"
                  className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1.5 pt-1"
                >
                  <span>Explore 12 B.Voc degrees</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>

              <div className="sm:col-span-5 relative aspect-[4/3] rounded-xl overflow-hidden border border-[#E6EAF1] bg-[#F6F8FC]">
                <Image
                  src="/img/miu/campus.webp"
                  alt="Manipur International University campus"
                  fill
                  sizes="(max-width: 640px) 100vw, 240px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
