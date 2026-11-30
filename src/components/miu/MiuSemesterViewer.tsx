"use client";

import React, { useState } from "react";
import { MIUSemester } from "@/data/miu";
import { CheckCircleIcon } from "@/components/Icons";

interface Props {
  semesters: MIUSemester[];
}

export default function MiuSemesterViewer({ semesters }: Props) {
  const [selectedSemIdx, setSelectedSemIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(0);

  const selectedSem = semesters[selectedSemIdx] || semesters[0];

  return (
    <div className="w-full">
      {/* ==================================================== */}
      {/* DESKTOP TWO-PART SEMESTER VIEWER (>= 768px)          */}
      {/* ==================================================== */}
      <div className="hidden md:grid md:grid-cols-12 gap-6 bg-white border border-[#E3E7F1] rounded-2xl p-6 shadow-sm">
        {/* Left Column: 6 Semesters Navigation List (40% width) */}
        <div className="md:col-span-5 space-y-2 border-r border-[#E3E7F1] pr-5">
          <span className="caption-4 uppercase tracking-wider text-[#555F80] font-bold block mb-3">
            Academic Semesters (6 Total)
          </span>

          {semesters.map((sem, idx) => {
            const isSelected = selectedSemIdx === idx;
            return (
              <button
                key={sem.semester}
                type="button"
                onClick={() => setSelectedSemIdx(idx)}
                className={`w-full text-left p-3.5 rounded-xl transition-all duration-150 flex items-start justify-between gap-3 ${
                  isSelected
                    ? "bg-[#0A1540] text-white shadow-md"
                    : "bg-[#FAFBFD] hover:bg-[#F4F6FB] text-[#0A1540] border border-[#E3E7F1]/80"
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${
                        isSelected ? "bg-[#FFD400] text-[#0A1540]" : "bg-neutral-200 text-[#0A1540]"
                      }`}
                    >
                      Semester 0{sem.semester}
                    </span>
                    <span
                      className={`caption-5 ${
                        isSelected ? "text-neutral-300" : "text-[#555F80]"
                      }`}
                    >
                      30 Credits
                    </span>
                  </div>
                  <h4 className="text-xs font-bold leading-snug line-clamp-2">
                    {sem.title}
                  </h4>
                </div>

                <span
                  className={`text-xs font-bold shrink-0 mt-1 ${
                    isSelected ? "text-[#FFD400]" : "text-[#283B8E]"
                  }`}
                >
                  →
                </span>
              </button>
            );
          })}
        </div>

        {/* Right Column: Active Semester Subject Modules, Practical Lab & Outcome (60% width) */}
        <div className="md:col-span-7 pl-2 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E3E7F1]">
              <div>
                <span className="caption-5 uppercase font-bold text-[#283B8E] block">
                  Detailed Syllabus & Lab Curriculum
                </span>
                <h3 className="title-3 font-bold text-[#0A1540]">
                  Semester 0{selectedSem.semester}: {selectedSem.title}
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#0F7B57]/10 text-[#0F7B57] text-xs font-bold shrink-0">
                NSQF Aligned
              </span>
            </div>

            {/* Core Theory & Academic Subjects */}
            <div className="mb-5">
              <span className="caption-4 uppercase font-bold text-[#555F80] block mb-2.5">
                Core Academic Subjects (40% Weightage)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedSem.subjects.map((subj) => (
                  <div
                    key={subj}
                    className="p-3 rounded-xl bg-[#FAFBFD] border border-[#E3E7F1] flex items-start gap-2"
                  >
                    <CheckCircleIcon className="w-4 h-4 text-[#283B8E] shrink-0 mt-0.5" />
                    <span className="text-xs font-medium text-[#0A1540] leading-snug">
                      {subj}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical Skills Lab & Hands-On Training */}
            <div className="mb-5 p-4 rounded-xl bg-[#FDFBF7] border border-[#E8DFC8]">
              <span className="caption-4 uppercase font-bold text-[#9A5300] block mb-1">
                Practical Skills Lab (60% Weightage)
              </span>
              <p className="text-xs font-bold text-[#0A1540]">
                {selectedSem.practicalLab}
              </p>
            </div>
          </div>

          {/* Industry Learning Outcome */}
          <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E3E7F1]">
            <span className="caption-5 uppercase font-bold text-[#555F80] block mb-1">
              Target Workplace Competency
            </span>
            <p className="text-xs text-[#0A1540] font-medium leading-relaxed">
              {selectedSem.learningOutcome}
            </p>
          </div>
        </div>
      </div>

      {/* ==================================================== */}
      {/* MOBILE COMPACT ACCORDION (< 768px)                   */}
      {/* ==================================================== */}
      <div className="md:hidden space-y-3">
        {semesters.map((sem, idx) => {
          const isOpen = mobileOpenIdx === idx;
          return (
            <div
              key={sem.semester}
              className="rounded-2xl bg-white border border-[#E3E7F1] overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => setMobileOpenIdx(isOpen ? null : idx)}
                className="w-full p-4 text-left flex items-center justify-between gap-3 font-bold text-[#0A1540] hover:bg-[#FAFBFD] transition-colors"
                aria-expanded={isOpen}
              >
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase text-[#283B8E] block mb-0.5">
                    Semester 0{sem.semester} · 30 Credits
                  </span>
                  <h4 className="text-sm font-bold text-[#0A1540] leading-snug">
                    {sem.title}
                  </h4>
                </div>

                <span
                  className={`w-6 h-6 rounded-full bg-[#F4F6FB] flex items-center justify-center shrink-0 text-xs font-bold transition-transform ${
                    isOpen ? "rotate-180 bg-[#FFD400]" : ""
                  }`}
                >
                  ▼
                </span>
              </button>

              {isOpen && (
                <div className="p-4 pt-1 border-t border-[#E3E7F1] space-y-3 bg-[#FAFBFD]">
                  <div>
                    <span className="caption-5 uppercase font-bold text-[#555F80] block mb-1.5">
                      Theory Subjects (40%)
                    </span>
                    <ul className="space-y-1.5">
                      {sem.subjects.map((sub) => (
                        <li key={sub} className="flex items-start gap-2 text-xs text-[#0A1540]">
                          <CheckCircleIcon className="w-3.5 h-3.5 text-[#283B8E] shrink-0 mt-0.5" />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-xl bg-[#FDFBF7] border border-[#E8DFC8]">
                    <span className="caption-5 uppercase font-bold text-[#9A5300] block mb-0.5">
                      Practical Lab (60%)
                    </span>
                    <p className="text-xs font-bold text-[#0A1540]">
                      {sem.practicalLab}
                    </p>
                  </div>

                  <div className="text-xs text-[#555F80]">
                    <strong>Outcome:</strong> {sem.learningOutcome}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
