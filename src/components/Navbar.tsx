"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { programs } from "@/lib/programs";
import { MenuIcon, CloseIcon, ArrowRightIcon } from "./Icons";

const tracksList = [
  "Development",
  "Data & AI",
  "Engineering",
  "Security",
  "Business",
  "Science",
] as const;

const navLinks = [
  { title: "Degrees", href: "/miu" },
  { title: "Plans", href: "/plans" },
  { title: "Admissions", href: "/admissions" },
  { title: "About", href: "/about" },
  { title: "Jobs", href: "/jobs" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

const b7Ease = [0.22, 1, 0.36, 1];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState<(typeof tracksList)[number]>("Development");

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

  const activePrograms = programs.filter((p) => p.track === activeTrack);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E3E7F1] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-2.5 flex items-center justify-between">
        {/* Brand Co-brand Lockup */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2.5 group focus:outline-none" aria-label="Learners Track Home">
            <Image
              src="/brand/logo.png"
              alt="Learners Track logo"
              width={38}
              height={38}
              priority
              className="w-9 h-9 object-contain"
            />
            <div className="flex flex-col text-left">
              <span className="text-sm font-bold text-[#0A1540] tracking-tight leading-tight">
                Learners Track
              </span>
              <span className="caption-5 text-[#555F80] hidden sm:block">
                Future ready institute
              </span>
            </div>
          </Link>

          {/* Cross delimiter and MIU Partner Seal */}
          <span className="text-[#E3E7F1] hidden md:inline select-none">|</span>

          <Link
            href="/miu"
            className="hidden md:flex items-center gap-2 text-xs font-semibold text-[#0A1540] hover:text-[#283B8E] transition-colors"
            title="In partnership with Manipur International University"
          >
            <Image
              src="/brand/miu-seal.png"
              alt="Manipur International University seal"
              width={32}
              height={32}
              className="w-8 h-8 object-contain"
            />
            <span className="leading-tight text-[11px] font-medium text-[#555F80]">
              UGC Partner<br />
              <strong className="text-[#0A1540] font-semibold">MIU University</strong>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Main Navigation">
          {/* Programs Mega Menu Trigger */}
          <div
            className="relative"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className={`button-sm gap-1.5 focus:outline-none transition-colors ${
                pathname.startsWith("/courses")
                  ? "bg-[#F4F6FB] text-[#283B8E]"
                  : "text-[#0A1540] hover:bg-[#F4F6FB]"
              }`}
              aria-expanded={megaMenuOpen}
              aria-haspopup="true"
            >
              <span>Programs</span>
              <svg
                className={`w-3.5 h-3.5 transition-transform duration-200 ${megaMenuOpen ? "rotate-180 text-[#283B8E]" : "text-[#555F80]"}`}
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
                  transition={{ duration: 0.18, ease: b7Ease }}
                  className="absolute left-1/2 -translate-x-1/3 top-full pt-2 w-[780px] pointer-events-auto"
                >
                  <div className="bg-white border border-[#E3E7F1] rounded-2xl p-5 shadow-2xl">
                    <div className="grid grid-cols-12 gap-5">
                      {/* Tracks Sidebar */}
                      <div className="col-span-4 border-r border-[#E3E7F1] pr-3 space-y-1">
                        <span className="caption-4 uppercase tracking-wider text-[#555F80] font-bold block mb-2 px-2">
                          Specialized Tracks
                        </span>
                        {tracksList.map((t) => (
                          <button
                            key={t}
                            onMouseEnter={() => setActiveTrack(t)}
                            onClick={() => setActiveTrack(t)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-between ${
                              activeTrack === t
                                ? "bg-[#0A1540] text-white shadow-sm"
                                : "text-[#555F80] hover:text-[#0A1540] hover:bg-[#F4F6FB]"
                            }`}
                          >
                            <span>{t}</span>
                            <span className="caption-5 opacity-70">
                              {programs.filter((p) => p.track === t).length}
                            </span>
                          </button>
                        ))}
                      </div>

                      {/* Programs inside track */}
                      <div className="col-span-8 pl-1">
                        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E3E7F1]">
                          <span className="title-5 text-[#0A1540] font-bold">
                            {activeTrack} Programs
                          </span>
                          <Link
                            href="/courses"
                            onClick={() => setMegaMenuOpen(false)}
                            className="caption-2 text-[#283B8E] hover:underline font-semibold flex items-center gap-1"
                          >
                            <span>Browse all 22</span>
                            <ArrowRightIcon className="w-3 h-3" />
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 max-h-[290px] overflow-y-auto pr-1">
                          {activePrograms.map((p) => (
                            <Link
                              key={p.slug}
                              href={`/courses/${p.slug}`}
                              onClick={() => setMegaMenuOpen(false)}
                              className="p-3 rounded-xl bg-[#FAFBFD] hover:bg-[#F4F6FB] border border-[#E3E7F1] transition-all group flex flex-col justify-between"
                            >
                              <div className="flex items-center justify-between gap-1 mb-1">
                                <span className="text-xs font-bold text-[#0A1540] group-hover:text-[#283B8E] leading-snug">
                                  {p.name}
                                </span>
                                {p.popular && (
                                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#FFD400] text-[#0A1540] font-bold shrink-0">
                                    Popular
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center justify-between caption-5 text-[#555F80] mt-1 pt-1 border-t border-[#E3E7F1]/60">
                                <span>{p.duration}</span>
                                <span className="font-mono font-semibold text-[#0A1540]">From {p.smartFee}</span>
                              </div>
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

          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.title}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`button-sm focus:outline-none transition-colors ${
                  isActive
                    ? "bg-[#F4F6FB] text-[#283B8E] font-bold"
                    : "text-[#0A1540] hover:bg-[#F4F6FB]"
                }`}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          <Link
            href="/student"
            className="button-sm text-[#0A1540] hover:bg-[#F4F6FB] transition-colors"
          >
            Student login
          </Link>

          <Link
            href="/book-demo"
            className="button-sm btn-sun"
          >
            Book free demo
          </Link>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#0A1540] hover:bg-[#F4F6FB] rounded-xl focus:outline-none"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Full Height Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: b7Ease }}
            className="lg:hidden fixed inset-x-4 top-20 bottom-4 z-50 bg-white border border-[#E3E7F1] rounded-2xl p-6 overflow-y-auto shadow-2xl flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#E3E7F1]">
                <div className="flex items-center gap-2">
                  <Image
                    src="/brand/logo.png"
                    alt=""
                    width={28}
                    height={28}
                    className="w-7 h-7 object-contain"
                  />
                  <span className="title-4 text-[#0A1540] font-bold">Learners Track</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-[#555F80] hover:text-[#0A1540]"
                  aria-label="Close menu"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Staggered Links */}
              <div className="flex flex-col space-y-1">
                <Link
                  href="/courses"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2.5 rounded-xl font-bold text-sm text-[#0A1540] hover:bg-[#F4F6FB]"
                >
                  All 22 Programs Catalog
                </Link>
                {navLinks.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: Math.min(index * 0.05, 0.35),
                      duration: 0.18,
                      ease: b7Ease,
                    }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-3 py-2 rounded-xl text-[#0A1540] hover:bg-[#F4F6FB] text-sm font-semibold transition-colors"
                    >
                      {item.title}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[#E3E7F1] space-y-3">
              <Link
                href="/book-demo"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full button-md btn-sun text-center block"
              >
                Book a free demo class
              </Link>
              <div className="text-center">
                <span className="caption-3 text-[#555F80]">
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
