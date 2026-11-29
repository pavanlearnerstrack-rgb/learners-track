import React from "react";
import Link from "next/link";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

const journeyPhases = [
  { step: "01", title: "Free live demo", desc: "45 minute practical preview session with an industry architect." },
  { step: "02", title: "Academic roadmap", desc: "1 on 1 counselling to select your Smart or Advance learning plan." },
  { step: "03", title: "Build capstones", desc: "Live mentor instruction, industry tool stacks, and portfolio creation." },
  { step: "04", title: "Placement drives", desc: "Mock interviews, ATS resume strategy, and direct partner referrals." },
];

export default function JourneyTeaser() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-[#F4F6FB] border-y border-[#E3E7F1]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="caption-3 font-bold uppercase tracking-wider text-[#283B8E] block mb-2">
              Career progression
            </span>
            <h2 className="heading-2 text-[#0A1540]">
              From first call to first offer
            </h2>
            <p className="body-3 text-[#555F80] mt-2 max-w-xl">
              A structured four stage pathway taking you from initial exploration to workplace readiness.
            </p>
          </div>

          <Link
            href="/book-demo"
            className="button-md btn-sun shrink-0 gap-2 font-bold"
          >
            <span>Book demo session</span>
            <ArrowRightIcon className="w-4 h-4 text-[#0A1540]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {journeyPhases.map((phase) => (
            <div
              key={phase.step}
              className="p-6 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm relative"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0A1540] text-[#FFD400] font-mono font-bold flex items-center justify-center text-sm mb-4">
                {phase.step}
              </div>
              <h3 className="title-4 text-[#0A1540] font-bold mb-2">
                {phase.title}
              </h3>
              <p className="body-4 text-[#555F80]">
                {phase.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
