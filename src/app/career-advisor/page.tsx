"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SparkleIcon, ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

const commonQuestions = [
  "Which course suits a college engineering graduate?",
  "Can a non technical graduate learn Data Science?",
  "What projects will I build in Full Stack Web Development?",
  "How does the MIU B.Voc degree compare with regular university degrees?",
];

const advisorGuidance: Record<
  string,
  { track: string; course: string; duration: string; details: string; outcomes: string[] }
> = {
  "Which course suits a college engineering graduate?": {
    track: "Development & AI",
    course: "Full Stack Web Development or Generative AI",
    duration: "4 to 6 months",
    details:
      "For engineering graduates, establishing full stack proficiency provides comprehensive foundation for software engineering roles. In parallel, mastering foundational models and prompt engineering helps you build production grade applications.",
    outcomes: ["Full stack application portfolio", "Git version control mastery", "Mock interview readiness"],
  },
  "Can a non technical graduate learn Data Science?": {
    track: "Data & AI",
    course: "Data Science with Python & Tableau",
    duration: "4 months",
    details:
      "Yes. Our curriculum begins with foundational Python scripting, data structures, and visual exploratory analysis using Tableau before progressing to machine learning algorithms and real world data analysis.",
    outcomes: ["Python data analysis", "Tableau visual dashboards", "Statistical modeling projects"],
  },
  "What projects will I build in Full Stack Web Development?": {
    track: "Development",
    course: "Full Stack Web Development",
    duration: "6 months",
    details:
      "You will build complete end to end software applications: dynamic responsive front ends in React, scalable REST APIs using Node.js and Express, and persistent database architectures with MongoDB.",
    outcomes: ["Responsive web applications", "RESTful API development", "Database modeling and security"],
  },
  "How does the MIU B.Voc degree compare with regular university degrees?": {
    track: "Vocational University Degree",
    course: "B.Voc in Software or Data Analytics",
    duration: "3 years (6 semesters)",
    details:
      "The B.Voc degree allocates 60% of total credits directly to practical lab work, code sprints, and corporate internships. It is UGC recognised and allows multiple exit options with formal university credentials.",
    outcomes: ["UGC recognized degree", "Yearly exit diploma options", "National Skill Qualification Framework alignment"],
  },
};

export default function CareerAdvisorPage() {
  const [query, setQuery] = useState("");
  const [selectedResponse, setSelectedResponse] = useState(advisorGuidance[commonQuestions[0]]);

  const handleSelectQuestion = (q: string) => {
    setQuery(q);
    if (advisorGuidance[q]) {
      setSelectedResponse(advisorGuidance[q]);
    }
  };

  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent">Career advisor</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-4 text-brand-accent text-xs font-semibold">
            <SparkleIcon className="w-3.5 h-3.5" />
            <span>Interactive career recommendation</span>
          </div>
          <h1 className="heading-1 max-w-3xl">
            Find the right learning pathway for your background
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            Choose your current background or target field to review recommended tracks, prerequisites, and live project deliverables.
          </p>
        </div>
      </header>

      <section className="py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full flex-1">
        <div className="mb-8">
          <h2 className="caption-2 uppercase text-neutral-500 font-semibold tracking-wider mb-4">
            Select a common career transition question
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {commonQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSelectQuestion(q)}
                className={`p-4 rounded-xl text-left border text-sm font-medium transition-all ${
                  query === q || (!query && q === commonQuestions[0])
                    ? "bg-brand-navy text-white border-brand-navy shadow-sm"
                    : "bg-surface-light text-neutral-700 border-line hover:border-brand-primary/40 hover:bg-white"
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {selectedResponse && (
          <div className="rounded-2xl bg-surface-light border border-line p-8 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-line">
              <div>
                <span className="caption-3 font-semibold uppercase tracking-wider text-brand-primary">
                  Recommended track: {selectedResponse.track}
                </span>
                <h3 className="heading-2 text-brand-navy mt-1">
                  {selectedResponse.course}
                </h3>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-brand-tint border border-brand-navy/10 text-brand-navy font-semibold text-xs">
                Duration: {selectedResponse.duration}
              </span>
            </div>

            <div className="py-6">
              <h4 className="caption-2 uppercase text-neutral-500 font-semibold tracking-wider mb-2">
                Curriculum analysis and career alignment
              </h4>
              <p className="body-2 text-neutral-700 leading-relaxed">
                {selectedResponse.details}
              </p>
            </div>

            <div className="pt-6 border-t border-line">
              <h4 className="caption-2 uppercase text-neutral-500 font-semibold tracking-wider mb-3">
                Key competencies and practical milestones
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                {selectedResponse.outcomes.map((out) => (
                  <div key={out} className="flex items-center gap-2 p-3 rounded-xl bg-surface-subtle border border-line text-sm text-neutral-800">
                    <CheckCircleIcon className="w-4 h-4 text-brand-primary flex-shrink-0" />
                    <span className="font-medium">{out}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-brand-tint p-6 rounded-xl border border-brand-navy/10">
                <div>
                  <h4 className="body-2 font-bold text-brand-navy">Want personalized one on one counseling?</h4>
                  <p className="caption-2 text-neutral-600 mt-0.5">
                    Schedule a free consultation with our senior academic counselors in Banjara Hills or online.
                  </p>
                </div>
                <Link href="/book-demo" className="btn-sun text-sm flex items-center gap-2 whitespace-nowrap">
                  <span>Book a free demo class</span>
                  <ArrowRightIcon className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
