"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Program } from "@/lib/programs";
import { CourseDetailContent } from "@/content/programs/types";
import {
  CheckCircleIcon,
  ArrowRightIcon,
  StarIcon,
  GraduationCapIcon,
  ShieldCheckIcon,
  ClockIcon,
  BriefcaseIcon,
  CloseIcon,
} from "@/components/Icons";
import SpotlightCard from "@/components/ui/SpotlightCard";

interface CourseDetailViewProps {
  program: Program;
  detail: CourseDetailContent;
  relatedPrograms: Program[];
  courseImage: string;
}

const deliverablesMatrix = [
  { feature: "Live mentor led sessions", smart: true, advance: true },
  { feature: "LMS access duration", smart: "1 year access", advance: "1 year access" },
  { feature: "Capstone project reviews", smart: true, advance: true },
  { feature: "Industry verified certificates", smart: "3 certificates", advance: "3 certificates" },
  { feature: "Industry skills & tools mastery", smart: true, advance: true },
  { feature: "Credential stacks & verification", smart: true, advance: true },
  { feature: "Globally recognised credentials", smart: true, advance: true },
  { feature: "Mock technical interviews", smart: true, advance: true },
  { feature: "ATS friendly resume design", smart: true, advance: true },
  { feature: "LinkedIn profile strategy", smart: true, advance: true },
  { feature: "Soft skills & communication coaching", smart: true, advance: true },
  // Exclusive to Advance Learning
  { feature: "Interactive live doubt rooms", smart: false, advance: true },
  { feature: "Class notes & recorded session archive", smart: false, advance: true },
  { feature: "100% dedicated placement support", smart: false, advance: true },
  { feature: "Guaranteed recruiter interview drives", smart: false, advance: "3 guaranteed interviews" },
  { feature: "Lifetime community & masterclass access", smart: false, advance: true },
];

export default function CourseDetailView({
  program,
  detail,
  relatedPrograms,
  courseImage,
}: CourseDetailViewProps) {
  const [openModuleIndex, setOpenModuleIndex] = useState<number | null>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [syllabusModalOpen, setSyllabusModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 480) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleModule = (index: number) => {
    setOpenModuleIndex(openModuleIndex === index ? null : index);
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="relative">
      {/* 2. Sticky Enrol Bar after Hero */}
      {showStickyBar && (
        <div className="fixed top-0 left-0 right-0 z-40 bg-brand-navy/95 backdrop-blur-md border-b border-brand-primary/40 py-3 px-4 sm:px-6 shadow-xl transition-all duration-300 animate-in fade-in slide-in-from-top-4">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-accent shrink-0" />
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-white truncate">{program.name}</p>
                <div className="flex items-center gap-2 text-[11px] font-mono text-neutral-300">
                  <span>Smart: {program.smartFee}</span>
                  <span className="text-neutral-500">•</span>
                  <span className="text-brand-accent">Advance: {program.advanceFee}</span>
                  <span className="hidden md:inline text-[10px] text-emerald-400 font-sans font-semibold">(EMI available)</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href={`/book-demo?course=${encodeURIComponent(program.slug)}`}
                className="btn-sun text-xs sm:text-sm py-2 px-4 sm:px-5 font-bold whitespace-nowrap"
              >
                Book a free demo class
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 1. Hero Section */}
      <section className="bg-brand-navy text-white pt-32 pb-20 px-4 sm:px-6 relative overflow-hidden">
        {/* Subtle grid pattern background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#111C4E_1px,transparent_1px),linear-gradient(to_bottom,#111C4E_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
            <span>/</span>
            <span className="text-brand-accent truncate">{program.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-brand-accent border border-white/20">
                  {program.track} Track
                </span>
                {program.popular && (
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-accent text-brand-navy shadow-sm">
                    Most Popular
                  </span>
                )}
                <span className="caption-3 text-neutral-300">
                  Mentor Led • 1 Year LMS Access
                </span>
              </div>

              <h1 className="heading-1 leading-tight hero-text-gradient">
                {program.name}
              </h1>

              <p className="body-1 text-neutral-200 leading-relaxed text-pretty">
                {detail.oneSentenceOutcome}
              </p>

              {/* Key Facts Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/15 max-w-2xl">
                <div>
                  <span className="caption-3 uppercase text-neutral-400 block font-medium">Duration</span>
                  <p className="font-mono text-lg font-bold text-white mt-0.5">{program.duration}</p>
                </div>
                <div>
                  <span className="caption-3 uppercase text-neutral-400 block font-medium">Live Instruction</span>
                  <p className="font-mono text-lg font-bold text-white mt-0.5">{program.liveHours}</p>
                </div>
                <div>
                  <span className="caption-3 uppercase text-neutral-400 block font-medium">Smart Plan</span>
                  <p className="font-mono text-lg font-bold text-brand-accent mt-0.5">{program.smartFee}</p>
                </div>
                <div>
                  <span className="caption-3 uppercase text-neutral-400 block font-medium">Advance Plan</span>
                  <p className="font-mono text-lg font-bold text-white mt-0.5">{program.advanceFee}</p>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
                <Link
                  href={`/book-demo?course=${encodeURIComponent(program.slug)}`}
                  className="btn-sun flex items-center gap-2 py-3.5 px-6 font-bold text-sm shadow-xl"
                >
                  <span>Book a free demo class</span>
                  <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
                </Link>

                <Link
                  href="/plans"
                  className="caption-2 font-medium text-neutral-300 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors py-2"
                >
                  Compare Smart vs Advance plans
                </Link>

                <button
                  onClick={() => setSyllabusModalOpen(true)}
                  className="caption-2 text-brand-accent hover:underline py-2 ml-auto sm:ml-0 cursor-pointer"
                >
                  Download syllabus
                </button>
              </div>
            </div>

            {/* Hero Right Visual with 3D Tilt */}
            <div className="lg:col-span-5 relative">
              <SpotlightCard className="p-2 bg-white/5 border border-white/20 shadow-2xl backdrop-blur-sm">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-brand-navy/60">
                  <Image
                    src={courseImage}
                    alt={`${program.name} curriculum visual preview`}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/85 via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="font-semibold bg-brand-navy/80 px-2.5 py-1 rounded backdrop-blur-md">
                      {program.toolsSummary}
                    </span>
                    <span className="font-mono bg-brand-accent/90 text-brand-navy px-2.5 py-1 rounded font-bold">
                      EMI Available
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Overview: Who this is for, Prerequisites, Outcomes */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Target Learners & Prerequisites */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl bg-surface-light border border-line shadow-sm">
              <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
                Candidate Profile
              </span>
              <h2 className="heading-3 text-brand-navy mb-4">Who this program is for</h2>
              <ul className="space-y-4">
                {detail.whoIsThisFor.map((target, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-neutral-700">
                    <span className="w-5 h-5 rounded-full bg-brand-navy/5 text-brand-primary font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{target}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-brand-tint border border-brand-navy/10">
              <span className="caption-3 uppercase font-bold text-brand-navy tracking-wider block mb-2">
                Prerequisites & Eligibility
              </span>
              <p className="body-2 text-neutral-700 leading-relaxed font-medium">
                {detail.prerequisites}
              </p>
            </div>
          </div>

          {/* Right Column: Concrete Learning Outcomes */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-surface-light border border-line shadow-sm h-full">
              <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
                Technical Milestones
              </span>
              <h2 className="heading-2 text-brand-navy mb-6">What you will be able to do</h2>
              <div className="space-y-4">
                {detail.outcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-surface-subtle border border-line/70">
                    <CheckCircleIcon className="w-5 h-5 text-brand-primary shrink-0 mt-0.5" />
                    <p className="text-sm font-medium text-neutral-800 leading-relaxed">{outcome}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Curriculum: Module by Module Accordion with Timeline */}
      <section className="py-20 bg-surface-light border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
              Syllabus Breakdown
            </span>
            <h2 className="heading-2 text-brand-navy">
              Comprehensive module by module curriculum
            </h2>
            <p className="body-2 text-neutral-600 mt-2">
              Structured progressive learning from core theoretical fundamentals through production architectures.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl">
            {detail.curriculum.map((mod, idx) => {
              const isOpen = openModuleIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen ? "border-brand-primary bg-surface-subtle shadow-sm" : "border-line bg-white hover:border-brand-primary/40"
                  }`}
                >
                  <button
                    onClick={() => toggleModule(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-sm font-bold text-brand-primary w-8 h-8 rounded-lg bg-brand-navy/5 flex items-center justify-center shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="heading-4 text-brand-navy font-bold text-base sm:text-lg">
                        {mod.title}
                      </h3>
                    </div>
                    <span className="text-brand-primary text-xl font-bold shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-line/60 space-y-4 text-sm text-neutral-700 animate-in fade-in duration-200">
                      <div>
                        <h4 className="caption-3 uppercase font-bold text-neutral-500 mb-2">Topics Covered</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {mod.topics.map((t, tIdx) => (
                            <div key={tIdx} className="flex items-center gap-2">
                              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                              <span className="text-xs font-medium text-neutral-800">{t}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-line/60">
                        <div className="flex items-center gap-2">
                          <span className="caption-3 uppercase text-neutral-500 font-semibold">Tools:</span>
                          {mod.tools.map((tl) => (
                            <span key={tl} className="px-2 py-0.5 rounded text-[11px] font-semibold bg-white border border-line text-brand-navy">
                              {tl}
                            </span>
                          ))}
                        </div>
                        <div className="text-xs text-brand-primary font-semibold">
                          Outcome: {mod.miniOutcome}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Tools & Technologies */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl mb-12">
          <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
            Tool Stack
          </span>
          <h2 className="heading-2 text-brand-navy">Technologies and tools you will master</h2>
          <p className="body-2 text-neutral-600 mt-2">
            Every tool is integrated directly into live coding exercises and capstone repositories.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {detail.toolsDetailed.map((tool, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm hover:border-brand-primary/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-brand-navy text-brand-accent flex items-center justify-center font-bold text-sm mb-4 font-mono">
                {tool.name.slice(0, 2).toUpperCase()}
              </div>
              <h3 className="heading-4 text-brand-navy text-base font-bold mb-1.5">{tool.name}</h3>
              <p className="caption-2 text-neutral-600 leading-relaxed">{tool.purpose}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Projects and Capstones */}
      <section className="py-20 bg-surface-subtle border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
              Portfolio Deliverables
            </span>
            <h2 className="heading-2 text-brand-navy">Named capstone projects</h2>
            <p className="body-2 text-neutral-600 mt-2">
              Real world technical problem statements that form your verified GitHub portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {detail.projects.map((proj, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-surface-light border border-line shadow-sm flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs uppercase text-brand-primary font-bold block mb-2">
                    Project 0{idx + 1}
                  </span>
                  <h3 className="heading-4 text-brand-navy mb-3 text-lg font-bold">{proj.title}</h3>
                  <p className="body-3 text-neutral-600 mb-6 leading-relaxed">{proj.brief}</p>
                </div>

                <div className="pt-4 border-t border-line">
                  <span className="caption-3 uppercase text-neutral-400 font-bold block mb-2">Tech Stack</span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded text-[11px] font-semibold bg-brand-tint text-brand-navy border border-brand-navy/10">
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

      {/* 7. How the Program Runs */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl mb-12">
          <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
            Instruction Model
          </span>
          <h2 className="heading-2 text-brand-navy">How this program runs</h2>
          <p className="body-2 text-neutral-600 mt-2">
            Designed for college students, freshers, and working professionals with structured flexibility.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm">
            <span className="font-mono text-xl font-bold text-brand-primary block mb-3">01</span>
            <h3 className="heading-4 text-brand-navy mb-2">Live mentor led classes</h3>
            <p className="caption-2 text-neutral-600 leading-relaxed">
              Interactive sessions with practicing senior engineers featuring live code demonstrations and real time doubt clearing.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm">
            <span className="font-mono text-xl font-bold text-brand-primary block mb-3">02</span>
            <h3 className="heading-4 text-brand-navy mb-2">1 Year full LMS access</h3>
            <p className="caption-2 text-neutral-600 leading-relaxed">
              Daily session recordings, mentor notes, code sandboxes, and slides archived for 365 days of continuous revision.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm">
            <span className="font-mono text-xl font-bold text-brand-primary block mb-3">03</span>
            <h3 className="heading-4 text-brand-navy mb-2">Dedicated doubt support</h3>
            <p className="caption-2 text-neutral-600 leading-relaxed">
              One on one debugging assistance and code reviews to ensure you never remain stuck on programming bugs.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm">
            <span className="font-mono text-xl font-bold text-brand-primary block mb-3">04</span>
            <h3 className="heading-4 text-brand-navy mb-2">Industry credentials</h3>
            <p className="caption-2 text-neutral-600 leading-relaxed">
              Earn 3 verified credentials upon capstone evaluation, permanently validated on our institutional registry.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Career Paths */}
      <section className="py-20 bg-brand-navy text-white px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mb-12">
            <span className="caption-3 uppercase font-bold text-brand-accent tracking-wider block mb-2">
              Career Trajectories
            </span>
            <h2 className="heading-2 text-white">Target employment roles</h2>
            <p className="body-2 text-neutral-300 mt-2">
              Skills acquired in this program map directly to open corporate engineering vacancies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {detail.careerPaths.map((career, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md">
                <BriefcaseIcon className="w-6 h-6 text-brand-accent mb-4" />
                <h3 className="heading-4 text-white text-base font-bold mb-2">{career.role}</h3>
                <p className="caption-2 text-neutral-300 leading-relaxed">{career.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Smart vs Advance for THIS program */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
            Tuition Formats
          </span>
          <h2 className="heading-2 text-brand-navy">
            Choose your learning format for {program.name}
          </h2>
          <p className="body-3 text-neutral-600 mt-2">
            Select between self directed mentor coaching or comprehensive 100% placement support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {/* Smart Card */}
          <div className="p-8 rounded-3xl bg-surface-light border border-line shadow-sm flex flex-col justify-between">
            <div>
              <span className="caption-4 uppercase font-bold text-neutral-500 block mb-1">Format 01</span>
              <h3 className="heading-3 text-brand-navy mb-2">Smart Learning</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold font-mono text-brand-navy">{program.smartFee}</span>
                <span className="caption-3 text-emerald-700 font-semibold block mt-1">EMI available</span>
              </div>
              <p className="caption-2 text-neutral-600 mb-6">
                Mentored sessions, 1 year LMS access, capstones, and 3 verified certificates.
              </p>
            </div>
            <Link
              href={`/book-demo?course=${encodeURIComponent(program.slug)}&plan=smart`}
              className="btn-navy w-full py-3.5 text-center font-bold text-sm block rounded-xl"
            >
              Enroll in Smart Learning
            </Link>
          </div>

          {/* Advance Card */}
          <div className="p-8 rounded-3xl bg-surface-light border-2 border-brand-primary shadow-xl flex flex-col justify-between relative">
            <span className="absolute -top-3.5 left-6 px-3 py-1 rounded-full bg-brand-accent text-brand-navy font-bold text-xs shadow">
              100% Placement Support
            </span>
            <div>
              <span className="caption-4 uppercase font-bold text-brand-primary block mb-1">Format 02</span>
              <h3 className="heading-3 text-brand-navy mb-2">Advance Learning</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold font-mono text-brand-primary">{program.advanceFee}</span>
                <span className="caption-3 text-emerald-700 font-semibold block mt-1">EMI available</span>
              </div>
              <p className="caption-2 text-neutral-600 mb-6">
                Everything in Smart plus live recorded archive, doubt rooms, and 3 guaranteed interview opportunities.
              </p>
            </div>
            <Link
              href={`/book-demo?course=${encodeURIComponent(program.slug)}&plan=advance`}
              className="btn-sun w-full py-3.5 text-center font-bold text-sm block rounded-xl"
            >
              Enroll in Advance Learning
            </Link>
          </div>
        </div>

        {/* Feature comparison table */}
        <div className="rounded-2xl bg-surface-light border border-line overflow-hidden max-w-4xl mx-auto shadow-sm">
          <div className="p-4 bg-surface-subtle border-b border-line font-bold text-sm text-brand-navy">
            Deliverables Matrix for {program.name}
          </div>
          <div className="divide-y divide-line text-sm">
            {deliverablesMatrix.map((row, idx) => (
              <div key={idx} className="grid grid-cols-12 p-3.5 items-center">
                <div className="col-span-6 font-medium text-neutral-800 text-xs sm:text-sm">{row.feature}</div>
                <div className="col-span-3 text-center text-xs">
                  {typeof row.smart === "boolean" ? (
                    row.smart ? <CheckCircleIcon className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-neutral-400">−</span>
                  ) : (
                    <span className="font-semibold text-neutral-700 text-xs">{row.smart}</span>
                  )}
                </div>
                <div className="col-span-3 text-center text-xs font-semibold text-brand-primary">
                  {typeof row.advance === "boolean" ? (
                    row.advance ? <CheckCircleIcon className="w-4 h-4 text-emerald-600 mx-auto" /> : <span className="text-neutral-400">−</span>
                  ) : (
                    <span className="font-semibold text-brand-primary text-xs">{row.advance}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Program Specific FAQ */}
      <section className="py-20 bg-surface-subtle border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
              Got Questions?
            </span>
            <h2 className="heading-2 text-brand-navy">
              Frequently asked questions about {program.name}
            </h2>
          </div>

          <div className="space-y-3.5">
            {detail.faq.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm">
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <h3 className="heading-4 text-brand-navy text-base font-bold">{item.question}</h3>
                    <span className="text-brand-primary font-bold text-lg">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-neutral-600 leading-relaxed border-t border-line/60 pt-3">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. Related Programs & Preselected Booking CTA */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl mb-12">
          <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-2">
            Recommended Additions
          </span>
          <h2 className="heading-2 text-brand-navy">Complementary career tracks</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
          {relatedPrograms.map((rel) => (
            <SpotlightCard key={rel.slug} className="p-6 flex flex-col justify-between">
              <div>
                <span className="caption-3 uppercase font-bold text-brand-primary block mb-1">{rel.track}</span>
                <h3 className="heading-4 text-brand-navy font-bold text-base mb-2">{rel.name}</h3>
                <p className="caption-2 text-neutral-500 line-clamp-2 mb-4">{rel.description}</p>
              </div>
              <div className="pt-4 border-t border-line flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-brand-navy">{rel.smartFee}</span>
                <Link href={`/courses/${rel.slug}`} className="text-xs font-semibold text-brand-primary hover:underline flex items-center gap-1">
                  <span>Explore</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Next Step Banner */}
        <div className="p-8 sm:p-12 rounded-3xl bg-brand-navy text-white text-center flex flex-col items-center justify-center space-y-6">
          <h3 className="heading-2 hero-text-gradient max-w-xl">
            Ready to inspect the live curriculum?
          </h3>
          <p className="body-2 text-neutral-300 max-w-lg">
            Reserve your seat in our next free 45 minute live demo class for {program.name}. Slots open at 11:00, 15:00, 18:00, and 20:00 IST.
          </p>
          <Link
            href={`/book-demo?course=${encodeURIComponent(program.slug)}`}
            className="btn-sun py-3.5 px-8 font-bold text-sm"
          >
            Book a free demo class
          </Link>
        </div>
      </section>

      {/* 12. Syllabus Download Modal */}
      {syllabusModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-surface-light p-8 rounded-3xl border border-line max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => setSyllabusModalOpen(false)}
              className="absolute top-4 right-4 text-neutral-400 hover:text-brand-navy cursor-pointer"
            >
              <CloseIcon className="w-5 h-5" />
            </button>

            <span className="caption-3 uppercase font-bold text-brand-primary tracking-wider block mb-1">
              Curriculum PDF
            </span>
            <h4 className="heading-3 text-brand-navy mb-2">Download {program.name} Syllabus</h4>
            <p className="caption-2 text-neutral-600 mb-6">
              Official syllabus document: {"{{syllabus_pdf}}"}. Enter your email to receive the full curriculum outline.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Syllabus download link dispatched to your email.");
                setSyllabusModalOpen(false);
              }}
              className="space-y-4"
            >
              <input
                type="email"
                required
                placeholder="your.email@example.com"
                className="w-full px-4 py-3 rounded-xl bg-surface-subtle border border-line text-sm text-brand-navy focus:outline-none focus:border-brand-primary"
              />
              <button
                type="submit"
                className="btn-sun w-full py-3 text-sm font-bold cursor-pointer"
              >
                Send syllabus PDF
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
