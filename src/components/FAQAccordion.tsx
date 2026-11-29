"use client";

import React, { useState } from "react";
import { SparkleIcon } from "./Icons";

export const faqItems = [
  {
    question: "How do the live mentor led classes work?",
    answer:
      "Classes are conducted live in small cohorts through our interactive classroom platform. Instructors demonstrate code concepts in real time, review student code repositories directly, and answer technical questions as they arise.",
  },
  {
    question: "Will I receive job placement assistance after finishing my course?",
    answer:
      "Yes. Every graduate receives resume tuning, LinkedIn profile optimization, and portfolio reviews. Students enrolled in the Advance Learning track receive 3 guaranteed interview opportunities across our network of 200+ hiring partner companies.",
  },
  {
    question: "What is the difference between Smart Learning and Advance Learning?",
    answer:
      "Smart Learning provides live mentor sessions, 1 year complete LMS access, and 3 industry verified certificates. Advance Learning adds live recorded archives, comprehensive class notes, lifetime community and master class access, and 3 guaranteed interview opportunities.",
  },
  {
    question: "Are Learners Track certificates verifiable by employers?",
    answer:
      "Yes. Every certificate features a tamper proof numeric verification identifier and cryptographic QR code. Recruiters and university admissions teams can verify your credential instantly on our official verification portal at /verify.",
  },
  {
    question: "How does the B.Voc degree partnership with Manipur International University work?",
    answer:
      "Our 3 year Bachelor of Vocation program is UGC recognised with multiple entry and exit points. You can graduate after Year 1 with a Diploma, Year 2 with an Advanced Diploma, or complete Year 3 for the full B.Voc degree aligned with NSQF levels L4 through L7.",
  },
  {
    question: "Can college students and working professionals balance these programs?",
    answer:
      "Yes. We offer morning, evening, and weekend batches scheduled in Indian Standard Time specifically designed for working professionals and university attendees. All live sessions are recorded and uploaded to your 1 year LMS dashboard.",
  },
  {
    question: "What is the fee structure and refund policy?",
    answer:
      "Short programs range from ₹5,999 to ₹9,999 with flexible monthly EMI plans. If you attend the first class session and feel the curriculum does not align with your goals, you can request a full refund prior to the second class session.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section id="faq" aria-label="Frequently asked questions" className="py-24 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* FAQ Schema for SEO / AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] mb-4">
          <SparkleIcon className="w-3.5 h-3.5 text-brand-cyan" />
          <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium">
            Common questions answered
          </span>
        </div>
        <h2 className="heading-2 text-white">
          Frequently asked questions
        </h2>
        <p className="body-3 text-neutral-400 mt-3 text-pretty">
          Everything you need to know about curriculum format, university accreditation, fees, and career placement.
        </p>
      </div>

      {/* Accordion List using CSS Grid Rows technique */}
      <div className="space-y-4">
        {faqItems.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.question}
              className="rounded-2xl bg-[#181818] border border-[#272727] overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => toggleQuestion(index)}
                aria-expanded={isOpen}
                className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 focus:outline-none focus:ring-1 focus:ring-brand-accent transition-colors"
              >
                <span className="title-3 text-white font-medium leading-snug">
                  {item.question}
                </span>
                <span
                  className={`w-8 h-8 rounded-full bg-[#272727] flex items-center justify-center shrink-0 text-white transition-transform duration-300 ${
                    isOpen ? "rotate-180 bg-brand-accent" : ""
                  }`}
                >
                  <svg className="w-4 h-4" viewBox="0 0 256 256" fill="currentColor">
                    <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
                  </svg>
                </span>
              </button>

              {/* Height handled with grid rows without animating height directly */}
              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-b7 ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-6 sm:px-7 sm:pb-7 pt-1 text-sm text-neutral-300 border-t border-[#272727] leading-relaxed text-pretty">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
