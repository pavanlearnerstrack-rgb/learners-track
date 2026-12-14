"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { CaretDown, ArrowRight, List } from "@phosphor-icons/react";
import { shortPrograms } from "@/lib/programs";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const megaColumns = [
  ["Development", "Business"],
  ["Data & AI", "Security"],
  ["Engineering", "Science"],
] as const;

const navLinks = [
  { title: "Advanced Diplomas", href: "/advanced-diploma" },
  { title: "B.Voc Degrees", href: "/bvoc" },
  { title: "MIU", href: "/miu" },
  { title: "Plans", href: "/plans" },
  { title: "Jobs", href: "/jobs" },
  { title: "Blog", href: "/blog" },
  { title: "About", href: "/about" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 left-0 right-0 z-50 transition-colors duration-200",
        scrolled || megaMenuOpen
          ? "bg-[#101B35]/95 backdrop-blur-md border-b border-white/15 shadow-sm"
          : "bg-[#101B35] border-b border-white/10"
      )}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Left: Official Learners Track Logo + Official MIU Seal */}
        <div className="flex items-center gap-2.5 min-w-0 shrink-0">
          <Link href="/" className="min-h-[44px] flex items-center gap-2 shrink-0">
            <span className="w-8 h-8 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
              <Image
                src="/brand/logo.png"
                alt="Learners Track official logo"
                width={28}
                height={28}
                priority
                className="w-6 h-6 object-contain"
              />
            </span>
            <span className="font-semibold text-sm tracking-tight text-white whitespace-nowrap">
              Learners Track
            </span>
          </Link>

          <span aria-hidden="true" className="h-5 w-px bg-white/15 shrink-0" />

          <Link
            href="/miu"
            className="min-h-[44px] inline-flex items-center gap-1.5 shrink-0"
            title="Manipur International University"
            aria-label="Manipur International University"
          >
            <span className="w-8 h-8 rounded-full bg-white p-0.5 flex items-center justify-center shrink-0">
              <Image
                src="/brand/miu-seal.png"
                alt="Manipur International University official seal"
                width={28}
                height={28}
                priority
                className="w-7 h-7 object-contain"
              />
            </span>
            <span className="text-xs font-semibold text-[#DCE6F8] hover:text-white whitespace-nowrap">
              MIU
            </span>
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main navigation">
          <button
            type="button"
            onClick={() => setMegaMenuOpen((v) => !v)}
            aria-expanded={megaMenuOpen}
            className={cn(
              "min-h-[40px] px-2.5 py-1.5 rounded-lg text-[13px] font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap",
              megaMenuOpen || isActive("/courses")
                ? "text-white bg-white/12 font-semibold"
                : "text-[#D4DEF0] hover:text-white hover:bg-white/5"
            )}
          >
            <span>Programs</span>
            <CaretDown
              size={12}
              weight="bold"
              className={cn("transition-transform duration-150", megaMenuOpen && "rotate-180")}
            />
          </button>

          {navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "min-h-[40px] px-2.5 py-1.5 rounded-lg text-[13px] font-medium inline-flex items-center transition-colors whitespace-nowrap",
                  active
                    ? "text-white bg-white/12 font-semibold"
                    : "text-[#D4DEF0] hover:text-white hover:bg-white/5"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Right: Student Login Utility + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/student"
            className="hidden xl:inline-flex text-xs font-medium text-[#B8C5DF] hover:text-white transition-colors whitespace-nowrap"
          >
            Student login
          </Link>

          <Link
            href="/book-demo"
            className="min-h-[40px] px-3.5 py-2 rounded-lg bg-[#2855C5] hover:bg-[#1E44A8] text-white font-semibold text-xs whitespace-nowrap hidden sm:inline-flex items-center justify-center transition-colors"
          >
            Book free demo
          </Link>

          <div className="lg:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                aria-label="Open navigation menu"
                className="w-11 h-11 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white"
              >
                <List size={20} weight="bold" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:max-w-md bg-white border-l border-[#E5E9F0] p-0 flex flex-col h-dvh text-[#101B35]"
              >
                <SheetHeader className="px-5 py-4 border-b border-[#E5E9F0] flex flex-row items-center justify-between">
                  <SheetTitle className="flex items-center gap-2.5 text-left">
                    <Image
                      src="/brand/logo.png"
                      alt="Learners Track"
                      width={26}
                      height={26}
                      className="w-6 h-6 object-contain"
                    />
                    <span className="font-semibold text-sm text-[#101B35]">Learners Track</span>
                    <span aria-hidden="true" className="h-4 w-px bg-[#E5E9F0]" />
                    <Image
                      src="/brand/miu-seal.png"
                      alt="MIU"
                      width={24}
                      height={24}
                      className="w-6 h-6 object-contain"
                    />
                  </SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto px-5 py-5 space-y-2">
                  {[
                    { title: "Programs (22)", href: "/courses" },
                    { title: "Advanced Diplomas (13)", href: "/advanced-diploma" },
                    { title: "B.Voc Degrees (12)", href: "/bvoc" },
                    { title: "MIU Partnership", href: "/miu" },
                    { title: "Plans", href: "/plans" },
                    { title: "Jobs", href: "/jobs" },
                    { title: "Blog", href: "/blog" },
                    { title: "About", href: "/about" },
                    { title: "Contact", href: "/contact" },
                    { title: "Student login", href: "/student" },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="min-h-[48px] px-4 rounded-xl bg-[#F5F7FB] border border-[#E5E9F0] flex items-center justify-between text-sm font-semibold text-[#101B35]"
                    >
                      <span>{item.title}</span>
                      <ArrowRight size={15} weight="bold" className="text-[#2855C5]" />
                    </Link>
                  ))}
                </div>

                <div className="p-5 border-t border-[#E5E9F0]">
                  <Link
                    href="/book-demo"
                    className="btn-primary min-h-[48px] w-full flex items-center justify-center text-sm"
                  >
                    Book free demo
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Simple 3-Column Programs Mega Menu */}
      {megaMenuOpen && (
        <div
          role="region"
          aria-label="Short Technical Programs menu"
          className="hidden lg:block absolute top-full left-0 right-0 bg-white border-b border-[#E5E9F0] shadow-xl text-[#101B35]"
        >
          <div className="max-w-[1200px] mx-auto px-6 py-6">
            <div className="grid grid-cols-3 gap-8">
              {megaColumns.map((pair, colIdx) => (
                <div key={colIdx} className="space-y-5">
                  {pair.map((track) => {
                    const items = shortPrograms.filter((p) => p.track === track);
                    return (
                      <div key={track} className="space-y-2">
                        <Link
                          href={`/courses?track=${encodeURIComponent(track)}`}
                          className="text-xs font-semibold uppercase tracking-wider text-[#2855C5] hover:underline block"
                        >
                          {track}
                        </Link>
                        <ul className="space-y-1">
                          {items.map((p) => (
                            <li key={p.slug}>
                              <Link
                                href={`/courses/${p.slug}`}
                                className="text-sm text-[#101B35] hover:text-[#2855C5] transition-colors block py-0.5"
                              >
                                {p.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-[#E5E9F0] flex items-center justify-between">
              <span className="text-xs text-[#687386]">
                {shortPrograms.length} mentor-led short technical programs
              </span>
              <Link
                href="/courses?type=short"
                className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1"
              >
                <span>All {shortPrograms.length} programs</span>
                <ArrowRight size={13} weight="bold" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
