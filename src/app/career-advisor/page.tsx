"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SparkleIcon, ArrowRightIcon } from "@/components/Icons";

const commonQuestions = [
  "Which course suits a B.Tech fresher?",
  "Can a non tech graduate learn Data Science?",
  "What is the starting salary after Full Stack Web Development?",
  "How does the MIU B.Voc degree compare with regular B.Tech?",
];

const mockResponses: Record<string, { track: string; course: string; duration: string; details: string }> = {
  "Which course suits a B.Tech fresher?": {
    track: "Development & AI",
    course: "Full Stack Web Development or Generative AI",
    duration: "4 to 6 months",
    details: "For B.Tech graduates, starting with full stack engineering provides the fastest entry into software engineering roles. In parallel, mastering foundation models and prompt engineering gives you an edge over standard junior applicants.",
  },
  "Can a non tech graduate learn Data Science?": {
    track: "Data & AI",
    course: "Data Science with Python & Tableau",
    duration: "4 months",
    details: "Yes. Our Data Science curriculum starts with core Python scripting and visual exploratory analysis using Tableau before moving into statistical machine learning algorithms. No prior advanced calculus is required.",
  },
  "What is the starting salary after Full Stack Web Development?": {
    track: "Development",
    course: "Full Stack Web Development",
    duration: "6 months",
    details: "Alumni joining product companies and enterprise IT firms typically secure packages ranging from ₹4.5L to ₹8.5L per annum, with higher offers for candidates demonstrating strong capstone architecture.",
  },
  "How does the MIU B.Voc degree compare with regular B.Tech?": {
    track: "Vocational University Degree",
    course: "B.Voc in Software or Data Analytics",
    duration: "3 years (6 semesters)",
    details: "The B.Voc degree allocates 60% of total credits directly to practical lab work, code sprints, and corporate internships. It is UGC recognised and allows multiple exit options with formal university credentials.",
  },
};

export default function CareerAdvisorPage() {
  const [query, setQuery] = useState("");
  const [selectedResponse, setSelectedResponse] = useState(mockResponses[commonQuestions[0]]);

  const handleSelectQuestion = (q: string) => {
    setQuery(q);
    if (mockResponses[q]) {
      setSelectedResponse(mockResponses[q]);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    // Provide intelligent contextual response
    setSelectedResponse({
      track: "Personalized Career Assessment",
      course: "Custom Mentor Consultation",
      duration: "3 to 6 months",
      details: `Based on your interest in "${query}", we recommend booking a 1 on 1 free counselling session with a senior mentor who can review your academic background and map the optimal track.`,
    });
  };

  return (
    <main className="min-h-screen bg-[#000000] text-neutral-100 flex flex-col justify-between">
      <Navbar />

      <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 w-full">
        <div className="text-center mb-12">
          <div className="w-12 h-12 rounded-2xl bg-[#181818] border border-[#272727] flex items-center justify-center text-brand-cyan mx-auto mb-4">
            <SparkleIcon className="w-6 h-6" />
          </div>
          <h1 className="heading-2 text-white">Track Advisor</h1>
          <p className="body-3 text-neutral-400 mt-2">
            Ask any question regarding course selection, salary expectations, curriculum, and university degree options.
          </p>
        </div>

        {/* Input box */}
        <form onSubmit={handleCustomSubmit} className="p-4 sm:p-6 rounded-2xl bg-[#181818] border border-[#272727] mb-8 shadow-xl">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything (e.g. Which course should I pick after BCA?)"
              className="flex-1 bg-[#1F1F1F] border border-[#272727] rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
            />
            <button
              type="submit"
              className="button-md bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl font-medium shrink-0"
            >
              Ask advisor
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-[#272727]">
            <span className="caption-4 text-neutral-500 block w-full">Suggested questions:</span>
            {commonQuestions.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => handleSelectQuestion(q)}
                className="caption-3 px-3 py-1.5 rounded-lg bg-[#272727] hover:bg-[#313131] text-neutral-300 transition-colors text-left"
              >
                {q}
              </button>
            ))}
          </div>
        </form>

        {/* Result Card */}
        {selectedResponse && (
          <div className="p-8 rounded-3xl bg-[#181818] border border-brand-accent/40 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#272727]">
              <div>
                <span className="caption-5 font-mono text-brand-cyan uppercase">Recommended Track</span>
                <h2 className="title-3 text-white">{selectedResponse.course}</h2>
              </div>
              <span className="caption-4 px-2.5 py-1 rounded-md bg-[#272727] text-neutral-300 font-mono">
                {selectedResponse.duration}
              </span>
            </div>

            <p className="body-3 text-neutral-300 leading-relaxed text-pretty">
              {selectedResponse.details}
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#272727]">
              <span className="caption-4 text-neutral-400">
                Want to discuss this with a live mentor?
              </span>
              <Link
                href="/#counselling"
                className="button-sm bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl font-medium shadow-md"
              >
                Book free demo session
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
