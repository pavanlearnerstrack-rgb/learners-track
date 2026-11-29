"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { programs, Program } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircleIcon, ArrowRightIcon } from "@/components/Icons";
import FeeBarChart from "@/components/charts/FeeBarChart";

const tickMatrix = [
  { feature: "Live mentor led sessions", smart: true, advance: true },
  { feature: "LMS access duration", smart: "1 year access", advance: "1 year access" },
  { feature: "Capstone project support", smart: true, advance: true },
  { feature: "Industry verified certificates", smart: "3 certificates", advance: "3 certificates" },
  { feature: "Industry skills and tool stacks", smart: true, advance: true },
  { feature: "Credential stacks and verification", smart: true, advance: true },
  { feature: "Globally recognised credentials", smart: true, advance: true },
  { feature: "Mock technical interviews", smart: true, advance: true },
  { feature: "ATS friendly resume design", smart: true, advance: true },
  { feature: "LinkedIn profile strategy", smart: true, advance: true },
  { feature: "Soft skills and workplace training", smart: true, advance: true },
  // Exclusive in Advance Learning
  { feature: "Live interactive doubt rooms", smart: false, advance: true },
  { feature: "Live recorded session archive", smart: false, advance: true },
  { feature: "Study material and class notes", smart: false, advance: true },
  { feature: "100% placement support", smart: false, advance: true },
  { feature: "Guaranteed interview opportunities", smart: false, advance: "3 guaranteed interviews" },
  { feature: "Lifetime community and master class access", smart: false, advance: true },
];

export default function PlansPage() {
  const [selectedSlug, setSelectedSlug] = useState<string>("full-stack-web-development");
  const currentProgram = programs.find((p) => p.slug === selectedSlug) || programs[0];

  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      {/* Hero Header */}
      <section className="bg-[#0A1540] text-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Plans</span>
          </nav>

          <span className="caption-3 uppercase font-bold text-[#FFD400] tracking-wider block mb-2">
            Transparent pricing
          </span>
          <h1 className="heading-1 hero-text-gradient mb-4">
            Smart vs Advance learning
          </h1>
          <p className="body-2 text-[#E6E9F5] max-w-2xl text-pretty">
            Select any of our 22 career programs to view its exact Smart and Advance fees, duration, live hours, and deliverables.
          </p>
        </div>
      </section>

      {/* Program Selector Bar */}
      <section className="sticky top-18 z-30 bg-[#FAFBFD] border-b border-[#E3E7F1] py-5 px-4 sm:px-6 shadow-sm">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <label htmlFor="program-select" className="caption-3 uppercase font-bold text-[#555F80] block mb-1">
              Select program to view fees:
            </label>
            <select
              id="program-select"
              value={selectedSlug}
              onChange={(e) => setSelectedSlug(e.target.value)}
              className="bg-white border-2 border-[#283B8E] rounded-xl px-4 py-2.5 text-sm font-bold text-[#0A1540] focus:outline-none shadow-sm min-w-[280px]"
            >
              {programs.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.track})
                </option>
              ))}
            </select>
          </div>

          <div className="text-xs text-[#555F80]">
            <div><strong>General ranges:</strong> Smart ₹5,999 to ₹7,999 · Advance ₹7,999 to ₹9,999</div>
            <div className="text-[#0F7B57] font-semibold mt-0.5">EMI available on both plans</div>
          </div>
        </div>
      </section>

      {/* Animated Price Cards & Row by Row Table */}
      <section className="py-14 px-4 sm:px-6 max-w-5xl mx-auto w-full">
        {/* Dynamic Program Summary Header */}
        <div className="p-6 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1] mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="caption-4 uppercase font-bold text-[#283B8E]">{currentProgram.track}</span>
            <h2 className="title-2 font-bold text-[#0A1540]">{currentProgram.name}</h2>
          </div>
          <div className="flex items-center gap-6 text-sm text-[#0A1540]">
            <div>
              <span className="caption-5 text-[#555F80] block">Course duration</span>
              <span className="font-bold">{currentProgram.duration}</span>
            </div>
            <div>
              <span className="caption-5 text-[#555F80] block">Instructor live hours</span>
              <span className="font-bold text-[#283B8E]">{currentProgram.liveHours}</span>
            </div>
          </div>
        </div>

        {/* Pricing Cards with Animated Value Swap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Smart Learning Card */}
          <div className="p-8 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm flex flex-col justify-between">
            <div>
              <span className="caption-4 uppercase font-bold text-[#555F80] block mb-1">Format 01</span>
              <h3 className="title-2 font-bold text-[#0A1540] mb-2">Smart Learning</h3>

              <div className="h-16 flex items-center mb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`smart-${currentProgram.slug}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-4xl font-bold font-mono text-[#0A1540]">
                      {currentProgram.smartFee}
                    </span>
                    <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">
                      EMI available
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="body-4 text-[#555F80] mb-6">
                Mentored cohort sessions, 1 year LMS revision access, 3 verified certificates, and career readiness preparation.
              </p>
            </div>

            <Link
              href="/book-demo"
              className="button-md btn-navy w-full text-center block font-bold"
            >
              Enroll in Smart Learning
            </Link>
          </div>

          {/* Advance Learning Card */}
          <div className="p-8 rounded-2xl bg-white border-2 border-[#283B8E] shadow-xl flex flex-col justify-between relative">
            <span className="absolute -top-3.5 left-6 px-3 py-1 rounded-full bg-[#FFD400] text-[#0A1540] font-bold text-[11px] shadow">
              100% Placement Support
            </span>

            <div>
              <span className="caption-4 uppercase font-bold text-[#283B8E] block mb-1">Format 02</span>
              <h3 className="title-2 font-bold text-[#0A1540] mb-2">Advance Learning</h3>

              <div className="h-16 flex items-center mb-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`advance-${currentProgram.slug}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <span className="text-4xl font-bold font-mono text-[#283B8E]">
                      {currentProgram.advanceFee}
                    </span>
                    <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">
                      EMI available · 3 Guaranteed Interviews
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>

              <p className="body-4 text-[#555F80] mb-6">
                Everything in Smart plus interactive live doubt rooms, class notes, lifetime community, and 3 guaranteed interview opportunities.
              </p>
            </div>

            <Link
              href="/book-demo"
              className="button-md btn-sun w-full text-center block font-bold"
            >
              Enroll in Advance Learning
            </Link>
          </div>
        </div>

        {/* Comparative Fee Chart */}
        <div className="mb-14">
          <FeeBarChart selectedSlug={currentProgram.slug} />
        </div>

        {/* Complete Feature Comparison Table */}
        <div className="rounded-2xl bg-white border border-[#E3E7F1] overflow-hidden shadow-sm">
          <div className="p-6 bg-[#FAFBFD] border-b border-[#E3E7F1] flex items-center justify-between">
            <h3 className="title-3 font-bold text-[#0A1540]">Detailed deliverables matrix</h3>
            <span className="caption-4 text-[#555F80]">Row by row breakdown</span>
          </div>

          <div className="divide-y divide-[#E3E7F1]">
            {tickMatrix.map((row, idx) => (
              <div
                key={row.feature}
                className={`grid grid-cols-12 p-4 items-center text-sm ${
                  idx % 2 === 0 ? "bg-white" : "bg-[#FAFBFD]"
                }`}
              >
                <div className="col-span-6 font-semibold text-[#0A1540]">
                  {row.feature}
                </div>

                <div className="col-span-3 text-center sm:text-left text-xs">
                  {typeof row.smart === "string" ? (
                    <span className="font-semibold text-[#0A1540]">{row.smart}</span>
                  ) : row.smart ? (
                    <span className="inline-flex items-center gap-1 text-[#0F7B57] font-semibold">
                      <CheckCircleIcon className="w-4 h-4" /> Included
                    </span>
                  ) : (
                    <span className="text-neutral-400">—</span>
                  )}
                </div>

                <div className="col-span-3 text-center sm:text-left text-xs">
                  {typeof row.advance === "string" ? (
                    <span className="font-bold text-[#283B8E]">{row.advance}</span>
                  ) : row.advance ? (
                    <span className="inline-flex items-center gap-1 text-[#0F7B57] font-semibold">
                      <CheckCircleIcon className="w-4 h-4" /> Included
                    </span>
                  ) : (
                    <span className="text-neutral-400">—</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
