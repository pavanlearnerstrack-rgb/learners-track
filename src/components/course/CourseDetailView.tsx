"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle,
  ArrowRight,
  Clock,
  GraduationCap,
  Briefcase,
} from "@phosphor-icons/react";
import { Program, trackBadgeColors } from "@/lib/programs";
import { CourseDetailContent } from "@/content/programs/types";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import MobileStickyBar from "@/components/MobileStickyBar";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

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
  const [selectedModule, setSelectedModule] = useState(0);
  const moduleListRef = useRef<HTMLDivElement>(null);

  const modules = detail.curriculum || [];
  const currentModule = modules[selectedModule] || modules[0];
  const outcomes5 = (detail.outcomes || []).slice(0, 5);
  const faqs4 = (detail.faq || []).slice(0, 4);
  const related3 = (relatedPrograms || []).slice(0, 3);
  const trackStyle = trackBadgeColors[program.track] || trackBadgeColors.Development;

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (index + 1) % modules.length;
      setSelectedModule(next);
      moduleListRef.current?.querySelectorAll("button")?.[next]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (index - 1 + modules.length) % modules.length;
      setSelectedModule(prev);
      moduleListRef.current?.querySelectorAll("button")?.[prev]?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedModule(index);
    }
  };

  return (
    <div className="bg-white text-[#101B35] pb-20 md:pb-0">
      {/* 1. Editorial Hero */}
      <section
        aria-label={`${program.name} program overview`}
        className="py-12 sm:py-16 px-4 sm:px-6 bg-white border-b border-[#E6EAF1]"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-[#596579] flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-[#101B35]">Home</Link>
              <span>/</span>
              <Link href="/courses?type=short" className="hover:text-[#101B35]">Programs</Link>
              <span>/</span>
              <span className="text-[#2855C5] font-semibold">{program.name}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  "px-3 py-1 rounded-md text-xs font-semibold uppercase tracking-wider border",
                  trackStyle.bg,
                  trackStyle.text,
                  trackStyle.border
                )}
              >
                {program.track} Track
              </span>
              {program.popular && (
                <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-[#EEF2FA] border border-[#DCE4F5] text-[#2855C5]">
                  Popular
                </span>
              )}
            </div>

            <h1 className="heading-1 text-[#101B35]">{program.name}</h1>

            <p className="body-2 text-[#596579] max-w-xl">
              {detail.oneSentenceOutcome || program.description}
            </p>

            {/* Key Facts */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 tabular-nums">
              <div className="p-3.5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
                <span className="text-[10px] uppercase text-[#596579] font-semibold block">Duration</span>
                <span className="text-xs sm:text-sm font-semibold text-[#101B35] inline-flex items-center gap-1 mt-0.5">
                  <Clock size={14} weight="bold" className="text-[#2855C5]" />
                  {program.duration}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
                <span className="text-[10px] uppercase text-[#596579] font-semibold block">Live Hours</span>
                <span className="text-xs sm:text-sm font-semibold text-[#101B35] mt-0.5 block">
                  {program.liveHours}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
                <span className="text-[10px] uppercase text-[#596579] font-semibold block">Smart Fee</span>
                <span className="text-xs sm:text-sm font-bold text-[#101B35] mt-0.5 block">
                  {program.smartFee}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#EEF2FA] border border-[#DCE4F5]">
                <span className="text-[10px] uppercase text-[#2855C5] font-semibold block">Advance Fee</span>
                <span className="text-xs sm:text-sm font-bold text-[#2855C5] mt-0.5 block">
                  {program.advanceFee}
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href={`/book-demo?course=${encodeURIComponent(program.slug)}`}
                className="btn-primary min-h-[48px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
              >
                <span>Book a free demo class</span>
                <ArrowRight size={16} weight="bold" />
              </Link>

              <a
                href="#curriculum"
                className="btn-secondary min-h-[48px] px-5 py-3 text-xs sm:text-sm inline-flex items-center justify-center"
              >
                Inspect {modules.length} module curriculum
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="editorial-card p-3">
              <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-[#F6F8FC]">
                <Image
                  src={courseImage}
                  alt={`${program.name} program visual`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
              <div className="pt-3 px-2 pb-1 flex items-center justify-between text-xs text-[#596579]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#101B35]">
                  <GraduationCap size={14} weight="bold" className="text-[#2855C5]" />
                  3 Verified Certificates
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-[#101B35]">
                  <Briefcase size={14} weight="bold" className="text-[#2855C5]" />
                  1 Year LMS Access
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Overview & Outcomes */}
      <section aria-label="Program scope and outcomes" className="py-16 px-4 sm:px-6 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <EyebrowTag>Candidate Profile</EyebrowTag>
              <h2 className="heading-3 text-[#101B35] mt-3">Who this program is built for</h2>
            </div>

            <ul className="space-y-3">
              {(detail.whoIsThisFor || []).map((target, idx) => (
                <li key={idx} className="editorial-card p-4 flex items-start gap-3">
                  <CheckCircle size={18} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
                  <span className="body-4 text-[#101B35]">{target}</span>
                </li>
              ))}
            </ul>

            {detail.prerequisites && (
              <div className="p-5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2855C5] block mb-1">
                  Prerequisites
                </span>
                <p className="body-4 text-[#596579]">{detail.prerequisites}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-5">
            <div>
              <EyebrowTag>Job Ready Capabilities</EyebrowTag>
              <h2 className="heading-3 text-[#101B35] mt-3">5 concrete career outcomes</h2>
            </div>

            <div className="space-y-3">
              {outcomes5.map((outcome, idx) => (
                <div key={idx} className="editorial-card p-4 flex items-start gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-[#2855C5] text-white text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    {idx + 1}
                  </span>
                  <p className="body-4 text-[#101B35]">{outcome}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Two-Part Curriculum */}
      <section
        id="curriculum"
        aria-label="Two part interactive curriculum"
        className="py-16 px-4 sm:px-6 bg-[#F6F8FC] border-y border-[#E6EAF1]"
      >
        <div className="max-w-[1200px] mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <EyebrowTag>Structured Syllabus</EyebrowTag>
              <h2 className="heading-2 text-[#101B35]">Program curriculum ({modules.length} modules)</h2>
              <p className="text-xs sm:text-sm text-[#596579]">
                Select any module to inspect syllabus topics, tool stacks, and practical deliverables.
              </p>
            </div>
            <a
              href="#enquiry-form"
              className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1.5 min-h-[40px]"
            >
              <span>Request syllabus via WhatsApp</span>
              <ArrowRight size={14} weight="bold" />
            </a>
          </div>

          {/* Desktop Fixed-Height Two-Part Curriculum */}
          <div className="hidden md:grid md:grid-cols-12 rounded-2xl border border-[#E6EAF1] bg-white shadow-xs overflow-hidden h-[520px]">
            <div
              ref={moduleListRef}
              role="tablist"
              aria-label="Curriculum modules"
              className="md:col-span-5 border-r border-[#E6EAF1] bg-[#F6F8FC] overflow-y-auto p-3 space-y-1.5"
            >
              {modules.map((m, idx) => {
                const isSelected = selectedModule === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    role="tab"
                    id={`module-tab-${idx}`}
                    aria-selected={isSelected}
                    aria-controls={`module-panel-${idx}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setSelectedModule(idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className={cn(
                      "w-full px-3.5 py-3 rounded-xl text-left transition-colors flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2855C5]",
                      isSelected
                        ? "bg-[#101B35] text-white"
                        : "bg-white hover:bg-[#EEF2FA] text-[#101B35] border border-[#E6EAF1]"
                    )}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className={cn(
                            "text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded tabular-nums",
                            isSelected ? "bg-white/20 text-white" : "bg-[#EEF2FA] text-[#2855C5]"
                          )}
                        >
                          M0{idx + 1}
                        </span>
                        <span className={cn("text-[10px] tabular-nums", isSelected ? "text-[#CBD7F2]" : "text-[#596579]")}>
                          {m.topics.length} topics
                        </span>
                      </div>
                      <p className="text-xs font-semibold truncate">
                        {m.title.replace(/^Module \d+:\s*/i, "")}
                      </p>
                    </div>
                    <ArrowRight size={13} weight="bold" className="shrink-0" />
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`module-panel-${selectedModule}`}
              aria-labelledby={`module-tab-${selectedModule}`}
              className="md:col-span-7 p-7 flex flex-col justify-between overflow-y-auto bg-white h-full"
            >
              {currentModule && (
                <div className="space-y-5">
                  <div>
                    <span className="inline-flex px-2.5 py-1 rounded-md bg-[#EEF2FA] text-[#2855C5] text-[11px] font-semibold mb-2">
                      MODULE 0{selectedModule + 1} OF 0{modules.length}
                    </span>
                    <h3 className="title-1 text-[#101B35]">
                      {currentModule.title.replace(/^Module \d+:\s*/i, "")}
                    </h3>
                  </div>

                  <div>
                    <span className="text-[11px] uppercase font-semibold text-[#596579] tracking-wider block mb-2.5">
                      Core Syllabus Topics
                    </span>
                    <ul className="space-y-2">
                      {currentModule.topics.map((topic, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#101B35]">
                          <CheckCircle size={15} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {currentModule.tools && currentModule.tools.length > 0 && (
                    <div>
                      <span className="text-[11px] uppercase font-semibold text-[#596579] tracking-wider block mb-2">
                        Tools Used
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentModule.tools.map((tool, toolIdx) => (
                          <span
                            key={toolIdx}
                            className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#F6F8FC] border border-[#E6EAF1] text-[#101B35]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-4 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
                    <span className="text-[10px] uppercase font-semibold text-[#2855C5] block mb-1">
                      Practical Outcome
                    </span>
                    <p className="text-xs text-[#101B35] font-medium">
                      You will be able to {currentModule.miniOutcome.replace(/^[A-Z][a-z]+ /, (w) => w.toLowerCase())}
                    </p>
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-[#E6EAF1] flex items-center justify-between text-xs text-[#596579]">
                <span>Module {selectedModule + 1} of {modules.length}</span>
                <Link
                  href={`/book-demo?course=${encodeURIComponent(program.slug)}`}
                  className="font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1"
                >
                  <span>Attend live module preview</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Compact Accordion */}
          <div className="md:hidden">
            <Accordion defaultValue={[0]} className="space-y-2.5">
              {modules.map((m, idx) => (
                <AccordionItem
                  key={idx}
                  value={idx}
                  className="rounded-xl bg-white border border-[#E6EAF1] px-4"
                >
                  <AccordionTrigger className="py-3.5 text-left hover:no-underline min-h-[48px]">
                    <div className="flex items-center gap-2.5 pr-2">
                      <span className="px-2 py-0.5 rounded bg-[#EEF2FA] text-[#2855C5] font-semibold text-[10px] shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-semibold text-[#101B35] leading-snug">
                        {m.title.replace(/^Module \d+:\s*/i, "")}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-2 border-t border-[#E6EAF1] space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {m.topics.map((t, tIdx) => (
                        <span key={tIdx} className="px-2.5 py-1 rounded-md text-[11px] bg-[#F6F8FC] border border-[#E6EAF1] text-[#101B35]">
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-[#2855C5] font-medium">
                      Outcome: {m.miniOutcome}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* 4. Tools & Environments */}
      {detail.toolsDetailed && detail.toolsDetailed.length > 0 && (
        <section aria-label="Tool stacks covered" className="py-16 px-4 sm:px-6 max-w-[1200px] mx-auto space-y-8">
          <div className="space-y-2">
            <EyebrowTag>Production Stack</EyebrowTag>
            <h2 className="heading-3 text-[#101B35]">Tools and environments mastered</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {detail.toolsDetailed.map((tool, idx) => (
              <div key={idx} className="editorial-card p-5 space-y-1.5">
                <span className="text-sm font-semibold text-[#2855C5] block">
                  {tool.name}
                </span>
                <p className="text-xs text-[#596579] leading-relaxed">
                  {tool.purpose}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Capstone Projects */}
      {detail.projects && detail.projects.length > 0 && (
        <section aria-label="Practical capstone projects" className="py-16 px-4 sm:px-6 bg-[#F6F8FC] border-y border-[#E6EAF1]">
          <div className="max-w-[1200px] mx-auto space-y-8">
            <div className="space-y-2">
              <EyebrowTag>Portfolio Engineering</EyebrowTag>
              <h2 className="heading-3 text-[#101B35]">Production capstone projects</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {detail.projects.map((proj, idx) => (
                <div key={idx} className="editorial-card p-6 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[11px] uppercase font-semibold text-[#2855C5] block mb-1">
                      Capstone 0{idx + 1}
                    </span>
                    <h3 className="title-4 text-[#101B35] mb-2">{proj.title}</h3>
                    <p className="body-4 text-[#596579]">{proj.brief}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E6EAF1] flex flex-wrap gap-1.5">
                    {proj.techStack.map((tech, techIdx) => (
                      <span key={techIdx} className="px-2 py-0.5 rounded bg-[#F6F8FC] border border-[#E6EAF1] text-[10px] font-medium text-[#101B35]">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Tuition Format Choice */}
      <section aria-label="Tuition plans for this program" className="py-16 px-4 sm:px-6 max-w-5xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <EyebrowTag>Tuition Investment</EyebrowTag>
          <h2 className="heading-2 text-[#101B35]">Choose your format</h2>
          <p className="text-xs sm:text-sm text-[#596579]">
            Transparent one time pricing for {program.name} with EMI available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="editorial-card p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs uppercase font-semibold text-[#596579] block">Smart Learning</span>
              <div>
                <span className="text-3xl font-bold tabular-nums text-[#101B35]">{program.smartFee}</span>
                <span className="text-xs text-[#0F6E4E] font-semibold block mt-1">EMI available</span>
              </div>
              <ul className="space-y-2.5 text-xs text-[#101B35]">
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#0F6E4E] shrink-0" />
                  <span>Live mentor led cohort sessions</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#0F6E4E] shrink-0" />
                  <span>1 year LMS revision video access</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#0F6E4E] shrink-0" />
                  <span>3 industry verified certificates</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#0F6E4E] shrink-0" />
                  <span>Mock technical interviews &amp; ATS resume prep</span>
                </li>
              </ul>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(program.slug)}&plan=smart`}
              className="btn-secondary min-h-[46px] w-full text-xs inline-flex items-center justify-center"
            >
              Book demo for Smart ({program.smartFee})
            </Link>
          </div>

          <div className="rounded-xl bg-white border-2 border-[#2855C5] shadow-[0_12px_30px_-12px_rgba(40,85,197,0.2)] p-7 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <span className="text-xs uppercase font-semibold text-[#2855C5] block">
                Advance Learning · Recommended
              </span>
              <div>
                <span className="text-3xl font-bold tabular-nums text-[#2855C5]">{program.advanceFee}</span>
                <span className="text-xs text-[#0F6E4E] font-semibold block mt-1">EMI available</span>
              </div>
              <ul className="space-y-2.5 text-xs text-[#101B35]">
                <li className="flex items-center gap-2 font-semibold">
                  <CheckCircle size={15} weight="fill" className="text-[#2855C5] shrink-0" />
                  <span>Everything in Smart Learning included</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#2855C5] shrink-0" />
                  <span>Live interactive doubt rooms &amp; session downloads</span>
                </li>
                <li className="flex items-center gap-2 font-semibold">
                  <CheckCircle size={15} weight="fill" className="text-[#2855C5] shrink-0" />
                  <span>100% placement support with 3 guaranteed interviews</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#2855C5] shrink-0" />
                  <span>Lifetime alumni network &amp; master classes</span>
                </li>
              </ul>
            </div>

            <Link
              href={`/book-demo?course=${encodeURIComponent(program.slug)}&plan=advance`}
              className="btn-primary min-h-[46px] w-full text-xs inline-flex items-center justify-center"
            >
              Book demo for Advance ({program.advanceFee})
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FAQ + Enquiry Form */}
      <section
        id="enquiry-form"
        aria-label={`FAQ and enquiry for ${program.name}`}
        className="py-16 px-4 sm:px-6 bg-[#F6F8FC] border-t border-[#E6EAF1]"
      >
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <EyebrowTag>Course Questions</EyebrowTag>
            <h2 className="heading-3 text-[#101B35]">Frequently asked questions</h2>
            <Accordion defaultValue={[0]} className="space-y-3">
              {faqs4.map((item, idx) => (
                <AccordionItem
                  key={idx}
                  value={idx}
                  className="rounded-xl bg-white border border-[#E6EAF1] px-5"
                >
                  <AccordionTrigger className="py-4 text-sm font-semibold text-[#101B35] hover:text-[#2855C5] hover:no-underline text-left">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm text-[#596579] border-t border-[#E6EAF1]">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              variant="paper"
              defaultProgramSlug={program.slug}
              source="course-enquiry"
              heading={`Request syllabus & demo for ${program.name}`}
              subheading="Submit via WhatsApp directly with our admissions desk for schedule, tools, and fee details."
            />
          </div>
        </div>
      </section>

      {/* 8. Related Programs */}
      {related3.length > 0 && (
        <section className="py-16 px-4 sm:px-6 max-w-[1200px] mx-auto space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="heading-3 text-[#101B35]">Related programs in {program.track}</h2>
            <Link href="/courses" className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1">
              <span>Full 47 catalog</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related3.map((rel) => (
              <Link
                key={rel.slug}
                href={`/courses/${rel.slug}`}
                className="editorial-card p-5 flex flex-col justify-between gap-4 group"
              >
                <div>
                  <span className="text-[11px] uppercase font-semibold text-[#2855C5] block mb-1">
                    {rel.track}
                  </span>
                  <h3 className="title-4 text-[#101B35] group-hover:text-[#2855C5] transition-colors">
                    {rel.name}
                  </h3>
                  <p className="text-xs text-[#596579] line-clamp-2 mt-1.5">{rel.description}</p>
                </div>
                <div className="pt-3 border-t border-[#E6EAF1] flex items-center justify-between text-xs tabular-nums">
                  <span className="font-bold text-[#101B35]">{rel.smartFee}</span>
                  <span className="text-[#2855C5] font-semibold inline-flex items-center gap-1">
                    <span>View course</span>
                    <ArrowRight size={12} weight="bold" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <MobileStickyBar
        title={program.name}
        priceLabel={`Smart ${program.smartFee} · Advance ${program.advanceFee}`}
        ctaLabel="Book free demo"
        ctaHref={`/book-demo?course=${encodeURIComponent(program.slug)}`}
      />
    </div>
  );
}
