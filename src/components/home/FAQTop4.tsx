"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

const top4Questions = [
  {
    q: "Who are Learners Track programs for?",
    a: "Students, fresh graduates and working professionals who want practical, job ready skills with guided career support. No prior experience is needed for most programs; the counselling team checks the right starting point with you.",
  },
  {
    q: "Is there a free demo class?",
    a: "Yes. Every program has a free live demo class with a mentor. Book a slot on the Book a demo page and you get a confirmation email and reminders.",
  },
  {
    q: "How much do the programs cost?",
    a: "Each course page shows the verified Smart Learning and Advance Learning fee for that program. For example, Python starts at ₹5,999 (Smart) or ₹7,999 (Advance), and Full Stack Web Development is ₹7,999 (Smart) or ₹9,999 (Advance). Flexible EMI support is available.",
  },
  {
    q: "What is the difference between Smart Learning and Advance Learning?",
    a: "Smart Learning includes mentored sessions, LMS access for a year, capstone project support, three industry verified certificates, mock interviews, resume and LinkedIn help and soft skill training. Advance Learning adds live interactive sessions, recordings, study material, 100% placement support with three guaranteed interviews and lifetime community access.",
  },
];

export default function FAQTop4() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section aria-label="Frequently asked questions" className="py-12 sm:py-20 px-4 sm:px-6 bg-[#FAFBFD] border-t border-[#E3E7F1]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <span className="caption-3 font-bold uppercase tracking-wider text-[#283B8E] block mb-2">
            Clear answers
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A1540]">
            Frequently asked questions
          </h2>
        </div>

        <div className="space-y-3 mb-8">
          {top4Questions.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl bg-white border border-[#E3E7F1] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full p-4 sm:p-6 text-left flex items-center justify-between gap-3 sm:gap-4 font-bold text-[#0A1540] hover:text-[#283B8E] transition-colors focus:outline-none"
                >
                  <span className="text-sm sm:text-lg leading-snug">{item.q}</span>
                  <span
                    className={`w-7 h-7 rounded-full bg-[#F4F6FB] flex items-center justify-center shrink-0 text-[#0A1540] transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-[#FFD400]" : ""
                    }`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 256 256" fill="currentColor">
                      <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
                    </svg>
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows] duration-250 ease-b7 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 sm:px-6 sm:pb-6 pt-1 text-xs sm:text-sm text-[#555F80] border-t border-[#E3E7F1] leading-relaxed text-pretty">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <Link
            href="/contact"
            className="caption-2 font-bold text-[#283B8E] hover:underline inline-flex items-center gap-1"
          >
            <span>Have more questions? Speak with our academic team</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
