"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  CaretDown,
  ArrowRight,
  List,
  WhatsappLogo,
  GraduationCap,
} from "@phosphor-icons/react";
import { programs, diplomaCatalog, bvocCatalog } from "@/lib/programs";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const tracksList = [
  "Development",
  "Data & AI",
  "Engineering",
  "Security",
  "Business",
  "Science",
] as const;

const navLinks = [
  { title: "Advanced diplomas", href: "/advanced-diploma" },
  { title: "B.Voc degrees", href: "/bvoc" },
  { title: "MIU", href: "/miu" },
  { title: "Plans", href: "/plans" },
  { title: "Jobs", href: "/jobs" },
  { title: "Blog", href: "/blog" },
  { title: "About", href: "/about" },
  { title: "Contact", href: "/contact" },
  { title: "Student login", href: "/student" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openTrackGroup, setOpenTrackGroup] = useState<string | null>("Development");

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
    <header className="sticky top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E6EAF1]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Left: Official Learners Track Logo + Official MIU Logo */}
        <div className="flex items-center gap-3 sm:gap-4 min-w-0 shrink-0">
          <Link href="/" className="min-h-[44px] flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <Image
              src="/brand/logo.png"
              alt="Learners Track official logo"
              width={36}
              height={36}
              priority
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
            />
            <span className="font-semibold text-[15px] sm:text-base tracking-tight text-[#101B35] whitespace-nowrap">
              Learners Track
            </span>
          </Link>

          <span aria-hidden="true" className="h-5 sm:h-6 w-px bg-[#E5E9F0] shrink-0" />

          <Link
            href="/miu"
            className="min-h-[44px] inline-flex items-center gap-2 group shrink-0"
            title="Manipur International University"
            aria-label="Manipur International University"
          >
            <Image
              src="/brand/miu-seal.png"
              alt="Manipur International University official logo"
              width={36}
              height={36}
              priority
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
            />
            <span className="font-semibold text-xs sm:text-[13px] tracking-tight text-[#101B35] group-hover:text-[#2855C5] transition-colors whitespace-nowrap">
              MIU
            </span>
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main navigation">
          <div className="relative">
            <button
              type="button"
              onClick={() => setMegaMenuOpen((v) => !v)}
              aria-expanded={megaMenuOpen}
              className={cn(
                "min-h-[40px] px-3 py-1.5 rounded-lg text-[13px] font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap",
                megaMenuOpen || isActive("/courses")
                  ? "text-[#2855C5] bg-[#EEF2FA] font-semibold"
                  : "text-[#101B35] hover:text-[#2855C5] hover:bg-[#F6F8FC]"
              )}
            >
              <span>Programs</span>
              <CaretDown
                size={13}
                weight="bold"
                className={cn("transition-transform duration-200", megaMenuOpen && "rotate-180")}
              />
            </button>
          </div>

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
                    ? "text-[#2855C5] bg-[#EEF2FA] font-semibold"
                    : "text-[#596579] hover:text-[#101B35] hover:bg-[#F6F8FC]"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Right: Single Primary Action + Mobile Drawer */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/book-demo"
            className="btn-primary min-h-[40px] px-3.5 sm:px-4 py-2 text-xs whitespace-nowrap hidden sm:inline-flex items-center justify-center"
          >
            Book free demo
          </Link>

          <div className="xl:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                aria-label="Open navigation menu"
                className="w-11 h-11 rounded-lg bg-[#F6F8FC] border border-[#E6EAF1] flex items-center justify-center text-[#101B35] hover:border-[#2855C5]"
              >
                <List size={21} weight="bold" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:max-w-md bg-white border-l border-[#E6EAF1] p-0 flex flex-col h-dvh text-[#101B35]"
              >
                <SheetHeader className="px-5 py-4 border-b border-[#E6EAF1] flex flex-row items-center justify-between">
                  <SheetTitle className="flex items-center gap-3 text-left">
                    <span className="inline-flex items-center gap-2">
                      <Image
                        src="/brand/logo.png"
                        alt="Learners Track official logo"
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain"
                      />
                      <span className="font-semibold text-sm text-[#101B35]">Learners Track</span>
                    </span>
                    <span aria-hidden="true" className="h-5 w-px bg-[#E5E9F0]" />
                    <span className="inline-flex items-center gap-1.5">
                      <Image
                        src="/brand/miu-seal.png"
                        alt="Manipur International University official logo"
                        width={28}
                        height={28}
                        className="w-7 h-7 object-contain"
                      />
                      <span className="font-semibold text-xs text-[#101B35]">MIU</span>
                    </span>
                  </SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
                  {/* Pathways Quick Links */}
                  <div className="space-y-2">
                    <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5] block">
                      All 47 Programs
                    </span>
                    <div className="grid grid-cols-1 gap-2">
                      <Link
                        href="/courses"
                        className="min-h-[46px] px-4 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] flex items-center justify-between text-sm font-semibold text-[#101B35]"
                      >
                        <span>Full 47 Program Catalogue</span>
                        <ArrowRight size={15} weight="bold" className="text-[#2855C5]" />
                      </Link>
                      <Link
                        href="/advanced-diploma"
                        className="min-h-[46px] px-4 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] flex items-center justify-between text-sm font-medium text-[#101B35]"
                      >
                        <span>MIU Advanced Diplomas (13)</span>
                        <ArrowRight size={15} weight="bold" className="text-[#2855C5]" />
                      </Link>
                      <Link
                        href="/bvoc"
                        className="min-h-[46px] px-4 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] flex items-center justify-between text-sm font-medium text-[#101B35]"
                      >
                        <span>UGC Recognised B.Voc Degrees (12)</span>
                        <ArrowRight size={15} weight="bold" className="text-[#2855C5]" />
                      </Link>
                    </div>
                  </div>

                  {/* Short Programs Accordion */}
                  <div className="space-y-2">
                    <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#596579] block">
                      Short Programs by Track (22)
                    </span>
                    <div className="space-y-1.5">
                      {tracksList.map((tr) => {
                        const isOpen = openTrackGroup === tr;
                        const items = programs.filter((p) => p.track === tr);
                        return (
                          <div key={tr} className="rounded-xl border border-[#E6EAF1] bg-white overflow-hidden">
                            <button
                              type="button"
                              onClick={() => setOpenTrackGroup(isOpen ? null : tr)}
                              className="w-full min-h-[46px] px-4 flex items-center justify-between text-sm font-semibold text-[#101B35]"
                            >
                              <span>
                                {tr} ({items.length})
                              </span>
                              <CaretDown
                                size={15}
                                weight="bold"
                                className={cn("transition-transform", isOpen && "rotate-180")}
                              />
                            </button>
                            {isOpen && (
                              <div className="px-3 pb-3 space-y-1 border-t border-[#E6EAF1] bg-[#F6F8FC] pt-2">
                                {items.map((p) => (
                                  <Link
                                    key={p.slug}
                                    href={`/courses/${p.slug}`}
                                    className="min-h-[42px] px-3 py-1.5 rounded-lg hover:bg-white flex items-center justify-between text-xs font-medium text-[#101B35]"
                                  >
                                    <span>{p.name}</span>
                                    <span className="font-semibold text-[#2855C5] tabular-nums">
                                      {p.smartFee}
                                    </span>
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Navigation Links */}
                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#596579] block mb-2">
                      Explore Institute
                    </span>
                    {navLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="min-h-[46px] px-3.5 rounded-xl hover:bg-[#F6F8FC] flex items-center justify-between text-sm font-medium text-[#101B35]"
                      >
                        <span>{item.title}</span>
                        <ArrowRight size={14} className="text-[#596579]" />
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="p-4 border-t border-[#E6EAF1] bg-[#F6F8FC] space-y-2.5">
                  <Link
                    href="/book-demo"
                    className="btn-primary min-h-[48px] w-full text-sm inline-flex items-center justify-center gap-2"
                  >
                    <span>Book a free demo class</span>
                    <ArrowRight size={15} weight="bold" />
                  </Link>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/career-advisor"
                      className="btn-secondary min-h-[44px] text-xs font-semibold inline-flex items-center justify-center"
                    >
                      Track Advisor
                    </Link>
                    <a
                      href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20would%20like%20counselling."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary min-h-[44px] text-xs font-semibold text-[#0F6E4E] inline-flex items-center justify-center gap-1.5"
                    >
                      <WhatsappLogo size={15} weight="fill" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      {/* Desktop Programs Mega Menu */}
      {megaMenuOpen && (
        <div className="hidden xl:block border-t border-[#E6EAF1] bg-white shadow-lg">
          <div className="max-w-[1320px] mx-auto px-6 py-7 grid grid-cols-12 gap-8">
            {/* Column 1: 22 Short Programs across 6 tracks */}
            <div className="col-span-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5]">
                  Short Technical Programs (22)
                </span>
                <Link
                  href="/courses?type=short"
                  className="text-xs font-semibold text-[#2855C5] hover:underline"
                >
                  View all 22 →
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {tracksList.map((track) => (
                  <div key={track} className="space-y-1.5">
                    <span className="text-xs font-semibold text-[#101B35] block">{track}</span>
                    <ul className="space-y-1">
                      {programs
                        .filter((p) => p.track === track)
                        .map((p) => (
                          <li key={p.slug}>
                            <Link
                              href={`/courses/${p.slug}`}
                              className="text-xs text-[#596579] hover:text-[#2855C5] block py-0.5 truncate"
                            >
                              {p.name}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Column 2: 13 Advanced Diplomas */}
            <div className="col-span-4 border-l border-[#E6EAF1] pl-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5]">
                  MIU Advanced Diplomas (13)
                </span>
                <Link
                  href="/advanced-diploma"
                  className="text-xs font-semibold text-[#2855C5] hover:underline"
                >
                  View all 13 →
                </Link>
              </div>
              <ul className="space-y-1.5">
                {diplomaCatalog.slice(0, 7).map((d) => (
                  <li key={d.slug}>
                    <Link
                      href={`/advanced-diploma/${d.slug}`}
                      className="text-xs text-[#596579] hover:text-[#2855C5] flex items-center justify-between gap-2 py-0.5"
                    >
                      <span className="truncate">{d.name}</span>
                      <span className="font-semibold text-[#101B35] shrink-0 tabular-nums">
                        {d.smartFee}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/advanced-diploma"
                className="text-xs font-semibold text-[#2855C5] hover:underline inline-block pt-1"
              >
                + 6 more diplomas &amp; certifications
              </Link>
            </div>

            {/* Column 3: 12 UGC B.Voc Degrees */}
            <div className="col-span-3 border-l border-[#E6EAF1] pl-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#101B35]">
                  UGC B.Voc Degrees (12)
                </span>
                <Link
                  href="/bvoc"
                  className="text-xs font-semibold text-[#2855C5] hover:underline"
                >
                  View 12 →
                </Link>
              </div>
              <ul className="space-y-1.5">
                {bvocCatalog.slice(0, 6).map((b) => (
                  <li key={b.slug}>
                    <Link
                      href={`/miu/${b.slug}`}
                      className="text-xs text-[#596579] hover:text-[#2855C5] block py-0.5 truncate"
                    >
                      {b.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/miu"
                  className="p-3 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] hover:border-[#2855C5] flex items-center gap-2.5 text-xs font-semibold text-[#101B35] transition-colors"
                >
                  <GraduationCap size={18} weight="bold" className="text-[#2855C5] shrink-0" />
                  <span>MIU Partnership Hub</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
