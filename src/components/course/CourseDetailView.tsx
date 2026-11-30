"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Program } from "@/lib/programs";
import { CourseDetailContent } from "@/content/programs/types";
import {
  CheckCircleIcon,
  ArrowRightIcon,
  StarIcon,
  GraduationCapIcon,
  ClockIcon,
  BriefcaseIcon,
  CloseIcon,
} from "@/components/Icons";

interface CourseDetailViewProps {
  program: Program;
  detail: CourseDetailContent;
  relatedPrograms: Program[];
  courseImage: string;
}

export default function CourseDetailView({
  program,
  detail,
  relatedPrograms,
  courseImage,
}: CourseDetailViewProps) {
  // Curriculum state: 0-indexed selected module for desktop two-part card
  const [selectedModule, setSelectedModule] = useState(0);
  // Mobile accordion open module index (one open at a time)
  const [mobileOpenModule, setMobileOpenModule] = useState<number | null>(0);
  // Short FAQ accordion open index
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  // Syllabus download modal state
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false);

  const moduleListRef = useRef<HTMLDivElement>(null);

  const modules = detail.curriculum || [];
  const currentModule = modules[selectedModule] || modules[0];
  const outcomes5 = (detail.outcomes || []).slice(0, 5);
  const faqs4 = (detail.faq || []).slice(0, 4);
  const related3 = (relatedPrograms || []).slice(0, 3);

  // Keyboard navigation for tablist
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (index + 1) % modules.length;
      setSelectedModule(next);
      const buttons = moduleListRef.current?.querySelectorAll("button");
      buttons?.[next]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (index - 1 + modules.length) % modules.length;
      setSelectedModule(prev);
      const buttons = moduleListRef.current?.querySelectorAll("button");
      buttons?.[prev]?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedModule(index);
    }
  };

  return (
    <div className="relative bg-white text-[#0A1540]">
      {/* 1. Hero Section on Deep Navy */}
      <section
        aria-label={`${program.name} program overview`}
        className="bg-brand-navy text-white pt-24 pb-16 px-4 sm:px-6 border-b border-brand-primary/40"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Heading and Key Specs */}
          <div className="lg:col-span-7 space-y-5">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="caption-3 text-neutral-300 flex items-center gap-2">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link href="/courses" className="hover:text-white transition-colors">Programs</Link>
              <span>/</span>
              <span className="text-brand-accent">{program.track}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-brand-accent border border-white/20">
                {program.track} Track
              </span>
              {program.popular && (
                <span className="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-accent text-brand-navy">
                  High Demand
                </span>
              )}
              <span className="caption-3 text-neutral-300">
                Live mentor led cohort
              </span>
            </div>

            <h1 className="heading-1 hero-text-gradient font-black">
              {program.name}
            </h1>

            <p className="body-2 text-neutral-200 max-w-xl leading-relaxed">
              {detail.oneSentenceOutcome || program.description}
            </p>

            {/* Quick Metrics Bar */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-1 text-xs text-neutral-300">
              <div className="flex items-center gap-1.5">
                <ClockIcon className="w-4 h-4 text-brand-accent" />
                <span>{program.duration} ({program.liveHours})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <GraduationCapIcon className="w-4 h-4 text-brand-accent" />
                <span>3 verified certificates</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BriefcaseIcon className="w-4 h-4 text-brand-accent" />
                <span>100% placement support</span>
              </div>
            </div>

            {/* CTA row & fees summary */}
            <div className="pt-3 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <Link
                href={`/book-demo?course=${encodeURIComponent(program.slug)}`}
                className="btn-sun px-6 py-3.5 rounded-xl font-bold text-sm tracking-tight flex items-center gap-2"
              >
                <span>Book a free demo class</span>
                <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
              </Link>

              <a
                href="#curriculum"
                className="caption-2 font-medium text-neutral-300 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors py-2"
              >
                Inspect curriculum
              </a>

              <div className="sm:ml-auto pt-2 sm:pt-0 font-mono text-xs text-neutral-300">
                <span>Smart: <strong className="text-white">{program.smartFee}</strong></span>
                <span className="mx-2 text-neutral-500">•</span>
                <span>Advance: <strong className="text-brand-accent">{program.advanceFee}</strong></span>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Program Image */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-white/20 aspect-[16/10] shadow-2xl bg-brand-tint">
              <Image
                src={courseImage}
                alt={`${program.name} classroom and tools`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-brand-navy/90 border border-white/10 flex items-center justify-between text-xs">
                <div>
                  <span className="caption-4 text-neutral-300 uppercase block font-semibold">Curriculum</span>
                  <span className="font-bold text-white">{modules.length} hands on modules</span>
                </div>
                <div className="text-right">
                  <span className="caption-4 text-neutral-300 uppercase block font-semibold">LMS Access</span>
                  <span className="font-bold text-brand-accent">1 year included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview Section (Who it is for, Prerequisites, 5 Key Outcomes) */}
      <section aria-label="Program scope and outcomes" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Who it is for & Prerequisites */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
                Candidate Profile
              </span>
              <h2 className="heading-3 text-brand-navy">
                Who this program is built for
              </h2>
            </div>

            <ul className="space-y-3">
              {(detail.whoIsThisFor || []).map((target, idx) => (
                <li key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-subtle border border-line">
                  <CheckCircleIcon className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="body-4 text-neutral-700">{target}</span>
                </li>
              ))}
            </ul>

            {detail.prerequisites && (
              <div className="p-4 rounded-xl bg-brand-tint border border-brand-primary/15">
                <span className="caption-3 font-bold uppercase text-brand-primary block mb-1">
                  Prerequisites
                </span>
                <p className="body-4 text-neutral-700">
                  {detail.prerequisites}
                </p>
              </div>
            )}
          </div>

          {/* 5 Core Learning Outcomes */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
                Job Ready Capabilities
              </span>
              <h2 className="heading-3 text-brand-navy">
                5 concrete career outcomes
              </h2>
            </div>

            <div className="space-y-3">
              {outcomes5.map((outcome, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-line bg-surface-light flex items-start gap-3.5 shadow-sm"
                >
                  <span className="w-6 h-6 rounded-full bg-brand-navy text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <p className="body-4 text-neutral-800 leading-relaxed">
                    {outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Two-Part Curriculum Card: Left List (40%), Right Detail (60%), Fixed Height ~520px */}
      <section
        id="curriculum"
        aria-label="Two part interactive curriculum"
        className="py-16 px-4 sm:px-6 bg-surface-subtle border-y border-line"
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-1">
                Structured Syllabus
              </span>
              <h2 className="heading-2 text-brand-navy">
                Program curriculum ({modules.length} modules)
              </h2>
              <p className="caption-2 text-neutral-600 mt-1">
                Select any module to inspect syllabus topics, tool stacks, and practical deliverables.
              </p>
            </div>

            {/* Small Download Syllabus Text Link */}
            <button
              type="button"
              onClick={() => setSyllabusModalOpen(true)}
              className="caption-2 font-bold text-brand-primary hover:text-brand-navy underline underline-offset-4 decoration-brand-primary/40 hover:decoration-brand-navy self-start sm:self-auto transition-colors flex items-center gap-1.5 py-1"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Download syllabus (PDF)</span>
            </button>
          </div>

          {/* Desktop Two-Part Curriculum Card (Hidden on mobile <768px) */}
          <div className="hidden md:grid md:grid-cols-12 rounded-3xl bg-surface-light border border-line shadow-sm overflow-hidden h-[520px]">
            {/* Left Column (40% width / 5 cols): Module List */}
            <div
              ref={moduleListRef}
              role="tablist"
              aria-label="Curriculum modules"
              className="md:col-span-5 border-r border-line bg-surface-subtle/50 overflow-y-auto divide-y divide-line/70"
            >
              {modules.map((m, idx) => {
                const isSelected = selectedModule === idx;
                return (
                  <button
                    key={idx}
                    role="tab"
                    id={`module-tab-${idx}`}
                    aria-selected={isSelected}
                    aria-controls={`module-panel-${idx}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedModule(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={`w-full p-4 text-left transition-colors duration-150 flex items-center justify-between gap-3 focus:outline-none focus:bg-brand-tint ${
                      isSelected
                        ? "bg-white border-l-4 border-l-brand-primary shadow-xs"
                        : "hover:bg-white/80 text-neutral-700"
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className={`text-[10px] font-bold font-mono uppercase px-1.5 py-0.5 rounded ${
                          isSelected ? "bg-brand-navy text-white" : "bg-neutral-200 text-neutral-700"
                        }`}>
                          M0{idx + 1}
                        </span>
                        <span className="caption-4 text-neutral-400">
                          {m.topics.length} topics
                        </span>
                      </div>
                      <p className={`text-xs sm:text-sm font-semibold truncate ${
                        isSelected ? "text-brand-navy font-bold" : "text-neutral-700"
                      }`}>
                        {m.title.replace(/^Module \d+:\s*/i, "")}
                      </p>
                    </div>

                    <span className={`text-xs shrink-0 font-bold ${isSelected ? "text-brand-primary" : "text-neutral-400"}`}>
                      ➔
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Column (60% width / 7 cols): Fixed-Height Detail Panel */}
            <div
              role="tabpanel"
              id={`module-panel-${selectedModule}`}
              aria-labelledby={`module-tab-${selectedModule}`}
              className="md:col-span-7 p-8 flex flex-col justify-between overflow-y-auto bg-surface-light h-full"
            >
              {currentModule && (
                <div className="space-y-6">
                  {/* Module header */}
                  <div>
                    <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-brand-tint text-brand-primary text-xs font-bold font-mono mb-2">
                      <span>MODULE 0{selectedModule + 1} OF 0{modules.length}</span>
                    </div>
                    <h3 className="heading-3 text-brand-navy leading-snug">
                      {currentModule.title.replace(/^Module \d+:\s*/i, "")}
                    </h3>
                  </div>

                  {/* 3 to 5 Topics as short bullets (each under 8 words) */}
                  <div>
                    <span className="caption-4 uppercase font-bold text-neutral-400 tracking-wider block mb-2.5">
                      Core Syllabus Topics
                    </span>
                    <ul className="grid grid-cols-1 gap-2.5">
                      {currentModule.topics.map((topic, tIdx) => (
                        <li key={tIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-neutral-800">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tools used as chips */}
                  {currentModule.tools && currentModule.tools.length > 0 && (
                    <div>
                      <span className="caption-4 uppercase font-bold text-neutral-400 tracking-wider block mb-2">
                        Tool Stack
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {currentModule.tools.map((tool, toolIdx) => (
                          <span
                            key={toolIdx}
                            className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-surface-subtle border border-line text-brand-navy"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* One line outcome: "You will be able to ..." */}
                  <div className="p-4 rounded-xl bg-brand-tint border border-brand-primary/20">
                    <span className="caption-4 uppercase font-bold text-brand-primary block mb-1">
                      Practical Capability
                    </span>
                    <p className="body-4 text-brand-navy font-medium">
                      You will be able to {currentModule.miniOutcome.replace(/^[A-Z][a-z]+ /, (w) => w.toLowerCase())}
                    </p>
                  </div>
                </div>
              )}

              {/* Panel Footer */}
              <div className="pt-4 border-t border-line flex items-center justify-between text-xs text-neutral-500">
                <span>Module {selectedModule + 1} of {modules.length}</span>
                <Link
                  href={`/book-demo?course=${encodeURIComponent(program.slug)}`}
                  className="font-bold text-brand-primary hover:underline flex items-center gap-1"
                >
                  <span>Attend live module preview</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Compact Accordion (< 768px): One module open at a time */}
          <div className="md:hidden space-y-3">
            {modules.map((m, idx) => {
              const isOpen = mobileOpenModule === idx;
              return (
                <div key={idx} className="rounded-2xl border border-line bg-surface-light overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileOpenModule(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-4 text-left flex items-center justify-between gap-3 font-bold text-xs text-brand-navy"
                  >
                    <div className="flex items-center gap-2 min-w-0 pr-2">
                      <span className="px-1.5 py-0.5 rounded bg-brand-navy text-white font-mono text-[10px]">
                        0{idx + 1}
                      </span>
                      <span className="truncate">{m.title.replace(/^Module \d+:\s*/i, "")}</span>
                    </div>
                    <span className="text-neutral-400 font-mono text-sm shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="p-4 pt-1 border-t border-line/60 bg-surface-subtle space-y-3">
                      <div>
                        <span className="caption-5 font-bold uppercase text-neutral-400 block mb-1.5">
                          Topics
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {m.topics.map((t, tIdx) => (
                            <span key={tIdx} className="px-2 py-0.5 rounded text-[11px] bg-white border border-line text-neutral-800">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {m.tools && m.tools.length > 0 && (
                        <div>
                          <span className="caption-5 font-bold uppercase text-neutral-400 block mb-1">
                            Tools
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {m.tools.map((tool, toolIdx) => (
                              <span key={toolIdx} className="px-2 py-0.5 rounded text-[10px] font-mono bg-brand-tint text-brand-primary">
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <p className="caption-2 text-brand-navy font-medium pt-1">
                        <strong>Outcome:</strong> {m.miniOutcome}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Tools Section */}
      {detail.toolsDetailed && detail.toolsDetailed.length > 0 && (
        <section aria-label="Tool stacks and software covered" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
          <div className="mb-10">
            <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-1">
              Production Stack
            </span>
            <h2 className="heading-3 text-brand-navy">
              Tools and environments you will master
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {detail.toolsDetailed.map((tool, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl border border-line bg-surface-light hover:border-brand-primary/40 transition-colors shadow-xs"
              >
                <span className="font-mono text-sm font-bold text-brand-navy block mb-1.5">
                  {tool.name}
                </span>
                <p className="caption-2 text-neutral-600 leading-relaxed">
                  {tool.purpose}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Capstone Projects Section */}
      {detail.projects && detail.projects.length > 0 && (
        <section aria-label="Practical capstone projects" className="py-16 px-4 sm:px-6 bg-surface-subtle border-t border-line">
          <div className="max-w-7xl mx-auto">
            <div className="mb-10">
              <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-1">
                Portfolio Engineering
              </span>
              <h2 className="heading-3 text-brand-navy">
                Production capstone projects
              </h2>
              <p className="caption-2 text-neutral-600 mt-1">
                Real world architectures you will build, test, and defend during technical interviews.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {detail.projects.map((proj, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <span className="caption-4 uppercase font-bold text-brand-primary block mb-1">
                      Capstone 0{idx + 1}
                    </span>
                    <h3 className="title-4 font-bold text-brand-navy mb-2">
                      {proj.title}
                    </h3>
                    <p className="body-4 text-neutral-600 mb-4 leading-relaxed">
                      {proj.brief}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-line/60">
                    <span className="caption-5 uppercase font-bold text-neutral-400 block mb-1.5">
                      Tech Stack:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techStack.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-brand-tint text-brand-navy"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Plan Choice with this Program's Own Smart and Advance Fees */}
      <section aria-label="Tuition plans for this program" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-1">
            Tuition Investment
          </span>
          <h2 className="heading-2 text-brand-navy">
            Choose your learning format
          </h2>
          <p className="caption-2 text-neutral-600 mt-1">
            Transparent tuition fees with monthly EMI options for {program.name}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Smart Learning Card */}
          <div className="p-8 rounded-2xl bg-surface-light border border-line shadow-sm flex flex-col justify-between">
            <div>
              <span className="caption-4 uppercase font-bold text-neutral-500 block mb-1">Format 01</span>
              <h3 className="title-2 font-bold text-brand-navy mb-2">Smart Learning</h3>
              <div className="mb-5">
                <span className="text-3xl font-bold font-mono text-brand-navy">{program.smartFee}</span>
                <span className="caption-4 text-emerald-700 font-semibold block mt-0.5">Flexible EMI available</span>
              </div>

              <ul className="space-y-2.5 text-xs text-neutral-700 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Live mentor led cohort sessions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>1 year LMS revision video access</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Capstone project code reviews</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>3 industry verified certificates</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Mock technical interviews & ATS resume tuning</span>
                </li>
              </ul>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(program.slug)}&plan=smart`}
              className="button-md btn-navy w-full text-center block font-bold"
            >
              Enroll in Smart Learning
            </Link>
          </div>

          {/* Advance Learning Card */}
          <div className="p-8 rounded-2xl bg-surface-light border-2 border-brand-primary shadow-xl flex flex-col justify-between relative">
            <span className="absolute -top-3.5 left-6 px-3 py-1 rounded-full bg-brand-accent text-brand-navy font-bold text-[11px] shadow">
              Placement Recommended
            </span>

            <div>
              <span className="caption-4 uppercase font-bold text-brand-primary block mb-1">Format 02</span>
              <h3 className="title-2 font-bold text-brand-navy mb-2">Advance Learning</h3>
              <div className="mb-5">
                <span className="text-3xl font-bold font-mono text-brand-primary">{program.advanceFee}</span>
                <span className="caption-4 text-emerald-700 font-semibold block mt-0.5">EMI available · 3 Guaranteed Interviews</span>
              </div>

              <ul className="space-y-2.5 text-xs text-neutral-700 mb-8">
                <li className="flex items-center gap-2 font-semibold text-brand-navy">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Everything in Smart Learning included</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Live interactive doubt rooms & class notes</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Recorded session archive download</span>
                </li>
                <li className="flex items-center gap-2 text-brand-navy font-bold">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% placement support with 3 guaranteed interviews</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircleIcon className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Lifetime alumni network and master classes</span>
                </li>
              </ul>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(program.slug)}&plan=advance`}
              className="button-md btn-sun w-full text-center block font-bold"
            >
              Enroll in Advance Learning
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Short FAQ (4 Questions) */}
      <section aria-label="Course frequently asked questions" className="py-16 px-4 sm:px-6 bg-surface-subtle border-t border-line">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-1">
              Course Questions
            </span>
            <h2 className="heading-3 text-brand-navy">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs4.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="rounded-2xl bg-white border border-line overflow-hidden shadow-xs">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-brand-navy hover:text-brand-primary transition-colors focus:outline-none"
                  >
                    <span>{item.question}</span>
                    <span className="w-6 h-6 rounded-full bg-surface-subtle flex items-center justify-center text-xs font-mono shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-neutral-600 border-t border-line/60 leading-relaxed body-4">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Related Programs (3 Cards) */}
      {related3.length > 0 && (
        <section aria-label="Related technical programs" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto border-t border-line">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-1">
                Explore More
              </span>
              <h2 className="heading-3 text-brand-navy">
                Related programs in {program.track}
              </h2>
            </div>
            <Link
              href="/courses"
              className="caption-2 font-bold text-brand-primary hover:underline flex items-center gap-1"
            >
              <span>View full catalog</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related3.map((rel) => (
              <div
                key={rel.slug}
                className="p-5 rounded-2xl border border-line bg-surface-light flex flex-col justify-between shadow-xs hover:border-brand-primary/40 transition-colors"
              >
                <div>
                  <span className="caption-4 uppercase font-bold text-brand-primary block mb-1">
                    {rel.track}
                  </span>
                  <h3 className="title-4 font-bold text-brand-navy mb-2">
                    <Link href={`/courses/${rel.slug}`} className="hover:text-brand-primary transition-colors">
                      {rel.name}
                    </Link>
                  </h3>
                  <p className="caption-2 text-neutral-500 line-clamp-2 mb-4">
                    {rel.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-line/60 flex items-center justify-between">
                  <div>
                    <span className="caption-5 text-neutral-400 block">From</span>
                    <span className="font-mono text-sm font-bold text-brand-navy">{rel.smartFee}</span>
                  </div>
                  <Link
                    href={`/courses/${rel.slug}`}
                    className="button-sm btn-navy font-bold"
                  >
                    View course
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 9. Syllabus Download Modal (Triggered by download link) */}
      {syllabusModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-navy/60 backdrop-blur-xs">
          <div className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-line">
            <button
              onClick={() => setSyllabusModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-neutral-400 hover:text-brand-navy rounded-full hover:bg-surface-subtle"
              aria-label="Close modal"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
              Brochure & Curriculum
            </span>
            <h3 className="title-2 font-bold text-brand-navy mb-2">
              Download {program.name} Syllabus
            </h3>
            <p className="caption-2 text-neutral-600 mb-6 leading-relaxed">
              Enter your WhatsApp number to receive the comprehensive module breakdown and lab schedule immediately.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(`Syllabus for ${program.name} has been dispatched.`);
                setSyllabusModalOpen(false);
              }}
              className="space-y-4"
            >
              <div>
                <label className="caption-4 font-bold text-brand-navy block mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your full name"
                  className="w-full bg-surface-subtle border border-line rounded-xl px-3.5 py-2 text-xs text-brand-navy focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="caption-4 font-bold text-brand-navy block mb-1">
                  WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10 digit mobile number"
                  className="w-full bg-surface-subtle border border-line rounded-xl px-3.5 py-2 text-xs font-mono text-brand-navy focus:outline-none focus:border-brand-primary"
                />
              </div>

              <button
                type="submit"
                className="w-full button-md btn-sun font-bold"
              >
                Send Syllabus PDF Now
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
