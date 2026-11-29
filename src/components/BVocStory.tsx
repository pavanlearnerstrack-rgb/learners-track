"use client";

import React from "react";
import { motion } from "framer-motion";
import { GraduationCapIcon, CheckCircleIcon, SparkleIcon, ArrowRightIcon } from "./Icons";

const specialisations = [
  "IT / ITES / Software Development",
  "Data Analytics",
  "Web Technologies",
  "Information Technology",
  "IOT Programming and Big Data",
  "Robotics and Artificial Intelligence",
  "Machine Learning and AI",
  "Computer Sciences and ITES",
  "Medical Imaging Technology",
  "Critical Care Technology",
  "Dialysis Technology",
  "Pharmaceutical Chemistry",
];

const exitLadder = [
  {
    year: "Year 1",
    award: "Diploma",
    nsqf: "NSQF Level 4 and 5",
    description: "Foundational technical core, laboratory practice, and workplace competencies.",
  },
  {
    year: "Year 2",
    award: "Advanced Diploma",
    nsqf: "NSQF Level 6",
    description: "Specialized domain development, applied engineering projects, and industrial internship.",
  },
  {
    year: "Year 3",
    award: "B.Voc Degree",
    nsqf: "NSQF Level 7",
    description: "Full UGC recognised Bachelor of Vocation degree with capstone research and placement.",
  },
];

const b7Ease = [0.22, 1, 0.36, 1];

export default function BVocStory() {
  return (
    <section id="bvoc-story" aria-label="UGC Recognised B.Voc Degree with Manipur International University" className="py-24 px-4 sm:px-6 bg-[#000000] border-t border-[#272727] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#131209] border border-amber-500/30 mb-4">
            <GraduationCapIcon className="w-3.5 h-3.5 text-amber-400" />
            <span className="caption-3 uppercase tracking-wider text-amber-300 font-medium">
              Academic University Partnership
            </span>
          </div>
          <h2 className="heading-2 text-white">
            UGC recognised B.Voc degrees and advanced diplomas
          </h2>
          <p className="body-2 text-neutral-300 mt-4 text-pretty">
            Learners Track is proud to partner with Manipur International University to deliver formal vocational higher education aligned with the National Skills Qualifications Framework (NSQF).
          </p>
        </div>

        {/* Story Grid: Ratio Bar + University Metrics + Exit Ladder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Left Column: 60/40 Ratio + Campus Credentials */}
          <div className="lg:col-span-6 space-y-6">
            {/* Campus Highlights Card */}
            <div className="rounded-2xl bg-[#181818] border border-[#272727] p-8 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#272727]">
                <div>
                  <span className="caption-4 font-mono uppercase text-brand-cyan block">Accreditation</span>
                  <h3 className="title-3 text-white">Manipur International University</h3>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                  UGC Recognised
                </span>
              </div>

              {/* 60/40 Ratio Visual Bar */}
              <div className="space-y-3 mb-8">
                <div className="flex items-center justify-between text-xs font-medium">
                  <span className="text-brand-cyan">60% Practical skills and industry labs</span>
                  <span className="text-amber-300">40% General education</span>
                </div>
                <div className="h-4 w-full rounded-full bg-[#272727] overflow-hidden flex p-0.5">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: b7Ease }}
                    className="h-full rounded-full bg-brand-accent origin-left"
                    style={{ width: "60%" }}
                  />
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: b7Ease }}
                    className="h-full rounded-full bg-amber-500/80 origin-left ml-1"
                    style={{ width: "40%" }}
                  />
                </div>
                <p className="caption-4 text-neutral-400">
                  Calculated across 3 academic years (6 semesters) with real enterprise internships.
                </p>
              </div>

              {/* 3 Academic Metrics Counters */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#272727] text-center">
                <div className="p-3 rounded-xl bg-[#1F1F1F] border border-[#272727]">
                  <span className="text-2xl font-bold font-mono text-white block">100+</span>
                  <span className="caption-4 text-neutral-400">University faculty</span>
                </div>
                <div className="p-3 rounded-xl bg-[#1F1F1F] border border-[#272727]">
                  <span className="text-2xl font-bold font-mono text-white block">50+</span>
                  <span className="caption-4 text-neutral-400">Degree programs</span>
                </div>
                <div className="p-3 rounded-xl bg-[#1F1F1F] border border-[#272727]">
                  <span className="text-2xl font-bold font-mono text-white block">10+</span>
                  <span className="caption-4 text-neutral-400">Research centres</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Multiple Entry and Exit Ladder */}
          <div className="lg:col-span-6 space-y-4">
            <div className="mb-4">
              <span className="caption-3 uppercase tracking-wider text-brand-cyan font-mono block">Flexible progression</span>
              <h3 className="title-2 text-white">Multiple entry and exit policy</h3>
              <p className="body-4 text-neutral-400 mt-1">
                Students can exit with accredited credentials after each completed academic year or complete all 3 years for the full degree.
              </p>
            </div>

            <div className="space-y-4">
              {exitLadder.map((step, idx) => (
                <motion.div
                  key={step.year}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1, ease: b7Ease }}
                  className="p-5 rounded-2xl bg-[#181818] border border-[#272727] hover:border-[#313131] transition-all flex items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-deep border border-brand-accent/40 flex items-center justify-center font-bold text-white text-xs shrink-0 font-mono">
                      Y{idx + 1}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="title-4 text-white">{step.award}</h4>
                        <span className="caption-5 px-2 py-0.5 rounded bg-[#272727] text-neutral-300 font-mono font-medium">
                          {step.nsqf}
                        </span>
                      </div>
                      <p className="body-5 text-neutral-400">{step.description}</p>
                    </div>
                  </div>
                  <span className="caption-4 font-mono text-neutral-500 shrink-0">{step.year}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* 12 Specialisations Horizontal Scrolling Row */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="caption-4 font-mono uppercase text-neutral-500 block">Degree catalogue</span>
              <h3 className="title-3 text-white">12 B.Voc specialisations</h3>
            </div>
            <span className="caption-4 text-neutral-400 hidden sm:block">Scroll horizontally</span>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth">
            {specialisations.map((spec, i) => (
              <div
                key={spec}
                className="shrink-0 w-72 p-5 rounded-2xl bg-[#181818] border border-[#272727] hover:bg-[#1F1F1F] transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="w-7 h-7 rounded-lg bg-[#272727] flex items-center justify-center text-brand-cyan text-xs font-mono font-bold">
                    {i + 1 < 10 ? `0${i + 1}` : i + 1}
                  </span>
                  <span className="caption-5 text-emerald-400 font-medium">3 Year Degree</span>
                </div>
                <h4 className="title-4 text-white leading-snug line-clamp-2">{spec}</h4>
                <div className="mt-4 pt-3 border-t border-[#272727] flex items-center justify-between text-xs text-neutral-400">
                  <span>6 Semesters</span>
                  <span className="text-brand-cyan">UGC Aligned</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
