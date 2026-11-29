"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MenuIcon, CloseIcon, ArrowRightIcon } from "./Icons";

const tracksData = [
  {
    name: "Development",
    programs: [
      { name: "Full Stack Web Development", slug: "full-stack-web-development", badge: "Popular" },
      { name: "Back End Web Development", slug: "back-end-web-development" },
      { name: "Front End Web Development", slug: "front-end-web-development" },
      { name: "Java Programming", slug: "java-programming" },
      { name: "Python", slug: "python" },
    ],
  },
  {
    name: "Data and AI",
    programs: [
      { name: "Data Science", slug: "data-science", badge: "Popular" },
      { name: "Generative AI", slug: "generative-ai", badge: "Popular" },
      { name: "Deep Learning", slug: "deep-learning" },
      { name: "Machine Learning and AI", slug: "machine-learning-ai" },
      { name: "Power BI", slug: "power-bi" },
    ],
  },
  {
    name: "Engineering",
    programs: [
      { name: "IoT", slug: "iot" },
      { name: "AutoCAD", slug: "autocad" },
      { name: "AWS", slug: "aws" },
      { name: "Embedded Systems", slug: "embedded-systems" },
      { name: "Robotics", slug: "robotics" },
      { name: "VLSI", slug: "vlsi" },
    ],
  },
  {
    name: "Security",
    programs: [
      { name: "Cyber Security and Ethical Hacking", slug: "cyber-security-and-ethical-hacking", badge: "Popular" },
    ],
  },
  {
    name: "Business",
    programs: [
      { name: "Digital Marketing", slug: "digital-marketing" },
      { name: "Financial Management and Investment Banking", slug: "financial-management" },
      { name: "Human Resource Management", slug: "human-resource-management" },
    ],
  },
  {
    name: "Science",
    programs: [
      { name: "Genetic Engineering", slug: "genetic-engineering" },
      { name: "Nanotechnology", slug: "nanotechnology" },
    ],
  },
];

const b7Ease = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeTrackIndex, setActiveTrackIndex] = useState(0);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-4 z-40 px-4 sm:px-6 w-full max-w-7xl mx-auto">
      <nav
        aria-label="Main Navigation"
        className="w-full bg-[#181818]/90 backdrop-blur-md border border-[#272727] rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between shadow-2xl transition-all"
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group focus:outline-none focus:ring-1 focus:ring-neutral-400 rounded-lg">
          <div className="w-8 h-8 rounded-lg bg-brand-deep border border-brand-accent/40 flex items-center justify-center font-bold text-white text-base shadow-sm">
            LT
          </div>
          <div className="flex flex-col text-left">
            <span className="text-sm font-bold text-white tracking-tight leading-tight group-hover:text-brand-cyan transition-colors">
              Learners Track
            </span>
            <span className="caption-5 text-neutral-400 hidden sm:inline">
              Future ready institute
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          {/* Programs Mega Menu trigger */}
          <div
            className="relative"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className="button-sm text-neutral-300 hover:text-white hover:bg-[#272727] rounded-full gap-1.5 focus:outline-none focus:ring-1 focus:ring-neutral-500"
              aria-expanded={megaMenuOpen}
            >
              Programs
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${megaMenuOpen ? "rotate-180" : ""}`}
                viewBox="0 0 256 256"
                fill="currentColor"
              >
                <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
              </svg>
            </button>

            {/* Mega Menu Dropdown */}
            <AnimatePresence>
              {megaMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2, ease: b7Ease }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[760px] pointer-events-auto"
                >
                  <div className="bg-[#181818] border border-[#272727] rounded-2xl p-4 shadow-2xl backdrop-blur-xl">
                    <div className="grid grid-cols-12 gap-4">
                      {/* Tracks List Sidebar */}
                      <div className="col-span-4 border-r border-[#272727] pr-3 space-y-1">
                        <span className="caption-3 px-2 uppercase tracking-wider text-neutral-500 font-semibold block mb-2">
                          Track categories
                        </span>
                        {tracksData.map((track, idx) => (
                          <button
                            key={track.name}
                            onMouseEnter={() => setActiveTrackIndex(idx)}
                            onClick={() => setActiveTrackIndex(idx)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors flex items-center justify-between ${
                              activeTrackIndex === idx
                                ? "bg-[#272727] text-white"
                                : "text-neutral-400 hover:text-white hover:bg-[#1F1F1F]"
                            }`}
                          >
                            <span>{track.name}</span>
                            <span className="caption-4 text-neutral-500">
                              {track.programs.length}
                            </span>
                          </button>
                        ))}
                      </div>

                      {/* Programs inside track */}
                      <div className="col-span-8 pl-2">
                        <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#272727]">
                          <span className="title-5 text-white">
                            {tracksData[activeTrackIndex].name} programs
                          </span>
                          <Link
                            href="#programs"
                            onClick={() => setMegaMenuOpen(false)}
                            className="caption-2 text-brand-cyan hover:underline flex items-center gap-1"
                          >
                            View all cards
                            <ArrowRightIcon className="w-3 h-3" />
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {tracksData[activeTrackIndex].programs.map((prog) => (
                            <Link
                              key={prog.name}
                              href={`/courses/${prog.slug}`}
                              onClick={() => setMegaMenuOpen(false)}
                              className="p-2.5 rounded-lg bg-[#1F1F1F] hover:bg-[#272727] border border-[#272727] transition-all group flex flex-col justify-between"
                            >
                              <div className="flex items-center justify-between gap-1 mb-1">
                                <span className="text-xs font-medium text-neutral-200 group-hover:text-white leading-tight">
                                  {prog.name}
                                </span>
                                {prog.badge && (
                                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-brand-deep text-brand-cyan border border-brand-accent/30 font-medium">
                                    {prog.badge}
                                  </span>
                                )}
                              </div>
                              <span className="caption-4 text-neutral-400 group-hover:text-neutral-300">
                                3 to 6 months · Live hours
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="#bvoc-story"
            className="button-sm text-neutral-300 hover:text-white hover:bg-[#272727] rounded-full focus:outline-none focus:ring-1 focus:ring-neutral-500"
          >
            B.Voc with MIU
          </Link>
          <Link
            href="#journey"
            className="button-sm text-neutral-300 hover:text-white hover:bg-[#272727] rounded-full focus:outline-none focus:ring-1 focus:ring-neutral-500"
          >
            Learning journey
          </Link>
          <Link
            href="#comparison"
            className="button-sm text-neutral-300 hover:text-white hover:bg-[#272727] rounded-full focus:outline-none focus:ring-1 focus:ring-neutral-500"
          >
            Smart vs Advance
          </Link>
          <Link
            href="#career-advisor"
            className="button-sm text-neutral-300 hover:text-white hover:bg-[#272727] rounded-full focus:outline-none focus:ring-1 focus:ring-neutral-500"
          >
            Career advisor
          </Link>
          <Link
            href="#faq"
            className="button-sm text-neutral-300 hover:text-white hover:bg-[#272727] rounded-full focus:outline-none focus:ring-1 focus:ring-neutral-500"
          >
            FAQ
          </Link>
        </div>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/verify"
            className="caption-2 text-neutral-400 hover:text-white transition-colors py-1 px-2 focus:outline-none"
          >
            Verify credential
          </Link>
          <a
            href="#demo-class"
            className="button-sm bg-brand-accent hover:bg-brand-accentHover active:bg-blue-800 text-white rounded-full font-medium shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-1 focus:ring-offset-black"
          >
            Book demo class
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-neutral-300 hover:text-white rounded-full hover:bg-[#272727] focus:outline-none focus:ring-1 focus:ring-neutral-500"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Full Height Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: b7Ease }}
            className="lg:hidden fixed inset-x-4 top-20 bottom-4 z-50 bg-[#181818] border border-[#272727] rounded-2xl p-6 overflow-y-auto shadow-2xl flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#272727]">
                <span className="title-4 text-white">Menu navigation</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-neutral-400 hover:text-white rounded"
                  aria-label="Close menu"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Staggered mobile links (60ms step, max 400ms) */}
              <div className="flex flex-col space-y-2">
                {[
                  { title: "Explore programs", href: "#programs" },
                  { title: "B.Voc degree with MIU", href: "#bvoc-story" },
                  { title: "Learning journey", href: "#journey" },
                  { title: "Smart vs Advance learning", href: "#comparison" },
                  { title: "AI career advisor", href: "#career-advisor" },
                  { title: "Certificate verification", href: "/verify" },
                  { title: "Frequently asked questions", href: "#faq" },
                ].map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: Math.min(index * 0.06, 0.4),
                      duration: 0.2,
                      ease: b7Ease,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2.5 rounded-lg text-neutral-200 hover:text-white hover:bg-[#272727] text-sm font-medium transition-colors"
                    >
                      {item.title}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#272727] space-y-3">
              <a
                href="#demo-class"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full button-md bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl font-medium text-center shadow-lg block"
              >
                Book a free demo class
              </a>
              <div className="text-center">
                <span className="caption-3 text-neutral-400">
                  Call support at +91 9646362327
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
