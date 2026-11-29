"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { StarIcon, ArrowRightIcon, ShieldCheckIcon, CheckCircleIcon, SparkleIcon } from "./Icons";

const b7Ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section className="relative pt-8 pb-16 md:pt-16 md:pb-24 px-4 sm:px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Headline, Subheadline, CTA, Proof */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: b7Ease }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Trust Pill / Proof Signal */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1, ease: b7Ease }}
            className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#181818] border border-[#272727] mb-6"
          >
            <div className="flex items-center gap-0.5" aria-label="Rated 4.9 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="caption-2 text-neutral-300 font-medium">
              4.9/5 from 1,000+ students
            </span>
            <span className="inline-block w-1 h-1 rounded-full bg-neutral-600" />
            <span className="caption-3 text-brand-cyan font-medium">
              UGC partner MIU
            </span>
          </motion.div>

          {/* Heading 1 with B5 gradient and meaningful line breaks */}
          <h1 className="heading-1 hero-text-gradient max-w-[680px] mb-6">
            Become job ready
            <br />
            in 3 to 6 months
          </h1>

          {/* Subheadline (obeying no hyphen rule) */}
          <p className="body-2 text-neutral-300 max-w-[580px] mb-8">
            Live mentor led programs in software, AI, data, security, engineering and business, with placement support from day one.
          </p>

          {/* Action Row: One filled CTA + Plain text link (never a second filled button above the fold) */}
          <div className="flex flex-wrap items-center gap-6 mb-10">
            <a
              href="#demo-class"
              className="button-lg bg-brand-accent hover:bg-brand-accentHover active:bg-blue-800 text-white rounded-xl shadow-xl transition-all focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-black"
            >
              Book a free demo class
            </a>

            <Link
              href="#programs"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 hover:text-white transition-colors focus:outline-none focus:underline"
            >
              <span>Explore programs</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Key Facts micro bullets */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-[#272727] w-full max-w-[600px]">
            <div className="flex items-start gap-2">
              <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="title-5 text-white block">Top class mentors</span>
                <span className="caption-4 text-neutral-400">Live practical sessions</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="title-5 text-white block">1 on 1 support</span>
                <span className="caption-4 text-neutral-400">Dedicated career guidance</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <span className="title-5 text-white block">85% success rate</span>
                <span className="caption-4 text-neutral-400">Interview opportunities</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hero Visual with rounded frame and floating glass chips */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: b7Ease }}
          className="lg:col-span-5 relative"
        >
          {/* Main Visual Container */}
          <div className="relative rounded-2xl border border-[#272727] bg-[#181818] p-4 shadow-2xl overflow-hidden">
            {/* Window Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#272727]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#313131]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#313131]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#313131]" />
              </div>
              <div className="caption-4 text-neutral-400 font-mono flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live interactive classroom
              </div>
              <span className="caption-5 px-2 py-0.5 rounded bg-[#272727] text-neutral-300">
                IST Session
              </span>
            </div>

            {/* Simulated Live Mentorship Card */}
            <div className="relative rounded-xl bg-[#1F1F1F] border border-[#272727] p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-deep border border-brand-accent/40 flex items-center justify-center text-white font-semibold text-sm">
                    LT
                  </div>
                  <div>
                    <h2 className="title-4 text-white">Full Stack & AI Cohort</h2>
                    <span className="caption-3 text-neutral-400">Instructor: Lead Architect</span>
                  </div>
                </div>
                <span className="px-2 py-1 rounded-md text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Live now
                </span>
              </div>

              {/* Code / Project Snippet Box */}
              <div className="rounded-lg bg-[#000000] border border-[#272727] p-3 font-mono text-xs text-neutral-300 space-y-1">
                <div className="text-neutral-500 flex items-center justify-between">
                  <span>// Real world project build</span>
                  <span className="text-[10px] text-brand-cyan">Active build</span>
                </div>
                <div className="text-emerald-400 font-medium">
                  const career = await learnersTrack.buildSkills()
                </div>
                <div className="text-neutral-400">
                  console.log(career.status) // Verified job ready
                </div>
              </div>

              {/* Live interactive session metrics */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-2.5 rounded-lg bg-[#181818] border border-[#272727]">
                  <span className="caption-4 text-neutral-400 block">Class format</span>
                  <span className="title-5 text-white font-medium">Mentor led live</span>
                </div>
                <div className="p-2.5 rounded-lg bg-[#181818] border border-[#272727]">
                  <span className="caption-4 text-neutral-400 block">Curriculum level</span>
                  <span className="title-5 text-white font-medium">Industry aligned</span>
                </div>
              </div>
            </div>

            {/* Bottom bar inside frame */}
            <div className="mt-3 pt-3 border-t border-[#272727] flex items-center justify-between text-xs text-neutral-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheckIcon className="w-3.5 h-3.5 text-brand-cyan" />
                UGC recognised degree partner
              </span>
              <span className="font-mono text-[11px] text-neutral-400">60+ hrs live</span>
            </div>
          </div>

          {/* Floating Glass Stat Chip 1: 200+ Hiring Partners (top right drift) */}
          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-4 -right-2 sm:-right-4 bg-[#181818]/95 backdrop-blur-md border border-[#272727] rounded-xl p-3 shadow-xl flex items-center gap-3 z-10"
          >
            <div className="w-8 h-8 rounded-lg bg-brand-deep/80 border border-brand-accent/30 flex items-center justify-center text-brand-cyan">
              <SparkleIcon className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-white block leading-tight">
                200+ companies
              </span>
              <span className="caption-4 text-neutral-400">
                Actively hiring alumni
              </span>
            </div>
          </motion.div>

          {/* Floating Glass Stat Chip 2: 1 Year LMS Access (bottom left drift) */}
          <motion.div
            animate={{
              y: [0, 6, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute -bottom-5 -left-2 sm:-left-4 bg-[#181818]/95 backdrop-blur-md border border-[#272727] rounded-xl p-3 shadow-xl flex items-center gap-3 z-10"
          >
            <div className="w-8 h-8 rounded-lg bg-[#272727] flex items-center justify-center text-emerald-400">
              <CheckCircleIcon className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-white block leading-tight">
                1 year LMS access
              </span>
              <span className="caption-4 text-neutral-400">
                Recorded sessions and notes
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
