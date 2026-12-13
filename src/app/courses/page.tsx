"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  MagnifyingGlass,
  ArrowRight,
  Clock,
  Scales,
  SlidersHorizontal,
  X,
  GraduationCap,
} from "@phosphor-icons/react";
import { allPrograms, Program, ProgramKind, trackBadgeColors } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const tracksList = [
  "All",
  "Development",
  "Data & AI",
  "Engineering",
  "Security",
  "Business",
  "Science",
] as const;

const durationOptions = [
  { value: "all", label: "All durations" },
  { value: "short-3-4", label: "3 to 4 months" },
  { value: "6-months", label: "6 months" },
  { value: "9-months", label: "9 months" },
  { value: "12-months", label: "12 months" },
  { value: "3-years", label: "3 years (B.Voc)" },
];

const feeRangeOptions = [
  { value: "all", label: "All fee ranges" },
  { value: "under-10k", label: "₹5,999 to ₹9,999" },
  { value: "diploma-47-80", label: "₹47,000 to ₹80,000" },
  { value: "bvoc-180", label: "₹1,80,000 (3 years)" },
  { value: "call", label: "Fee on counselling call" },
];

function CoursesCatalogInner() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialType = (searchParams.get("type") as "all" | ProgramKind) || "all";
  const initialTrack = searchParams.get("track") || "All";
  const initialDuration = searchParams.get("duration") || "all";
  const initialFee = searchParams.get("fee") || "all";
  const initialQ = searchParams.get("q") || "";
  const initialSort = (searchParams.get("sort") as "default" | "fee-asc" | "fee-desc" | "duration") || "default";

  const [programType, setProgramType] = useState<"all" | ProgramKind>(
    ["all", "short", "diploma", "bvoc"].includes(initialType) ? initialType : "all"
  );
  const [selectedTrack, setSelectedTrack] = useState<string>(initialTrack);
  const [durationFilter, setDurationFilter] = useState<string>(initialDuration);
  const [feeFilter, setFeeFilter] = useState<string>(initialFee);
  const [searchQuery, setSearchQuery] = useState<string>(initialQ);
  const [sortBy, setSortBy] = useState<"default" | "fee-asc" | "fee-desc" | "duration">(initialSort);
  const [compareList, setCompareList] = useState<Program[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  // Sync state changes to URL parameters cleanly
  useEffect(() => {
    const params = new URLSearchParams();
    if (programType !== "all") params.set("type", programType);
    if (selectedTrack !== "All") params.set("track", selectedTrack);
    if (durationFilter !== "all") params.set("duration", durationFilter);
    if (feeFilter !== "all") params.set("fee", feeFilter);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (sortBy !== "default") params.set("sort", sortBy);
    const qs = params.toString();
    router.replace(qs ? `/courses?${qs}` : "/courses", { scroll: false });
  }, [programType, selectedTrack, durationFilter, feeFilter, searchQuery, sortBy, router]);

  const toggleCompare = (p: Program) => {
    if (compareList.some((c) => c.id === p.id)) {
      setCompareList(compareList.filter((c) => c.id !== p.id));
    } else if (compareList.length < 3) {
      setCompareList([...compareList, p]);
      setCompareOpen(true);
    }
  };

  const resetFilters = () => {
    setProgramType("all");
    setSelectedTrack("All");
    setDurationFilter("all");
    setFeeFilter("all");
    setSearchQuery("");
    setSortBy("default");
  };

  const parseDurationMonths = (dur: string): number => {
    const lower = dur.toLowerCase();
    if (lower.includes("year")) return parseInt(dur, 10) * 12 || 36;
    return parseInt(dur, 10) || 3;
  };

  const filteredPrograms = useMemo(() => {
    const result = allPrograms.filter((p) => {
      if (programType !== "all" && p.kind !== programType) return false;
      if (selectedTrack !== "All" && p.track !== selectedTrack) return false;

      if (durationFilter !== "all") {
        const months = parseDurationMonths(p.duration);
        if (durationFilter === "short-3-4" && (months < 3 || months > 4)) return false;
        if (durationFilter === "6-months" && months !== 6) return false;
        if (durationFilter === "9-months" && months !== 9) return false;
        if (durationFilter === "12-months" && months !== 12) return false;
        if (durationFilter === "3-years" && months !== 36) return false;
      }

      if (feeFilter !== "all") {
        if (feeFilter === "under-10k" && (p.feeNumber === 0 || p.feeNumber > 10000)) return false;
        if (feeFilter === "diploma-47-80" && (p.feeNumber < 45000 || p.feeNumber > 85000)) return false;
        if (feeFilter === "bvoc-180" && p.feeNumber !== 180000) return false;
        if (feeFilter === "call" && p.feeNumber !== 0) return false;
      }

      const q = searchQuery.toLowerCase().trim();
      if (q) {
        const match =
          p.name.toLowerCase().includes(q) ||
          p.track.toLowerCase().includes(q) ||
          p.levelLabel.toLowerCase().includes(q) ||
          p.tools.some((t) => t.toLowerCase().includes(q)) ||
          p.description.toLowerCase().includes(q);
        if (!match) return false;
      }

      return true;
    });

    if (sortBy === "fee-asc") {
      return [...result].sort((a, b) => (a.feeNumber || 999999) - (b.feeNumber || 999999));
    }
    if (sortBy === "fee-desc") {
      return [...result].sort((a, b) => b.feeNumber - a.feeNumber);
    }
    if (sortBy === "duration") {
      return [...result].sort(
        (a, b) => parseDurationMonths(a.duration) - parseDurationMonths(b.duration)
      );
    }
    return result;
  }, [programType, selectedTrack, durationFilter, feeFilter, searchQuery, sortBy]);

  return (
    <>
      {/* Editorial Header */}
      <section className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#CAD2E8] mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">Programs Catalogue</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs uppercase font-bold text-brand-accent tracking-wider block">
                01 · Complete Institute Catalogue
              </span>
              <h1 className="heading-1 text-white">
                All <span className="text-brand-accent">47</span> career programs
              </h1>
              <p className="body-2 text-[#E6EAF5]">
                Compare 22 short technical certifications, 13 Advanced Diplomas, and 12 UGC recognised B.Voc degrees with Manipur International University.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="p-3.5 rounded-xl bg-surface-dark-card border border-surface-dark-border text-center">
                <span className="text-xl font-bold font-mono text-brand-accent tabular-nums block">22</span>
                <span className="text-[11px] text-[#CAD2E8]">Short courses</span>
              </div>
              <div className="p-3.5 rounded-xl bg-surface-dark-card border border-surface-dark-border text-center">
                <span className="text-xl font-bold font-mono text-brand-accent tabular-nums block">13</span>
                <span className="text-[11px] text-[#CAD2E8]">Adv. diplomas</span>
              </div>
              <div className="p-3.5 rounded-xl bg-surface-dark-card border border-surface-dark-border text-center">
                <span className="text-xl font-bold font-mono text-brand-accent tabular-nums block">12</span>
                <span className="text-[11px] text-[#CAD2E8]">B.Voc degrees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Segmented Controls Bar */}
      <section className="bg-surface-subtle border-b border-line py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Segmented Control */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <Tabs
              value={programType}
              onValueChange={(val) => setProgramType(val as "all" | ProgramKind)}
              className="w-full md:w-auto"
            >
              <TabsList className="bg-white border border-line p-1.5 !h-auto grid grid-cols-2 sm:inline-flex gap-1.5 !w-full sm:!w-auto rounded-xl">
                <TabsTrigger
                  value="all"
                  className="min-h-[42px] px-3 text-xs font-bold data-active:bg-brand-navy data-active:text-white rounded-lg justify-center"
                >
                  All programs 47
                </TabsTrigger>
                <TabsTrigger
                  value="short"
                  className="min-h-[42px] px-3 text-xs font-bold data-active:bg-brand-navy data-active:text-white rounded-lg justify-center"
                >
                  Short programs 22
                </TabsTrigger>
                <TabsTrigger
                  value="diploma"
                  className="min-h-[42px] px-3 text-xs font-bold data-active:bg-brand-navy data-active:text-white rounded-lg justify-center"
                >
                  Adv. diplomas 13
                </TabsTrigger>
                <TabsTrigger
                  value="bvoc"
                  className="min-h-[42px] px-3 text-xs font-bold data-active:bg-brand-navy data-active:text-white rounded-lg justify-center"
                >
                  B.Voc degrees 12
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {/* Compare Button Trigger */}
            {compareList.length > 0 && (
              <Button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="btn-sun min-h-[44px] px-4 text-xs font-bold gap-2 self-start md:self-auto"
              >
                <Scales size={16} weight="bold" />
                <span>Compare selected ({compareList.length}/3)</span>
              </Button>
            )}
          </div>

          {/* Search, Track Chips, Duration, Fee & Sort */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
            <div className="relative lg:col-span-4">
              <MagnifyingGlass
                size={16}
                className="text-slate absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Python, React, Data Analytics, MRI..."
                aria-label="Search programs and tools"
                className="pl-10 min-h-[44px] bg-white border-line text-base sm:text-sm text-brand-navy rounded-xl"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                aria-label="Filter by duration"
                className="w-full min-h-[44px] bg-white border border-line rounded-xl px-3 text-base sm:text-xs font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                {durationOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={feeFilter}
                onChange={(e) => setFeeFilter(e.target.value)}
                aria-label="Filter by fee range"
                className="w-full min-h-[44px] bg-white border border-line rounded-xl px-3 text-base sm:text-xs font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                {feeRangeOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "default" | "fee-asc" | "fee-desc" | "duration")
                }
                aria-label="Sort programs"
                className="w-full min-h-[44px] bg-white border border-line rounded-xl px-3 text-base sm:text-xs font-semibold text-brand-navy focus:outline-none focus:ring-2 focus:ring-brand-primary"
              >
                <option value="default">Sort: Featured</option>
                <option value="fee-asc">Fee: Low to High</option>
                <option value="fee-desc">Fee: High to Low</option>
                <option value="duration">Duration: Shortest</option>
              </select>
            </div>
          </div>

          {/* Track Filter Pills */}
          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {tracksList.map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={cn(
                    "min-h-[40px] px-3.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors border",
                    selectedTrack === track
                      ? "bg-brand-navy text-white border-brand-navy"
                      : "bg-white text-slate hover:text-brand-navy border-line"
                  )}
                >
                  {track}
                </button>
              ))}
            </div>

            <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-slate shrink-0 tabular-nums">
              <SlidersHorizontal size={14} />
              <span>Showing {filteredPrograms.length} of 47</span>
            </span>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto w-full flex-1">
        {filteredPrograms.length === 0 ? (
          <div className="p-12 rounded-2xl bg-surface-subtle border border-line text-center space-y-4">
            <GraduationCap size={36} className="mx-auto text-brand-primary" />
            <h2 className="title-2 text-brand-navy">No matching programs found</h2>
            <p className="body-4 text-slate max-w-md mx-auto">
              Try clearing one of your track, duration, or search filters to view all 47 programs across certificates, diplomas, and B.Voc degrees.
            </p>
            <Button type="button" onClick={resetFilters} className="btn-navy min-h-[44px] px-5 text-xs">
              Reset all filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((p) => {
              const isCompared = compareList.some((c) => c.id === p.id);
              const badgeColor = trackBadgeColors[p.track] || trackBadgeColors.Development;
              const advanceDiff = p.advanceFeeNumber - p.smartFeeNumber;

              return (
                <Card
                  key={p.id}
                  className="border border-line border-t-4 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between overflow-hidden py-0 gap-0"
                  style={{ borderTopColor: badgeColor.bar }}
                >
                  <div>
                    <div className="relative aspect-[16/9] w-full bg-brand-tint overflow-hidden border-b border-line">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                        <Badge className="bg-white/95 text-brand-navy border border-line text-[10px] font-bold">
                          {p.levelLabel}
                        </Badge>
                        {p.popular && (
                          <Badge className="bg-brand-accent text-brand-navy text-[10px] font-bold">
                            Popular
                          </Badge>
                        )}
                      </div>
                    </div>

                    <CardContent className="p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={cn(
                            "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border",
                            badgeColor.bg,
                            badgeColor.text,
                            badgeColor.border
                          )}
                        >
                          {p.track}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-slate font-medium">
                          <Clock size={12} weight="bold" />
                          <span>{p.duration}</span>
                        </span>
                      </div>

                      <h2 className="title-3 font-bold text-brand-navy leading-snug">
                        <Link href={p.href} className="hover:text-brand-primary transition-colors">
                          {p.name}
                        </Link>
                      </h2>

                      <p className="body-4 text-slate line-clamp-2">
                        {p.description}
                      </p>

                      <div className="pt-2 border-t border-line/70">
                        <span className="text-[10px] uppercase font-bold text-slate block mb-1">
                          Tools and focus ({p.liveHours})
                        </span>
                        <p className="text-xs font-mono text-brand-navy line-clamp-1">
                          {p.toolsSummary}
                        </p>
                      </div>
                    </CardContent>
                  </div>

                  {/* Card Footer */}
                  <div className="p-5 pt-0 space-y-3">
                    {p.kind === "short" ? (
                      <div className="p-3 rounded-xl bg-surface-subtle border border-line flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] text-slate block">Smart</span>
                          <span className="text-base font-bold font-mono text-brand-navy tabular-nums">
                            {p.smartFee}
                          </span>
                        </div>
                        <div className="text-center">
                          <span className="text-[10px] text-ok font-bold bg-ok/10 px-2 py-0.5 rounded">
                            +₹{advanceDiff.toLocaleString("en-IN")} interviews
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate block">Advance</span>
                          <span className="text-base font-bold font-mono text-brand-primary tabular-nums">
                            {p.advanceFee}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-surface-subtle border border-line flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-slate block">
                            {p.kind === "bvoc" ? "B.Voc Fee (3 years)" : "Programme Fee"}
                          </span>
                          <span className="text-base font-bold font-mono text-brand-navy tabular-nums">
                            {p.smartFee}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-ok">
                          MIU UGC Partner
                        </span>
                      </div>
                    )}

                    <div className="flex items-center gap-2">
                      <Link
                        href={p.href}
                        className="btn-navy flex-1 min-h-[44px] px-4 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                      >
                        <span>View program</span>
                        <ArrowRight size={13} weight="bold" className="text-brand-accent" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleCompare(p)}
                        className={cn(
                          "min-h-[44px] px-3.5 rounded-xl border text-xs font-bold transition-colors",
                          isCompared
                            ? "bg-brand-accent text-brand-navy border-brand-accent"
                            : "bg-white text-brand-navy border-line hover:bg-brand-tint"
                        )}
                      >
                        {isCompared ? "Added" : "+ Compare"}
                      </button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Compare Programs Sheet (up to 3) */}
      <Sheet open={compareOpen && compareList.length > 0} onOpenChange={setCompareOpen}>
        <SheetContent side="bottom" className="bg-white border-t-2 border-brand-navy max-h-[85dvh] overflow-y-auto">
          <SheetHeader className="max-w-7xl mx-auto w-full pb-3 border-b border-line">
            <div className="flex items-center justify-between pr-8">
              <div>
                <SheetTitle className="text-base font-bold text-brand-navy">
                  Compare Programs ({compareList.length} of 3 selected)
                </SheetTitle>
                <p className="text-xs text-slate">
                  Side by side comparison of tuition fee, duration, delivery mode, and tools.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCompareList([])}
                className="min-h-[36px] text-xs"
              >
                Clear all
              </Button>
            </div>
          </SheetHeader>

          <div className="max-w-7xl mx-auto w-full py-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {compareList.map((p) => (
              <div
                key={p.id}
                className="p-4 rounded-xl bg-surface-subtle border border-line relative flex flex-col justify-between gap-3"
              >
                <button
                  type="button"
                  onClick={() => toggleCompare(p)}
                  aria-label={`Remove ${p.name}`}
                  className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-white border border-line inline-flex items-center justify-center text-slate hover:text-destructive"
                >
                  <X size={14} weight="bold" />
                </button>

                <div className="space-y-2 pr-8">
                  <Badge variant="secondary" className="text-[10px]">
                    {p.levelLabel} · {p.track}
                  </Badge>
                  <h3 className="text-sm font-bold text-brand-navy">{p.name}</h3>
                </div>

                <div className="space-y-1.5 text-xs text-brand-navy border-t border-line pt-3">
                  <div>
                    <strong>Fee:</strong>{" "}
                    <span className="font-mono tabular-nums">
                      {p.kind === "short" ? `${p.smartFee} Smart / ${p.advanceFee} Advance` : p.smartFee}
                    </span>
                  </div>
                  <div>
                    <strong>Duration:</strong> {p.duration} ({p.liveHours})
                  </div>
                  <div className="text-slate">
                    <strong>Tools:</strong> {p.tools.slice(0, 6).join(", ")}
                  </div>
                </div>

                <Link
                  href={p.href}
                  onClick={() => setCompareOpen(false)}
                  className="btn-navy min-h-[40px] w-full text-xs font-bold inline-flex items-center justify-center gap-1"
                >
                  <span>Open program page</span>
                  <ArrowRight size={12} weight="bold" />
                </Link>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

export default function CoursesCatalogPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white text-brand-navy flex flex-col justify-between">
      <Navbar />
      <Suspense fallback={<div className="max-w-7xl mx-auto py-20 px-4 text-sm text-slate">Loading 47 programs...</div>}>
        <CoursesCatalogInner />
      </Suspense>
      <Footer />
    </main>
  );
}
