"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, ArrowRight, CheckCircle } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    href: "/miu",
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
    <main id="main-content" className="min-h-screen bg-surface-subtle text-brand-navy flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-5xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#CAD2E8] flex items-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">Guided pathway FAQ</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-accent text-xs font-bold">
            <BookOpen size={15} weight="bold" />
            <span>Guided FAQ &amp; Program Finder</span>
          </div>

          <h1 className="heading-1 hero-text-gradient font-bold max-w-3xl">
            Guided career pathway FAQ
          </h1>

          <p className="body-2 text-[#E6EAF5] max-w-2xl prose-justify">
            Select a learner background below to compare verified Learners Track short programs, MIU Advanced Diplomas, and UGC recognised B.Voc degrees. For bespoke counselling, connect directly with our academic advisors.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full flex-1 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question List */}
          <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="Guided career questions">
            {guidedTopics.map((item, idx) => {
              const active = idx === selectedIdx;
              return (
                <button
                  key={item.q}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full p-4 rounded-2xl border text-left text-xs sm:text-sm font-bold transition-colors min-h-[56px] ${
                    active
                      ? "bg-brand-navy text-white border-brand-navy shadow-sm"
                      : "bg-white text-brand-navy border-line hover:border-brand-primary/50"
                  }`}
                >
                  {item.q}
                </button>
              );
            })}
          </div>

          {/* Detail Recommendation Panel */}
          <div
            role="tabpanel"
            className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-white border border-line shadow-xs space-y-5"
          >
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary block mb-1">
                {current.track}
              </span>
              <h2 className="title-2 font-bold text-brand-navy">{current.course}</h2>
            </div>

            <p className="body-3 text-slate leading-relaxed prose-justify">
              {current.details}
            </p>

            <ul className="space-y-2.5 pt-2 border-t border-line">
              {current.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-xs sm:text-sm text-brand-navy">
                  <CheckCircle size={17} weight="fill" className="text-[#0F7B57] shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-line flex flex-wrap gap-3">
              <Link
                href={current.href}
                className="btn-navy min-h-[44px] px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2"
              >
                <span>Inspect program details</span>
                <ArrowRight size={14} weight="bold" className="text-brand-accent" />
              </Link>
              <Link
                href="/book-demo"
                className="btn-sun min-h-[44px] px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2"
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
