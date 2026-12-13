"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, CheckCircle } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EyebrowTag } from "@/components/ui/GlassPanel";

const guidedTopics = [
  {
    q: "Which course suits a college engineering graduate?",
    track: "Development & AI · Short Program or Diploma",
    course: "Full Stack Web Development (6 months) or MERN Stack Development (9 months)",
    href: "/courses/full-stack-web-development",
    details:
      "Building full stack engineering proficiency covers React user interfaces, Node.js APIs, and relational/NoSQL databases before adding cloud deployment workflows.",
    outcomes: [
      "Complete full stack application portfolio",
      "Git branch management and code reviews",
      "Mock technical interviews and ATS resume review",
    ],
  },
  {
    q: "Can a non technical graduate learn Data Science or Analytics?",
    track: "Data & AI",
    course: "Data Science (4 months) or Power BI (4 months)",
    href: "/courses/data-science",
    details:
      "Yes. Both short programs start from foundational Python, SQL queries, and visual dashboards in Tableau or Power BI without assuming prior coding experience.",
    outcomes: [
      "Python exploratory data analysis",
      "SQL reporting and interactive Power BI / Tableau dashboards",
      "Capstone portfolio project with mentor review",
    ],
  },
  {
    q: "What should a 12th pass student choose for a full university degree?",
    track: "UGC Recognised B.Voc Degree (MIU)",
    course: "B.Voc in Software Development, Data Analytics, or Health Sciences (3 years)",
    href: "/bvoc",
    details:
      "Our 3 year Bachelor of Vocation programs with Manipur International University follow a 60% skills and 40% general education split aligned to NSQF levels 4 to 7 with yearly Diploma and Advanced Diploma exits.",
    outcomes: [
      "UGC Act 1956 recognised undergraduate degree",
      "Multiple exit points after Year 1 and Year 2",
      "Available across 12 specialisations",
    ],
  },
  {
    q: "What is best for working professionals upskilling part time?",
    track: "Short Technical Programs",
    course: "Generative AI, AWS, or Cyber Security and Ethical Hacking (3 to 4 months)",
    href: "/courses/generative-ai",
    details:
      "Focused 3 to 4 month short cohorts deliver 40+ to 45+ live instructor hours backed by 1 year LMS access so you can revise recorded classes around your work schedule.",
    outcomes: [
      "Compact 3 to 4 month learning timeline",
      "Hands on labs in AWS, Generative AI, or Security",
      "Flexible Smart or Advance format with EMI available",
    ],
  },
];

export default function CareerAdvisorPage() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = guidedTopics[selectedIdx];

  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-5xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#596579] flex items-center gap-2">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Guided pathway FAQ</span>
          </nav>

          <EyebrowTag>
            <BookOpen size={14} weight="bold" />
            <span>Guided FAQ &amp; Program Finder</span>
          </EyebrowTag>

          <h1 className="heading-1 text-[#101B35] max-w-3xl">
            Guided career pathway FAQ
          </h1>

          <p className="body-2 text-[#596579] max-w-2xl">
            Select a learner background below to compare verified Learners Track short programs, MIU Advanced Diplomas, and UGC recognised B.Voc degrees. For bespoke counselling, connect directly with our academic advisors.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full flex-1 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-3" role="tablist" aria-label="Guided career questions">
            {guidedTopics.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.q}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full p-4 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-colors min-h-[56px] ${
                    active
                      ? "bg-[#101B35] text-white border-[#101B35]"
                      : "bg-white text-[#101B35] border-[#E6EAF1] hover:border-[#2855C5]"
                  }`}
                >
                  {item.q}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="lg:col-span-7 editorial-card p-6 sm:p-8 space-y-5"
          >
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2855C5] block mb-1">
                {current.track}
              </span>
              <h2 className="title-2 text-[#101B35]">{current.course}</h2>
            </div>

            <p className="body-3 text-[#596579] leading-relaxed">
              {current.details}
            </p>

            <ul className="space-y-2.5 pt-3 border-t border-[#E6EAF1]">
              {current.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#101B35]">
                  <CheckCircle size={17} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-[#E6EAF1] flex flex-wrap gap-3">
              <Link
                href={current.href}
                className="btn-secondary min-h-[44px] px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2"
              >
                <span>Inspect program details</span>
                <ArrowRight size={14} weight="bold" className="text-[#2855C5]" />
              </Link>
              <Link
                href="/book-demo"
                className="btn-primary min-h-[44px] px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2"
              >
                <span>Speak with a human counsellor</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
