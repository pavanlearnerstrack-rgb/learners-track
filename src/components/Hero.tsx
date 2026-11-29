"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { StarIcon, ArrowRightIcon, CheckCircleIcon, SparkleIcon } from "./Icons";

const b7Ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section className="relative bg-[#0A1540] text-white pt-10 pb-20 md:pt-16 md:pb-28 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Headline, Subheadline, CTA, Proof */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: b7Ease }}
          className="lg:col-span-7 flex flex-col items-start text-left"
        >
          {/* Trust Pill / Proof Signal */}
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-[#111C4E] border border-[#1C2B72] mb-6">
            <div className="flex items-center gap-0.5" aria-label="Rated 4.9 out of 5 stars">
              {[...Array(5)].map((_, i) => (
                <StarIcon key={i} className="w-3.5 h-3.5 text-[#FFD400] fill-[#FFD400]" />
              ))}
            </div>
            <span className="caption-2 text-white font-semibold">
              4.9/5 from 1,000+ students
            </span>
            <span className="inline-block w-1 h-1 rounded-full bg-[#A8B3D6]" />
            <span className="caption-3 text-[#FFD400] font-semibold">
              UGC partner MIU
            </span>
          </div>

          {/* Heading 1 with B5 brand gradient */}
          <h1 className="heading-1 hero-text-gradient max-w-[680px] mb-6">
            Become job ready
            <br />
            in 3 to 6 months
          </h1>

          {/* Subheadline (obeying no hyphen rule) */}
          <p className="body-2 text-[#E6E9F5] max-w-[580px] mb-8 text-pretty">
            Live mentor led programs in software, AI, data, security, engineering and business, with placement support from day one.
          </p>

          {/* Action Row: One filled CTA + Plain text link */}
          <div className="flex flex-wrap items-center gap-6 mb-10">
            <Link
              href="/book-demo"
              className="button-lg btn-sun"
            >
              Book a free demo class
            </Link>

            <Link
              href="/courses"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#FFD400] transition-colors focus:outline-none focus:underline"
            >
              <span>Explore programs</span>
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Key Facts micro bullets */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-[#1C2B72] w-full max-w-[600px]">
            <div className="flex items-start gap-2">
              <CheckCircleIcon className="w-4 h-4 text-[#FFD400] shrink-0 mt-0.5" />
              <div>
                <span className="title-5 text-white font-bold block">Top class mentors</span>
                <span className="caption-4 text-[#A8B3D6]">Live practical sessions</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircleIcon className="w-4 h-4 text-[#FFD400] shrink-0 mt-0.5" />
              <div>
                <span className="title-5 text-white font-bold block">1 on 1 support</span>
                <span className="caption-4 text-[#A8B3D6]">Dedicated guidance</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CheckCircleIcon className="w-4 h-4 text-[#FFD400] shrink-0 mt-0.5" />
              <div>
                <span className="title-5 text-white font-bold block">85% success rate</span>
                <span className="caption-4 text-[#A8B3D6]">Interview pipeline</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Hero Visual with Real Classroom Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: b7Ease }}
          className="lg:col-span-5 relative"
        >
          {/* Rounded media container with real classroom photo */}
          <div className="relative rounded-2xl border border-[#1C2B72] bg-[#111C4E] p-3 shadow-2xl overflow-hidden">
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] w-full">
              <Image
                src="/img/site/hero-classroom.webp"
                alt="Students in a Learners Track live classroom session"
                fill
                priority
                sizes="(max-width: 900px) 92vw, 540px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1540]/60 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                <span className="px-2 py-0.5 rounded bg-[#0A1540]/80 backdrop-blur-sm border border-white/20 font-medium">
                  Hyderabad Campus Cohort
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/90 text-white font-bold text-[10px] uppercase tracking-wider">
                  Live cohort
                </span>
              </div>
            </div>
          </div>

          {/* Floating Glass Stat Chip 1: 200+ Hiring Partners */}
          <motion.div
            animate={{
              y: [0, -6, 0],
            }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-4 -right-2 sm:-right-4 bg-[#0A1540]/95 backdrop-blur-md border border-[#1C2B72] rounded-xl p-3 shadow-2xl flex items-center gap-3 z-10"
          >
            <div className="w-8 h-8 rounded-lg bg-[#FFD400] flex items-center justify-center text-[#0A1540]">
              <SparkleIcon className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-white block leading-tight">
                200+ hiring partners
              </span>
              <span className="caption-4 text-[#A8B3D6]">
                Actively hiring alumni
              </span>
            </div>
          </motion.div>

          {/* Floating Glass Stat Chip 2: 1 Year LMS Access */}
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
            className="absolute -bottom-5 -left-2 sm:-left-4 bg-[#0A1540]/95 backdrop-blur-md border border-[#1C2B72] rounded-xl p-3 shadow-2xl flex items-center gap-3 z-10"
          >
            <div className="w-8 h-8 rounded-lg bg-[#111C4E] border border-[#1C2B72] flex items-center justify-center text-[#FFD400]">
              <CheckCircleIcon className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold text-white block leading-tight">
                1 year LMS access
              </span>
              <span className="caption-4 text-[#A8B3D6]">
                Recorded sessions and notes
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
