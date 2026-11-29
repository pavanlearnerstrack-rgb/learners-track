"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon, SparkleIcon } from "@/components/Icons";

const journeyPhases = [
  {
    step: "01",
    station: "Station Alpha",
    title: "Free live demo",
    tagline: "Experience before enrolling",
    desc: "A 45 minute practical live class with a practicing engineering leader. Ask questions and inspect real lab work.",
    stationObject: "Screen & play geometry",
    highlight: "Daily live slots at 11:00, 15:00, 18:00, 20:00 IST",
  },
  {
    step: "02",
    station: "Station Beta",
    title: "Academic counselling",
    tagline: "Map your skillset roadmap",
    desc: "One on one guidance with senior mentors to choose between Smart Learning and Advance Learning according to your background.",
    stationObject: "Interactive counselling prism",
    highlight: "Syllabus, duration, and EMI breakdown",
  },
  {
    step: "03",
    station: "Station Gamma",
    title: "Learn by building",
    tagline: "Industry code craftsmanship",
    desc: "Hands on code development, version control sprints, and real world capstone architecture reviewed directly by mentors.",
    stationObject: "Stacked architecture blocks",
    highlight: "1 year LMS access with recorded video",
  },
  {
    step: "04",
    station: "Station Delta",
    title: "Career placement drives",
    tagline: "From interview to offer letter",
    desc: "ATS friendly resume overhaul, mock behavioral interviews, and direct interview drives with 200+ corporate hiring partners.",
    stationObject: "Placement honorary star",
    highlight: "3 guaranteed interviews on Advance plan",
  },
];

export default function JourneyTeaser() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section aria-label="Student learning progression" className="py-24 px-4 sm:px-6 bg-surface-subtle border-y border-line">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy/5 border border-brand-navy/10 mb-3">
              <SparkleIcon className="w-3.5 h-3.5 text-brand-primary" />
              <span className="caption-3 font-bold uppercase tracking-wider text-brand-primary">
                The Learners Track Rail
              </span>
            </div>
            <h2 className="heading-2 text-brand-navy">
              From first demo class to corporate offer letter
            </h2>
            <p className="body-2 text-neutral-600 mt-2 max-w-xl">
              A structured four station trajectory moving you through practical orientation, skill mastery, and recruitment drives.
            </p>
          </div>

          <Link
            href="/book-demo"
            className="btn-sun shrink-0 flex items-center gap-2 font-bold px-6 py-3.5 rounded-xl self-start md:self-auto shadow-sm"
          >
            <span>Book a free demo class</span>
            <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
          </Link>
        </div>

        {/* Rail Progress Track Bar */}
        <div className="relative mb-8 hidden md:block">
          <div className="h-1.5 w-full bg-line rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-primary transition-all duration-500 ease-out"
              style={{ width: `${((activeStep + 1) / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* 4 Interactive Stations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeyPhases.map((phase, idx) => {
            const isActive = activeStep === idx;
            return (
              <div
                key={phase.step}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? "bg-surface-light border-brand-primary shadow-lg ring-1 ring-brand-primary"
                    : "bg-surface-light/60 border-line hover:border-brand-primary/40 hover:bg-white"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`w-9 h-9 rounded-xl font-mono font-bold flex items-center justify-center text-sm ${
                        isActive
                          ? "bg-brand-navy text-brand-accent shadow-sm"
                          : "bg-brand-tint text-neutral-600"
                      }`}
                    >
                      {phase.step}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-brand-primary/80">
                      {phase.station}
                    </span>
                  </div>

                  <h3 className="heading-4 text-brand-navy mb-1">{phase.title}</h3>
                  <p className="caption-2 font-semibold text-brand-primary mb-3">
                    {phase.tagline}
                  </p>
                  <p className="body-3 text-neutral-600 mb-6">{phase.desc}</p>
                </div>

                <div className="pt-4 border-t border-line/60">
                  <div className="flex items-center gap-2 text-xs font-medium text-neutral-700">
                    <CheckCircleIcon className="w-3.5 h-3.5 text-brand-primary flex-shrink-0" />
                    <span>{phase.highlight}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
