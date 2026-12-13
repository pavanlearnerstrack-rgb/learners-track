"use client";

import React, { useState, useEffect } from "react";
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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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

const primaryNavLinks = [
  { title: "Degrees & diplomas", href: "/miu" },
  { title: "Plans", href: "/plans" },
  { title: "About", href: "/about" },
  { title: "Jobs", href: "/jobs" },
  { title: "Blog", href: "/blog" },
  { title: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [activeTrack, setActiveTrack] = useState<(typeof tracksList)[number]>("Development");
  const [mobileSection, setMobileSection] = useState<"short" | "diploma" | "bvoc" | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMegaMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activePrograms = programs.filter((p) => p.track === activeTrack);

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-line">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Brand Lockup */}
        <div className="flex items-center gap-2 min-w-0">
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-lg py-1 shrink-0"
            aria-label="Learners Track Home"
          >
            <Image
              src="/brand/logo.png"
              alt="Learners Track logo"
              width={36}
              height={36}
              priority
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
            />
            <div className="flex flex-col text-left">
              <span className="text-xs sm:text-sm font-bold text-brand-navy tracking-tight leading-tight whitespace-nowrap">
                Learners Track
              </span>
              <span className="text-[10px] text-slate hidden xl:block leading-tight">
                Future ready institute
              </span>
            </div>
          </Link>

          <span className="text-line hidden min-[440px]:inline select-none" aria-hidden="true">
            |
          </span>

          <Link
            href="/miu"
            className="hidden min-[440px]:flex items-center gap-1.5 text-xs font-medium text-brand-navy hover:text-brand-primary transition-colors py-1 px-1.5 rounded-lg shrink-0"
            title="UGC recognised partnership with Manipur International University"
          >
            <Image
              src="/brand/miu-seal.png"
              alt="Manipur International University seal"
              width={28}
              height={28}
              className="w-6 h-6 sm:w-7 sm:h-7 object-contain shrink-0"
            />
            <span className="leading-tight text-[10px] text-slate hidden sm:block">
              UGC Partner
              <strong className="text-brand-navy font-semibold block">MIU University</strong>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1" aria-label="Primary navigation">
          {/* 3-Column Programs Mega Menu */}
          <div
            className="relative"
            onMouseEnter={() => setMegaMenuOpen(true)}
            onMouseLeave={() => setMegaMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setMegaMenuOpen((prev) => !prev)}
              aria-expanded={megaMenuOpen}
              className={cn(
                "h-9 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                megaMenuOpen ||
                  pathname.startsWith("/courses") ||
                  pathname.startsWith("/advanced-diploma")
                  ? "bg-brand-tint text-brand-primary font-bold"
                  : "text-brand-navy hover:bg-brand-tint"
              )}
            >
              <span>Programs</span>
              <CaretDown
                size={13}
                weight="bold"
                className={cn("transition-transform duration-150", megaMenuOpen && "rotate-180")}
              />
            </button>

            {megaMenuOpen && (
              <div className="absolute left-0 top-full pt-2 w-[920px] max-w-[92vw] z-50">
                <div className="bg-white border border-line rounded-2xl p-5 shadow-2xl grid grid-cols-12 gap-5">
                  {/* Column 1: Short Programs by 6 Tracks */}
                  <div className="col-span-5 border-r border-line pr-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-brand-primary">
                        Short programs (22)
                      </span>
                      <Link
                        href="/courses?type=short"
                        onClick={() => setMegaMenuOpen(false)}
                        className="text-[11px] font-semibold text-brand-primary hover:underline inline-flex items-center gap-1"
                      >
                        <span>All 22</span>
                        <ArrowRight size={11} weight="bold" />
                      </Link>
                    </div>

                    <div className="flex flex-wrap gap-1">
                      {tracksList.map((track) => (
                        <button
                          key={track}
                          type="button"
                          onMouseEnter={() => setActiveTrack(track)}
                          onClick={() => setActiveTrack(track)}
                          className={cn(
                            "px-2 py-1 rounded-md text-[11px] font-semibold transition-colors",
                            activeTrack === track
                              ? "bg-brand-navy text-white"
                              : "bg-brand-tint text-slate hover:text-brand-navy"
                          )}
                        >
                          {track}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1.5 max-h-[260px] overflow-y-auto pr-1">
                      {activePrograms.map((p) => (
                        <Link
                          key={p.slug}
                          href={`/courses/${p.slug}`}
                          onClick={() => setMegaMenuOpen(false)}
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-brand-tint border border-transparent hover:border-line transition-colors"
                        >
                          <div className="min-w-0 pr-2">
                            <span className="text-xs font-semibold text-brand-navy block truncate">
                              {p.name}
                            </span>
                            <span className="text-[10px] text-slate">{p.duration}</span>
                          </div>
                          <span className="text-[11px] font-mono font-bold text-brand-primary tabular-nums shrink-0">
                            {p.smartFee}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Advanced Diplomas (13) */}
                  <div className="col-span-4 border-r border-line pr-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-brand-primary">
                        Advanced diplomas (13)
                      </span>
                      <Link
                        href="/advanced-diploma"
                        onClick={() => setMegaMenuOpen(false)}
                        className="text-[11px] font-semibold text-brand-primary hover:underline inline-flex items-center gap-1"
                      >
                        <span>View hub</span>
                        <ArrowRight size={11} weight="bold" />
                      </Link>
                    </div>

                    <div className="space-y-1 max-h-[300px] overflow-y-auto pr-1">
                      {diplomaCatalog.map((d) => (
                        <Link
                          key={d.slug}
                          href={d.href}
                          onClick={() => setMegaMenuOpen(false)}
                          className="flex items-center justify-between p-1.5 rounded-lg hover:bg-brand-tint transition-colors"
                        >
                          <span className="text-[11px] font-medium text-brand-navy truncate pr-2">
                            {d.name}
                          </span>
                          <span className="text-[10px] font-mono font-semibold text-slate tabular-nums shrink-0">
                            {d.feeLabel}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Column 3: B.Voc Degrees (12) */}
                  <div className="col-span-3 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider font-bold text-brand-primary">
                        B.Voc degrees (12)
                      </span>
                      <Link
                        href="/miu"
                        onClick={() => setMegaMenuOpen(false)}
                        className="text-[11px] font-semibold text-brand-primary hover:underline inline-flex items-center gap-1"
                      >
                        <span>MIU hub</span>
                        <ArrowRight size={11} weight="bold" />
                      </Link>
                    </div>

                    <div className="space-y-1 max-h-[300px] overflow-y-auto pr-1">
                      {bvocCatalog.map((bvoc) => (
                        <Link
                          key={bvoc.slug}
                          href={bvoc.href}
                          onClick={() => setMegaMenuOpen(false)}
                          className="block p-1.5 rounded-lg text-[11px] font-medium text-brand-navy hover:bg-brand-tint truncate transition-colors"
                        >
                          {bvoc.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {primaryNavLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "h-9 px-2.5 rounded-lg text-xs font-semibold inline-flex items-center whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary",
                  isActive
                    ? "bg-brand-tint text-brand-primary font-bold"
                    : "text-brand-navy hover:bg-brand-tint"
                )}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions + Mobile Sheet */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/student"
            className="hidden md:inline-flex h-9 px-2.5 items-center rounded-lg text-xs font-semibold text-brand-navy hover:bg-brand-tint transition-colors whitespace-nowrap"
          >
            Student login
          </Link>

          <Link
            href="/book-demo"
            className="btn-sun h-9 sm:h-10 px-3 sm:px-4 text-xs font-bold inline-flex items-center justify-center whitespace-nowrap min-h-[44px] sm:min-h-[38px]"
          >
            Book free demo
          </Link>

          {/* Mobile Drawer via shadcn Sheet */}
          <div className="lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                aria-label="Open navigation menu"
                className="w-11 h-11 inline-flex items-center justify-center rounded-xl bg-brand-tint border border-line text-brand-navy hover:bg-line/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                <List size={22} weight="bold" />
              </SheetTrigger>

              <SheetContent side="right" className="w-full max-w-[360px] p-0 flex flex-col bg-white">
                <SheetHeader className="p-4 border-b border-line text-left">
                  <div className="flex items-center gap-2.5 pr-8">
                    <Image
                      src="/brand/logo.png"
                      alt="Learners Track logo"
                      width={32}
                      height={32}
                      className="w-8 h-8 object-contain"
                    />
                    <div>
                      <SheetTitle className="text-sm font-bold text-brand-navy">
                        Learners Track
                      </SheetTitle>
                      <p className="text-[11px] text-slate">
                        47 career programs, diplomas and degrees
                      </p>
                    </div>
                  </div>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                  {/* MIU Partner Chip */}
                  <Link
                    href="/miu"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface-subtle border border-line hover:border-brand-primary transition-colors min-h-[48px]"
                  >
                    <Image
                      src="/brand/miu-seal.png"
                      alt="Manipur International University seal"
                      width={32}
                      height={32}
                      className="w-8 h-8 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-primary block">
                        UGC Recognised Partner
                      </span>
                      <span className="text-xs font-bold text-brand-navy block truncate">
                        Manipur International University
                      </span>
                    </div>
                  </Link>

                  {/* Collapsible Program Groups (48px rows) */}
                  <div className="border border-line rounded-xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileSection(mobileSection === "short" ? null : "short")
                      }
                      className="w-full min-h-[48px] px-3.5 flex items-center justify-between text-sm font-bold text-brand-navy bg-white hover:bg-brand-tint"
                    >
                      <span>Short programs (22)</span>
                      <CaretDown
                        size={16}
                        className={cn(
                          "transition-transform",
                          mobileSection === "short" && "rotate-180"
                        )}
                      />
                    </button>
                    {mobileSection === "short" && (
                      <div className="bg-surface-subtle border-t border-line px-3.5 py-2 space-y-1">
                        <Link
                          href="/courses?type=short"
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between min-h-[44px] text-xs font-bold text-brand-primary"
                        >
                          <span>All 22 short programs</span>
                          <ArrowRight size={14} />
                        </Link>
                        {tracksList.map((t) => (
                          <Link
                            key={t}
                            href={`/courses?type=short&track=${encodeURIComponent(t)}`}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between min-h-[44px] text-xs text-slate hover:text-brand-navy"
                          >
                            <span>{t}</span>
                            <Badge variant="secondary" className="text-[10px]">
                              {programs.filter((p) => p.track === t).length}
                            </Badge>
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className="border-t border-line">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSection(mobileSection === "diploma" ? null : "diploma")
                        }
                        className="w-full min-h-[48px] px-3.5 flex items-center justify-between text-sm font-bold text-brand-navy bg-white hover:bg-brand-tint"
                      >
                        <span>Advanced diplomas (13)</span>
                        <CaretDown
                          size={16}
                          className={cn(
                            "transition-transform",
                            mobileSection === "diploma" && "rotate-180"
                          )}
                        />
                      </button>
                      {mobileSection === "diploma" && (
                        <div className="bg-surface-subtle border-t border-line px-3.5 py-2 space-y-1">
                          <Link
                            href="/advanced-diploma"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between min-h-[44px] text-xs font-bold text-brand-primary"
                          >
                            <span>All 13 advanced diplomas</span>
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                      )}
                    </div>

                    <div className="border-t border-line">
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSection(mobileSection === "bvoc" ? null : "bvoc")
                        }
                        className="w-full min-h-[48px] px-3.5 flex items-center justify-between text-sm font-bold text-brand-navy bg-white hover:bg-brand-tint"
                      >
                        <span>B.Voc degrees with MIU (12)</span>
                        <CaretDown
                          size={16}
                          className={cn(
                            "transition-transform",
                            mobileSection === "bvoc" && "rotate-180"
                          )}
                        />
                      </button>
                      {mobileSection === "bvoc" && (
                        <div className="bg-surface-subtle border-t border-line px-3.5 py-2 space-y-1">
                          <Link
                            href="/miu"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center justify-between min-h-[44px] text-xs font-bold text-brand-primary"
                          >
                            <span>Explore B.Voc hub</span>
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Navigation Links (48px tap targets) */}
                  <nav className="space-y-1 pt-1" aria-label="Mobile menu">
                    <Link
                      href="/courses"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-3.5 min-h-[48px] rounded-xl text-sm font-semibold text-brand-navy hover:bg-brand-tint"
                    >
                      <span>Catalogue (All 47 programs)</span>
                      <ArrowRight size={16} className="text-slate" />
                    </Link>

                    {primaryNavLinks.map((item) => {
                      const active = pathname === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center justify-between px-3.5 min-h-[48px] rounded-xl text-sm font-semibold",
                            active
                              ? "bg-brand-tint text-brand-primary font-bold"
                              : "text-brand-navy hover:bg-brand-tint"
                          )}
                        >
                          <span>{item.title}</span>
                          <ArrowRight size={16} className="text-slate" />
                        </Link>
                      );
                    })}

                    <Link
                      href="/career-advisor"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-3.5 min-h-[48px] rounded-xl text-sm font-semibold text-brand-navy hover:bg-brand-tint"
                    >
                      <span>Career guide (FAQ)</span>
                      <GraduationCap size={16} className="text-brand-primary" />
                    </Link>

                    <Link
                      href="/student"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-3.5 min-h-[48px] rounded-xl text-sm font-semibold text-brand-navy hover:bg-brand-tint"
                    >
                      <span>Student portal</span>
                      <ArrowRight size={16} className="text-slate" />
                    </Link>
                  </nav>
                </div>

                {/* Drawer Footer Actions */}
                <div className="p-4 border-t border-line space-y-2.5 bg-surface-subtle">
                  <Link
                    href="/book-demo"
                    onClick={() => setMobileOpen(false)}
                    className="btn-sun w-full min-h-[48px] flex items-center justify-center text-sm font-bold"
                  >
                    Book a free demo class
                  </Link>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href="tel:+919646362327"
                      className="min-h-[44px] rounded-xl border border-line bg-white text-xs font-bold text-brand-navy flex items-center justify-center gap-1.5"
                    >
                      <Phone size={15} weight="bold" className="text-brand-primary" />
                      <span>Call us</span>
                    </a>
                    <a
                      href="https://wa.me/919646362327"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] rounded-xl border border-line bg-white text-xs font-bold text-ok flex items-center justify-center gap-1.5"
                    >
                      <WhatsappLogo size={16} weight="fill" />
                      <span>WhatsApp</span>
                    </a>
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
