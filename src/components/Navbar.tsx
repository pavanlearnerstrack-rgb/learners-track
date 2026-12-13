"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  CaretDown,
  ArrowRight,
  List,
  Phone,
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
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const currentY = window.scrollY || 0;
      setScrolled(currentY > 24);
      if (!reduced && !megaMenuOpen && !mobileMenuOpen) {
        if (currentY > 110 && currentY > lastScrollY.current + 6) {
          setNavHidden(true);
        } else if (currentY < lastScrollY.current - 6 || currentY <= 40) {
          setNavHidden(false);
        }
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [megaMenuOpen, mobileMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        scrolled || megaMenuOpen
          ? "glass-nav"
          : "bg-transparent border-b border-transparent",
        navHidden && !megaMenuOpen && !mobileMenuOpen ? "-translate-y-full" : "translate-y-0"
      )}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
        {/* Left: Real Logo + MIU Seal Chip */}
        <div className="flex items-center gap-2.5 min-w-0 shrink-0">
          <Link href="/" className="min-h-[44px] flex items-center gap-2.5 group shrink-0">
            <Image
              src="/brand/logo.png"
              alt="Learners Track official logo"
              width={36}
              height={36}
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
              priority
            />
            <span className="text-sm sm:text-[15px] font-semibold text-white tracking-tight whitespace-nowrap">
              Learners Track
            </span>
          </Link>

          <Link
            href="/miu"
            className="hidden sm:inline-flex 2xl:inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] hover:border-[#38CFEA]/45 transition-colors shrink-0"
            title="UGC Recognised Partnership with Manipur International University"
          >
            <Image
              src="/brand/miu-seal.png"
              alt="Manipur International University seal"
              width={20}
              height={20}
              className="w-5 h-5 rounded-full bg-white object-contain p-0.5 shrink-0"
            />
            <span className="text-[10px] font-medium text-[#B6C3E0] whitespace-nowrap">
              UGC · MIU
            </span>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-1">
          <div className="relative">
            <button
              type="button"
              onClick={() => setMegaMenuOpen((v) => !v)}
              aria-expanded={megaMenuOpen}
              aria-controls="mega-menu-programs"
              className={cn(
                "flex items-center gap-1 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap min-h-[40px]",
                megaMenuOpen || isActive("/courses")
                  ? "text-[#38CFEA] bg-white/[0.08]"
                  : "text-[#D4DFF7] hover:text-white hover:bg-white/[0.06]"
              )}
            >
              <span>Programs</span>
              <CaretDown
                size={12}
                weight="bold"
                className={cn("transition-transform duration-200", megaMenuOpen && "rotate-180")}
              />
            </button>

            {megaMenuOpen && (
              <>
                <div
                  className="fixed inset-0 top-[72px] bg-black/50 z-40"
                  onClick={() => setMegaMenuOpen(false)}
                />
                <div
                  id="mega-menu-programs"
                  className="fixed left-4 right-4 max-w-[1160px] mx-auto top-[78px] rounded-3xl glass-panel border border-white/[0.14] shadow-2xl p-6 lg:p-8 z-50"
                >
                  <div className="grid grid-cols-12 gap-6">
                    {/* Column 1: 22 Short Programs by 6 Tracks */}
                    <div className="col-span-6 pr-5 border-r border-white/[0.1]">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#38CFEA]">
                          Short Technical Programs (22)
                        </span>
                        <Link
                          href="/courses?type=short"
                          onClick={() => setMegaMenuOpen(false)}
                          className="text-xs font-medium text-white hover:text-[#38CFEA] flex items-center gap-1"
                        >
                          <span>View all</span>
                          <ArrowRight size={12} weight="bold" />
                        </Link>
                      </div>

                      <div className="grid grid-cols-2 gap-x-5 gap-y-3.5">
                        {tracksList.map((track) => {
                          const items = programs.filter((p) => p.track === track);
                          return (
                            <div key={track}>
                              <span className="text-[11px] font-semibold text-white block mb-1">
                                {track}
                              </span>
                              <ul className="space-y-0.5">
                                {items.map((p) => (
                                  <li key={p.slug}>
                                    <Link
                                      href={`/courses/${p.slug}`}
                                      onClick={() => setMegaMenuOpen(false)}
                                      className="text-[12px] text-[#B6C3E0] hover:text-white flex items-center justify-between py-0.5 gap-2"
                                    >
                                      <span className="truncate">{p.name}</span>
                                      <span className="text-[11px] font-mono text-[#38CFEA] shrink-0 tabular-nums">
                                        {p.smartFee}
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Column 2: 13 Advanced Diplomas */}
                    <div className="col-span-3 pr-5 border-r border-white/[0.1]">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#38CFEA]">
                          Advanced Diplomas (13)
                        </span>
                        <Link
                          href="/advanced-diploma"
                          onClick={() => setMegaMenuOpen(false)}
                          className="text-xs font-medium text-white hover:text-[#38CFEA]"
                        >
                          All →
                        </Link>
                      </div>
                      <ul className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
                        {diplomaCatalog.map((d) => (
                          <li key={d.slug}>
                            <Link
                              href={d.href}
                              onClick={() => setMegaMenuOpen(false)}
                              className="text-[12px] text-[#B6C3E0] hover:text-white block leading-snug py-0.5"
                            >
                              {d.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Column 3: 12 B.Voc Degrees */}
                    <div className="col-span-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#38CFEA]">
                            B.Voc Degrees (12)
                          </span>
                          <Link
                            href="/bvoc"
                            onClick={() => setMegaMenuOpen(false)}
                            className="text-xs font-medium text-white hover:text-[#38CFEA]"
                          >
                            All →
                          </Link>
                        </div>
                        <ul className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
                          {bvocCatalog.map((b) => (
                            <li key={b.slug}>
                              <Link
                                href={b.href}
                                onClick={() => setMegaMenuOpen(false)}
                                className="text-[12px] text-[#B6C3E0] hover:text-white block leading-snug py-0.5"
                              >
                                {b.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 mt-3 border-t border-white/[0.1] space-y-2">
                        <Link
                          href="/courses"
                          onClick={() => setMegaMenuOpen(false)}
                          className="btn-electric w-full py-2.5 px-3 text-xs flex items-center justify-center gap-1.5"
                        >
                          <span>Full 47 Program Catalogue</span>
                          <ArrowRight size={13} weight="bold" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap min-h-[40px] flex items-center",
                isActive(item.href)
                  ? "text-[#38CFEA] bg-white/[0.08]"
                  : "text-[#D4DFF7] hover:text-white hover:bg-white/[0.06]"
              )}
            >
              {item.title}
            </Link>
          ))}
        </nav>

        {/* Right: Single Primary CTA + Mobile Sheet Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/book-demo"
            className="btn-electric min-h-[40px] px-3.5 sm:px-4 py-2 text-xs sm:text-[13px] inline-flex items-center justify-center whitespace-nowrap"
          >
            Book free demo
          </Link>

          <div className="xl:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger
                aria-label="Open navigation menu"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl border border-white/[0.16] text-white bg-white/[0.06] hover:bg-white/[0.12] transition-colors"
              >
                <List size={22} weight="bold" />
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-full sm:max-w-md h-[100dvh] p-0 flex flex-col bg-[#040816]/95 backdrop-blur-2xl text-white border-l border-white/[0.12]"
              >
                <SheetHeader className="p-4 border-b border-white/[0.1] flex flex-row items-center justify-between text-left">
                  <SheetTitle className="flex items-center gap-2.5 text-white">
                    <Image
                      src="/brand/logo.png"
                      alt="Learners Track"
                      width={30}
                      height={30}
                      className="w-7 h-7 object-contain"
                    />
                    <span className="text-base font-semibold">Learners Track</span>
                  </SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                  <Link
                    href="/courses"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between min-h-[48px] px-4 rounded-xl bg-white/[0.06] border border-white/[0.12] text-sm font-semibold text-white"
                  >
                    <span>All 47 Career Programs</span>
                    <ArrowRight size={16} weight="bold" className="text-[#38CFEA]" />
                  </Link>

                  <div className="rounded-xl border border-white/[0.1] bg-white/[0.03] overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenTrackGroup(openTrackGroup ? null : "Development")
                      }
                      className="w-full min-h-[48px] px-4 flex items-center justify-between text-sm font-semibold text-white"
                    >
                      <span>Short programs by 6 tracks (22)</span>
                      <CaretDown
                        size={16}
                        className={cn(
                          "transition-transform",
                          openTrackGroup ? "rotate-180" : ""
                        )}
                      />
                    </button>
                    {openTrackGroup && (
                      <div className="px-4 pb-3 pt-1 space-y-3 border-t border-white/[0.08]">
                        {tracksList.map((t) => (
                          <div key={t}>
                            <span className="text-[11px] font-semibold uppercase text-[#38CFEA] block mb-1">
                              {t}
                            </span>
                            <div className="flex flex-col gap-1">
                              {programs
                                .filter((p) => p.track === t)
                                .map((p) => (
                                  <Link
                                    key={p.slug}
                                    href={`/courses/${p.slug}`}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="text-xs text-[#B6C3E0] hover:text-white py-1.5 flex items-center justify-between"
                                  >
                                    <span>{p.name}</span>
                                    <span className="font-mono text-[#38CFEA] tabular-nums">
                                      {p.smartFee}
                                    </span>
                                  </Link>
                                ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-1.5 pt-2">
                    {navLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between min-h-[48px] px-4 rounded-xl text-sm font-medium border",
                          isActive(item.href)
                            ? "bg-white/[0.1] border-[#38CFEA]/40 text-white"
                            : "border-transparent hover:bg-white/[0.05] text-[#D4DFF7]"
                        )}
                      >
                        <span>{item.title}</span>
                        <ArrowRight size={14} className="text-[#B6C3E0]" />
                      </Link>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-white/[0.1] space-y-2.5">
                    <Link
                      href="/miu"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.05] border border-white/[0.1]"
                    >
                      <Image
                        src="/brand/miu-seal.png"
                        alt="MIU seal"
                        width={28}
                        height={28}
                        className="w-7 h-7 rounded-full bg-white object-contain p-0.5"
                      />
                      <div className="text-xs">
                        <strong className="block text-white font-semibold">
                          MIU University Partnership
                        </strong>
                        <span className="text-[#B6C3E0]">
                          UGC Recognised · NSQF L4 to L7
                        </span>
                      </div>
                    </Link>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href="tel:+919646362327"
                        className="flex items-center justify-center gap-2 min-h-[44px] rounded-xl border border-white/[0.14] text-xs font-semibold text-white bg-white/[0.05]"
                      >
                        <Phone size={15} weight="bold" />
                        <span>Call Advisor</span>
                      </a>
                      <a
                        href="https://wa.me/919646362327"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-[#10B981]/20 border border-[#10B981]/40 text-xs font-semibold text-[#6EE7B7]"
                      >
                        <WhatsappLogo size={16} weight="fill" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <Link
                      href="/book-demo"
                      onClick={() => setMobileMenuOpen(false)}
                      className="btn-electric min-h-[48px] w-full text-sm flex items-center justify-center gap-2"
                    >
                      <GraduationCap size={16} weight="bold" />
                      <span>Book a free demo class</span>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
