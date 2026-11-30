import React from "react";
import Link from "next/link";
import { ArrowRightIcon, SparkleIcon, CheckCircleIcon } from "@/components/Icons";

const journeyPhases = [
  {
    step: "01",
    title: "Free live demo",
    tagline: "Experience before enrolling",
    desc: "A 45 minute practical live session with an engineering mentor. Inspect real lab architecture and ask questions directly.",
    highlight: "Daily live slots at 11:00, 15:00, 18:00, 20:00 IST",
  },
  {
    step: "02",
    title: "Academic counselling",
    tagline: "Map your skillset roadmap",
    desc: "One on one guidance with senior mentors to choose between Smart Learning and Advance Learning for your background.",
    highlight: "Syllabus, duration, and EMI breakdown",
  },
  {
    step: "03",
    title: "Learn by building",
    tagline: "Industry code craftsmanship",
    desc: "Hands on code development, version control sprints, and real world capstone architecture reviewed directly by mentors.",
    highlight: "1 year LMS access with recorded sessions",
  },
  {
    step: "04",
    title: "Career placement drives",
    tagline: "From interview to offer letter",
    desc: "ATS friendly resume overhaul, mock technical interviews, and direct interview drives with 200+ corporate hiring partners.",
    highlight: "3 guaranteed interviews on Advance plan",
  },
];

export default function JourneyTeaser() {
  return (
    <section aria-label="Student learning progression" className="py-12 sm:py-20 px-4 sm:px-6 bg-surface-subtle border-y border-line">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy/5 border border-brand-navy/10 mb-3">
              <SparkleIcon className="w-3.5 h-3.5 text-brand-primary" />
              <span className="caption-3 font-bold uppercase tracking-wider text-brand-primary">
                Four step trajectory
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy leading-tight">
              From first demo class to corporate offer letter
            </h2>
            <p className="text-xs sm:text-base text-neutral-600 mt-2 max-w-xl">
              A structured progression moving you through practical orientation, skill mastery, and recruitment drives.
            </p>
          </div>

          <Link
            href="/book-demo"
            className="btn-sun shrink-0 flex items-center justify-center gap-2 font-bold px-6 py-3.5 rounded-xl w-full sm:w-auto text-center shadow-sm"
          >
            <span>Book a free demo class</span>
            <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
          </Link>
        </div>

        {/* 4 Compact Static Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeyPhases.map((phase) => (
            <div
              key={phase.step}
              className="p-6 rounded-2xl border border-line bg-surface-light flex flex-col justify-between shadow-sm hover:border-brand-primary/40 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-2xl font-black text-brand-primary">
                    {phase.step}
                  </span>
                  <span className="caption-4 uppercase font-bold text-neutral-400">
                    Step
                  </span>
                </div>

                <h3 className="title-3 font-bold text-[#0A1540] mb-1">
                  {phase.title}
                </h3>
                <p className="caption-3 font-bold text-[#283B8E] mb-3">
                  {phase.tagline}
                </p>
                <p className="body-4 text-[#2D3748] leading-relaxed mb-4">
                  {phase.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-line/60 flex items-center gap-2 text-xs font-bold text-emerald-800">
                <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-[11px] leading-tight">{phase.highlight}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
