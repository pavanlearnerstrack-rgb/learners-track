import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GraduationCap, Certificate, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/motion/MotionPrimitives";

const exitSteps = [
  {
    year: "Year 1 Exit",
    level: "NSQF Level 4–5",
    title: "Diploma",
    desc: "Foundational technical skills and core workplace subjects.",
  },
  {
    year: "Year 2 Exit",
    level: "NSQF Level 6",
    title: "Advanced Diploma",
    desc: "Applied production labs and industry workflow modules.",
  },
  {
    year: "Year 3 Completion",
    level: "NSQF Level 7",
    title: "B.Voc Degree",
    desc: "Full UGC recognised Bachelor of Vocation undergraduate degree.",
  },
];

export default function UniversityPartnershipSection() {
  return (
    <section
      aria-label="Manipur International University Partnership"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#101B35] text-white border-b border-[#1D2B50]"
    >
      <div className="max-w-[1200px] mx-auto space-y-14">
        {/* Top University Lockup + Campus Photo */}
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/10 border border-white/20 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
              <ShieldCheck size={14} weight="fill" />
              <span>UGC Recognised University Partnership</span>
            </div>

            <h2 className="heading-1 text-white">
              Manipur International University
            </h2>

            <p className="body-2 text-[#D8E1F0] max-w-2xl">
              Established by Manipur Act No. 8 of 2018 and recognised under Section 2(f) of the UGC Act, 1956. Combining 60% practical skills training with 40% general education.
            </p>

            <div className="inline-flex items-center gap-3.5 p-3 rounded-xl bg-white text-[#101B35]">
              <Image
                src="/brand/miu-seal.png"
                alt="MIU official seal"
                width={40}
                height={40}
                className="w-10 h-10 object-contain shrink-0"
              />
              <div className="text-xs pr-2">
                <strong className="font-semibold block">Official Academic Partner</strong>
                <Link href="/miu" className="text-[#2855C5] font-semibold hover:underline">
                  Visit University Hub →
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-[#162344]">
              <Image
                src="/img/miu/campus.webp"
                alt="Manipur International University campus"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        {/* Two Separated MIU Pathways */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-[#162344] border border-white/12 p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#9EB7F5]">
                  <Certificate size={16} weight="bold" />
                  <span>6 to 12 Months</span>
                </span>
                <span className="text-xs font-semibold text-white tabular-nums">
                  ₹47,000 – ₹80,000
                </span>
              </div>
              <h3 className="title-1 text-white">MIU Advanced Diplomas (13)</h3>
              <p className="body-4 text-[#C9D5EB]">
                Focused specialised diplomas and master certifications with a single programme fee, mentor led labs, and MIU academic certification.
              </p>
            </div>
            <Link
              href="/advanced-diploma"
              className="btn-primary min-h-[44px] px-5 py-2.5 text-xs self-start inline-flex items-center gap-2"
            >
              <span>Explore Advanced Diplomas</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#162344] border border-white/12 p-7 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#9EB7F5]">
                  <GraduationCap size={16} weight="bold" />
                  <span>3 Years · 6 Semesters</span>
                </span>
                <span className="text-xs font-semibold text-white tabular-nums">
                  NSQF Levels 4–7
                </span>
              </div>
              <h3 className="title-1 text-white">UGC Recognised B.Voc Degrees (12)</h3>
              <p className="body-4 text-[#C9D5EB]">
                Full undergraduate Bachelor of Vocation degrees across Health &amp; Allied Sciences, Computing &amp; IT, and Data, AI &amp; Robotics.
              </p>
            </div>
            <Link
              href="/bvoc"
              className="btn-outline-light min-h-[44px] px-5 py-2.5 text-xs self-start inline-flex items-center gap-2"
            >
              <span>Explore B.Voc Degrees</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </div>

        {/* Clear Entry & Exit Ladder Timeline */}
        <div className="rounded-2xl bg-[#162344] border border-white/12 p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#9EB7F5] block">
                Multiple Entry &amp; Exit Architecture
              </span>
              <h3 className="title-2 text-white mt-0.5">
                B.Voc Exit Ladder (60% Skills / 40% Education)
              </h3>
            </div>
            <Link
              href="/bvoc"
              className="text-xs font-semibold text-[#9EB7F5] hover:text-white inline-flex items-center gap-1"
            >
              <span>Inspect 12 degree specialisations</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 relative">
            {exitSteps.map((step, idx) => (
              <div
                key={step.title}
                className="rounded-xl bg-[#101B35] border border-white/12 p-5 space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#9EB7F5]">0{idx + 1} · {step.year}</span>
                  <span className="text-[#B8C5DF]">{step.level}</span>
                </div>
                <h4 className="title-3 text-white">{step.title}</h4>
                <p className="text-xs text-[#C9D5EB] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
