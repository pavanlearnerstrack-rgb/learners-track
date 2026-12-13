import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Certificate, Compass, GraduationCap } from "@phosphor-icons/react/dist/ssr";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function ThreePathsSection() {
  return (
    <section
      aria-label="Three pathways at Learners Track"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#040816] border-b border-white/[0.08]"
    >
      <div className="max-w-[1200px] mx-auto space-y-12">
        <Reveal className="max-w-2xl space-y-3">
          <EyebrowTag>Three pathways to mastery</EyebrowTag>
          <h2 className="heading-2 text-white">
            Structured formats built around{" "}
            <span className="hero-text-gradient">every career stage</span>
          </h2>
          <p className="body-3 text-[#B6C3E0] prose-justify">
            Choose quick practical upskilling cohorts, focused university diplomas, or full three year undergraduate degrees aligned to employer standards.
          </p>
        </Reveal>

        {/* Asymmetric Bento Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tall Featured Card: 22 Short Programs */}
          <Reveal className="lg:col-span-5 lg:row-span-2">
            <div className="gradient-border-card h-full">
              <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2F6BFF]/20 border border-[#2F6BFF]/40 text-[#9DC0FF] text-[11px] font-semibold">
                      <Certificate size={14} weight="bold" />
                      <span>22 Programs · 6 Tracks</span>
                    </span>
                    <span className="font-mono text-xs text-[#94A3C4] tabular-nums">
                      3 to 6 months
                    </span>
                  </div>

                  <h3 className="heading-3 text-white">Short Technical Programs</h3>
                  <p className="body-4 text-[#B6C3E0] prose-justify">
                    Live mentor led cohorts with 1 year LMS access, 3 industry verified certificates, capstone builds, and mock interviews for students and working professionals.
                  </p>

                  <div className="glass-panel p-2">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#040816]">
                      <Image
                        src="/img/courses/fullstackdev-course.webp"
                        alt="Full Stack Web Development program preview"
                        fill
                        sizes="(max-width: 1024px) 100vw, 420px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/[0.1]">
                  <div className="flex items-baseline justify-between tabular-nums">
                    <span className="text-xs text-[#94A3C4]">Tuition fees</span>
                    <span className="font-mono text-lg font-semibold text-white">
                      ₹5,999 to ₹9,999
                    </span>
                  </div>
                  <Link
                    href="/courses?type=short"
                    className="btn-electric min-h-[46px] w-full text-sm inline-flex items-center justify-center gap-2"
                  >
                    <span>Explore 22 short programs</span>
                    <ArrowRight size={15} weight="bold" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Top Wide Card: 13 Advanced Diplomas */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 h-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2F6BFF]/18 border border-[#2F6BFF]/40 text-[#9DC0FF] text-[11px] font-semibold">
                    <Compass size={14} weight="bold" />
                    <span>13 MIU Diplomas</span>
                  </span>
                  <span className="font-mono text-xs text-[#94A3C4] tabular-nums">
                    6 to 12 months
                  </span>
                </div>
                <h3 className="title-1 text-white">Advanced Diplomas with MIU</h3>
                <p className="body-4 text-[#B6C3E0] prose-justify">
                  Deep domain specialisation for graduates seeking intensive applied training across Analytics, MERN, Cloud DevOps, Robotics, and AI.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-sm font-semibold text-[#9DC0FF] tabular-nums">
                    ₹47,000 to ₹80,000
                  </span>
                  <Link
                    href="/advanced-diploma"
                    className="btn-glass min-h-[42px] px-4 text-xs inline-flex items-center gap-1.5"
                  >
                    <span>View 13 diplomas</span>
                    <ArrowRight size={13} weight="bold" />
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#040816]">
                  <Image
                    src="/img/courses/powerbi.webp"
                    alt="Data Analytics Advanced Diploma preview"
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          {/* Bottom Wide Card: 12 B.Voc Degrees */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <div className="glass-card border-[#38CFEA]/25 p-6 sm:p-8 h-full grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#38CFEA]/15 border border-[#38CFEA]/40 text-[#38CFEA] text-[11px] font-semibold">
                    <GraduationCap size={14} weight="bold" />
                    <span>12 B.Voc Degrees</span>
                  </span>
                  <span className="font-mono text-xs text-[#94A3C4] tabular-nums">
                    3 years · NSQF L4–L7
                  </span>
                </div>
                <h3 className="title-1 text-white">UGC Recognised B.Voc Degrees</h3>
                <p className="body-4 text-[#B6C3E0] prose-justify">
                  Bachelor of Vocation degrees with Manipur International University featuring 60% practical skills and annual multiple exit points.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-sm font-semibold text-[#38CFEA] tabular-nums">
                    ₹1,80,000 total
                  </span>
                  <Link
                    href="/bvoc"
                    className="min-h-[42px] px-4 rounded-xl bg-[#38CFEA]/15 hover:bg-[#38CFEA]/25 border border-[#38CFEA]/45 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Explore 12 degrees</span>
                    <ArrowRight size={13} weight="bold" className="text-[#38CFEA]" />
                  </Link>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/[0.12] bg-[#040816]">
                  <Image
                    src="/img/miu/campus.webp"
                    alt="Manipur International University campus"
                    fill
                    sizes="(max-width: 768px) 100vw, 280px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
