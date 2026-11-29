"use client";

import React, { useState } from "react";
import Link from "next/link";
import { SparkleIcon, ArrowRightIcon } from "./Icons";

const suggestionPrompts = [
  "Which course suits a B.Tech fresher?",
  "Can a non tech graduate transition to Data Science?",
  "What is the difference between Smart and Advance formats?",
  "How does the MIU B.Voc degree compare to traditional degrees?",
];

export default function AICareerAdvisorPreview() {
  const [activeQuery, setActiveQuery] = useState("Which course suits a B.Tech fresher?");

  return (
    <section id="career-advisor" aria-label="AI Career Advisor Interactive Tool" className="py-24 px-4 sm:px-6 bg-[#000000] border-t border-[#272727]">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl bg-[#181818] border border-[#272727] p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#272727]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-deep border border-brand-accent/40 flex items-center justify-center text-brand-cyan">
                <SparkleIcon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="title-2 text-white">Track Advisor</h2>
                <span className="caption-4 text-emerald-400 font-mono">
                  Online · AI Career Guidance
                </span>
              </div>
            </div>

            <Link
              href="/career-advisor"
              className="button-sm bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl shadow-lg gap-2 font-medium"
            >
              <span>Open full advisor</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Conversational Simulation */}
          <div className="space-y-4 mb-8">
            {/* User message */}
            <div className="flex justify-end">
              <div className="max-w-md bg-[#272727] text-white p-4 rounded-2xl rounded-tr-sm text-sm border border-[#313131]">
                <p>{activeQuery}</p>
              </div>
            </div>

            {/* Advisor reply */}
            <div className="flex justify-start">
              <div className="max-w-lg bg-[#1F1F1F] text-neutral-200 p-5 rounded-2xl rounded-tl-sm text-sm border border-[#272727] space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-brand-cyan text-xs font-semibold">
                  <SparkleIcon className="w-3.5 h-3.5" />
                  <span>Recommendation for B.Tech fresher</span>
                </div>
                <p className="body-4 text-neutral-300">
                  For engineering freshers, our top recommendation is <strong className="text-white">Full Stack Web Development</strong> (6 months, 60+ live hrs) or <strong className="text-white">Data Science with AI</strong> (4 months, 45+ live hrs).
                </p>
                <div className="p-3 rounded-lg bg-[#181818] border border-[#272727] text-xs space-y-1">
                  <div className="flex justify-between text-neutral-400">
                    <span>Average entry package</span>
                    <span className="text-white font-mono font-medium">₹4.5L to ₹8.5L</span>
                  </div>
                  <div className="flex justify-between text-neutral-400">
                    <span>Hiring partner openings</span>
                    <span className="text-emerald-400 font-mono font-medium">120+ active roles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Suggestion Chips */}
          <div className="pt-6 border-t border-[#272727]">
            <span className="caption-4 font-mono uppercase text-neutral-500 block mb-3">
              Try asking the advisor
            </span>
            <div className="flex flex-wrap gap-2">
              {suggestionPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setActiveQuery(prompt)}
                  className={`text-xs px-3 py-2 rounded-xl border transition-all text-left ${
                    activeQuery === prompt
                      ? "bg-brand-deep text-brand-cyan border-brand-accent/50"
                      : "bg-[#1F1F1F] text-neutral-400 hover:text-white border-[#272727] hover:border-[#313131]"
                  }`}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
