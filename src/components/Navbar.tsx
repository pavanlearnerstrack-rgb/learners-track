"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  { title: "Placements", href: "/jobs" },
  { title: "MOUs", href: "/collaborations" },
  { title: "Verify", href: "/verify" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState<(typeof tracksList)[number]>("Development");
  const [mobileTracksOpen, setMobileTracksOpen] = useState(false);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Handle ESC key to close mobile drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setMegaMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const activePrograms = programs.filter((p) => p.track === activeTrack);

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E3E7F1] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-2.5 flex items-center justify-between">
          {/* Brand Co-brand Lockup */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none"
              aria-label="Learners Track Home"
            >
              <Image
                src="/brand/logo.png"
                alt="Learners Track logo"
                width={40}
                height={40}
                priority
                className="w-9 h-9 sm:w-10 sm:h-10 object-contain"
              />
              <div className="flex flex-col text-left">
                <span className="text-sm sm:text-base font-bold text-[#0A1540] tracking-tight leading-tight">
                  Learners Track
                </span>
                <span className="caption-5 text-[#555F80] hidden sm:block">
                  Future ready institute
                </span>
              </div>
            </Link>

            {/* Cross delimiter and MIU Partner Seal */}
            <span className="text-[#E3E7F1] hidden min-[480px]:inline select-none">|</span>

            <Link
              href="/miu"
              className="hidden min-[480px]:flex items-center gap-2 text-xs font-semibold text-[#0A1540] hover:text-[#283B8E] transition-colors"
              title="In partnership with Manipur International University"
            >
              <Image
                src="/brand/miu-seal.png"
                alt="Manipur International University seal"
                width={30}
                height={30}
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
              />
              <span className="leading-tight text-[11px] font-medium text-[#555F80] hidden sm:block">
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
                type="button"
                onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                aria-expanded={megaMenuOpen}
                className={`button-sm flex items-center gap-1.5 focus:outline-none transition-colors ${
                  megaMenuOpen || pathname.startsWith("/courses")
                    ? "bg-[#F4F6FB] text-[#283B8E] font-bold"
                    : "text-[#0A1540] hover:bg-[#F4F6FB]"
                }`}
              >
                <span>Programs</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    megaMenuOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Desktop Mega Menu Dropdown */}
              {megaMenuOpen && (
                <div className="absolute left-1/2 -translate-x-1/3 top-full pt-2 w-[780px] pointer-events-auto">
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
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors duration-150 flex items-center justify-between ${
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
                              className="p-3 rounded-xl bg-[#FAFBFD] hover:bg-[#F4F6FB] border border-[#E3E7F1] transition-colors duration-150 group flex flex-col justify-between"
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
                </div>
              )}
            </div>

            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.title}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`button-sm focus:outline-none transition-colors duration-150 ${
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
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Link
              href="/book-demo"
              className="button-sm btn-sun text-xs sm:text-sm font-bold px-3 sm:px-4 py-2"
            >
              Book free demo
            </Link>

            <Link
              href="/student"
              className="button-sm text-[#0A1540] hover:bg-[#F4F6FB] transition-colors duration-150 hidden md:inline-flex text-xs"
            >
              Student login
            </Link>

            {/* Mobile 3-Lines Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden w-11 h-11 flex items-center justify-center rounded-xl bg-[#F4F6FB] border border-[#E3E7F1] text-[#0A1540] hover:bg-[#E3E7F1] active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-[#283B8E]"
              aria-label="Open mobile navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <MenuIcon className="w-5 h-5 text-[#0A1540]" />
            </button>
          </div>
        </div>
      </header>

      {/* Standalone Full-Screen Mobile Drawer - Positioned outside header to avoid stacking context issues */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[99999] lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Drawer"
        >
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />

          {/* Drawer content panel */}
          <div className="relative w-full max-w-[340px] h-full bg-white shadow-2xl flex flex-col justify-between overflow-y-auto p-5 z-10 animate-in slide-in-from-right duration-200">
            {/* Top section: Brand Header & Close Button */}
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-[#E3E7F1]">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/brand/logo.png"
                    alt="Learners Track"
                    width={32}
                    height={32}
                    className="w-8 h-8 object-contain"
                  />
                  <div>
                    <span className="text-sm font-bold text-[#0A1540] block leading-tight">
                      Learners Track
                    </span>
                    <span className="text-[11px] text-[#555F80]">
                      Future ready institute
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#F4F6FB] border border-[#E3E7F1] text-[#0A1540] hover:bg-[#E3E7F1] active:scale-95 transition-all"
                  aria-label="Close menu"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* UGC University Partner Seal Banner */}
              <Link
                href="/miu"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3 rounded-xl bg-[#FAFBFD] border border-[#E3E7F1] hover:border-[#283B8E] transition-colors"
              >
                <Image
                  src="/brand/miu-seal.png"
                  alt="MIU Seal"
                  width={34}
                  height={34}
                  className="w-8 h-8 object-contain shrink-0"
                />
                <div>
                  <span className="caption-5 font-bold uppercase tracking-wider text-[#283B8E] block">
                    UGC Recognised Partner
                  </span>
                  <span className="text-xs font-bold text-[#0A1540] leading-tight block">
                    Manipur International University
                  </span>
                </div>
              </Link>

              {/* Navigation Links List */}
              <nav className="space-y-1" aria-label="Mobile menu links">
                {/* All Programs with Collapsible Tracks */}
                <div>
                  <button
                    type="button"
                    onClick={() => setMobileTracksOpen(!mobileTracksOpen)}
                    className="w-full flex items-center justify-between px-3 py-3 rounded-xl text-sm font-bold text-[#0A1540] hover:bg-[#F4F6FB] transition-colors text-left"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#283B8E]" />
                      <span>Programs & Tracks (22)</span>
                    </span>
                    <svg
                      className={`w-4 h-4 text-[#555F80] transition-transform ${
                        mobileTracksOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {mobileTracksOpen && (
                    <div className="pl-4 pr-1 py-1 space-y-1 bg-[#FAFBFD] rounded-xl border border-[#E3E7F1] my-1">
                      <Link
                        href="/courses"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block px-3 py-2 text-xs font-bold text-[#283B8E] hover:underline"
                      >
                        → View all 22 programs catalog
                      </Link>
                      {tracksList.map((t) => (
                        <Link
                          key={t}
                          href={`/courses?track=${encodeURIComponent(t)}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between px-3 py-1.5 text-xs text-[#555F80] hover:text-[#0A1540]"
                        >
                          <span>{t}</span>
                          <span className="caption-5 font-mono text-neutral-400">
                            {programs.filter((p) => p.track === t).length} courses
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* Primary Nav Links */}
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.title}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-[#F4F6FB] text-[#283B8E] font-bold"
                          : "text-[#0A1540] hover:bg-[#F4F6FB]"
                      }`}
                    >
                      <span>{link.title}</span>
                      <ArrowRightIcon className="w-3.5 h-3.5 text-[#555F80] opacity-60" />
                    </Link>
                  );
                })}

                {/* Student Login Link */}
                <Link
                  href="/student"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3 py-3 rounded-xl text-sm font-semibold text-[#0A1540] hover:bg-[#F4F6FB]"
                >
                  <span>Student Portal Login</span>
                  <span className="caption-5 font-mono text-[#555F80]">LMS →</span>
                </Link>
              </nav>
            </div>

            {/* Bottom Actions: Book Demo, Phone Call & WhatsApp */}
            <div className="pt-5 border-t border-[#E3E7F1] space-y-3">
              <Link
                href="/book-demo"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full button-md btn-sun text-center block font-bold text-sm shadow-md"
              >
                Book free demo class
              </Link>

              <div className="grid grid-cols-2 gap-2 text-center pt-1">
                <a
                  href="tel:+919646362327"
                  className="p-2.5 rounded-xl border border-[#E3E7F1] bg-[#FAFBFD] text-xs font-bold text-[#0A1540] hover:bg-[#F4F6FB] flex items-center justify-center gap-1.5"
                >
                  <svg className="w-3.5 h-3.5 text-[#0F7B57]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Call us</span>
                </a>

                <a
                  href="https://wa.me/919646362327"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl border border-[#E3E7F1] bg-[#FAFBFD] text-xs font-bold text-[#0F7B57] hover:bg-[#F4F6FB] flex items-center justify-center gap-1.5"
                >
                  <span className="w-2 h-2 rounded-full bg-[#0F7B57]" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <div className="text-center pt-1">
                <span className="caption-5 text-[#555F80]">
                  LT Supercom India Pvt Ltd · Hyderabad
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
