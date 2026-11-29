"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { StarIcon, ArrowRightIcon, ShieldCheckIcon, CheckCircleIcon } from "./Icons";
import HeroTrackScene from "./3d/HeroTrackScene";
import ShaderBackground from "./ui/ShaderBackground";
import BlurText from "./ui/BlurText";
import ParticleButton from "./ui/ParticleButton";

const b7Ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  return (
    <section
      aria-label="Learners Track introduction"
      className="relative min-h-[92vh] flex items-center justify-center bg-brand-navy text-white pt-28 pb-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Layer 1: React Bits Shader Background */}
      <ShaderBackground />

      {/* Layer 2: 3D Glowing Track WebGL Scene */}
      <HeroTrackScene />

      {/* Ambient Radial Gradient Depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-navy/60 to-brand-navy pointer-events-none z-[1]"
      />

      {/* Content Container - Above 3D Canvas */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Heading, Copy, Single Primary CTA */}
        <div className="lg:col-span-7 space-y-6">
          {/* Announcement Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: b7Ease }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            <span className="caption-3 uppercase tracking-wider text-neutral-200 font-semibold">
              B.Voc degrees with Manipur International University live
            </span>
          </motion.div>

          {/* Heading with BlurText reveal */}
          <h1 className="heading-1 max-w-2xl text-balance">
            <BlurText
              text="Future ready career training institute"
              className="hero-text-gradient font-black"
            />
          </h1>

          {/* Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: b7Ease }}
            className="body-1 text-neutral-300 max-w-xl text-pretty"
          >
            Live mentor led classes, 1 year LMS access, and dedicated placement support from day one. UGC recognised B.Voc vocational degrees and 22 industry certified programs.
          </motion.p>

          {/* Primary Action & Secondary Path Link */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: b7Ease }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-5 pt-2"
          >
            <ParticleButton href="/book-demo">
              Book a free demo class
            </ParticleButton>

            <Link
              href="/courses"
              className="caption-2 font-medium text-neutral-300 hover:text-white underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors flex items-center gap-1.5 py-2"
            >
              <span>Explore programs</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Floating Key Verified Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: b7Ease }}
            className="flex flex-wrap items-center gap-6 pt-4 text-xs text-neutral-300 font-medium"
          >
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-brand-accent" />
              <span>200+ Hiring partners</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-brand-accent" />
              <span>85% Placement rate</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4 text-brand-accent" />
              <span>UGC Recognised B.Voc</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Hero Visual Photo Frame with Floating Parallax Chips */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: b7Ease }}
            className="relative rounded-3xl overflow-hidden border border-white/15 bg-white/5 backdrop-blur-md p-3 shadow-2xl"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
              <Image
                src="/img/site/hero-classroom.webp"
                alt="Learners Track interactive training session in Hyderabad"
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/20 to-transparent" />
            </div>

            {/* Floating Glass Chip: Rating */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-3 -right-3 sm:right-6 px-4 py-2.5 rounded-2xl bg-brand-navy/85 border border-white/20 backdrop-blur-xl shadow-lg flex items-center gap-2"
            >
              <div className="flex items-center text-brand-accent">
                <StarIcon className="w-4 h-4 fill-brand-accent" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">4.9 / 5 Score</p>
                <p className="text-[10px] text-neutral-300">1,000+ Students</p>
              </div>
            </motion.div>

            {/* Floating Glass Chip: Real LMS duration */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-3 left-4 sm:left-6 px-4 py-2.5 rounded-2xl bg-brand-navy/85 border border-white/20 backdrop-blur-xl shadow-lg flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-xl bg-brand-primary/40 border border-brand-primary text-brand-accent flex items-center justify-center font-bold text-xs">
                1Y
              </div>
              <div>
                <p className="text-xs font-bold text-white">1 Year LMS Access</p>
                <p className="text-[10px] text-neutral-300">Recorded sessions & notes</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
