"use client";

import React, { useState, useMemo, useEffect, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import {
  MagnifyingGlass,
  SlidersHorizontal,
  ArrowRight,
  Clock,
  Scales,
  CheckCircle,
  GraduationCap,
} from "@phosphor-icons/react";
import { allPrograms, Program, ProgramKind, trackBadgeColors } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { cn } from "@/lib/utils";

const tracksList = ["All", "Development", "Data & AI", "Engineering", "Security", "Business", "Science"] as const;

const durationOptions = [
  { value: "all", label: "All durations" },
  { value: "short", label: "3 to 6 months" },
  { value: "medium", label: "6 to 12 months" },
  { value: "degree", label: "3 year B.Voc degrees" },
];

const feeRangeOptions = [
  { value: "all", label: "All fee ranges" },
  { value: "under10k", label: "Under ₹10,000" },
  { value: "40kto85k", label: "₹45,000 to ₹85,000" },
  { value: "above100k", label: "₹1,00,000+" },
];

function CoursesCatalogContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialType = (searchParams.get("type") as "all" | ProgramKind) || "all";
  const initialTrack = searchParams.get("track") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [programType, setProgramType] = useState<"all" | ProgramKind>(
    ["all", "short", "diploma", "bvoc"].includes(initialType) ? initialType : "all"
  );
  const [selectedTrack, setSelectedTrack] = useState<string>(initialTrack);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [durationFilter, setDurationFilter] = useState<string>("all");
  const [feeFilter, setFeeFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"default" | "fee-asc" | "fee-desc" | "duration">("default");
  const [compareList, setCompareList] = useState<Program[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    if (programType !== "all") params.set("type", programType);
    if (selectedTrack !== "All") params.set("track", selectedTrack);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    const qs = params.toString();
    router.replace(qs ? `/courses?${qs}` : "/courses", { scroll: false });
  }, [programType, selectedTrack, searchQuery, router]);

  const filteredPrograms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const res = allPrograms.filter((p) => {
      if (programType !== "all" && p.kind !== programType) return false;
      if (selectedTrack !== "All" && p.track !== selectedTrack) return false;
      if (durationFilter === "short" && p.kind !== "short") return false;
      if (durationFilter === "medium" && p.kind !== "diploma") return false;
      if (durationFilter === "degree" && p.kind !== "bvoc") return false;
      if (feeFilter === "under10k" && p.feeNumber >= 10000) return false;
      if (feeFilter === "40kto85k" && (p.feeNumber < 40000 || p.feeNumber > 85000)) return false;
      if (feeFilter === "above100k" && p.feeNumber < 100000) return false;
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.toolsSummary.toLowerCase().includes(q) &&
        !p.track.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "fee-asc") return [...res].sort((a, b) => a.feeNumber - b.feeNumber);
    if (sortBy === "fee-desc") return [...res].sort((a, b) => b.feeNumber - a.feeNumber);
    if (sortBy === "duration") return [...res].sort((a, b) => a.duration.localeCompare(b.duration));
    return res;
  }, [programType, selectedTrack, searchQuery, durationFilter, feeFilter, sortBy]);

  const toggleCompare = (prog: Program) => {
    setCompareList((prev) => {
      const exists = prev.some((c) => c.id === prog.id);
      if (exists) return prev.filter((c) => c.id !== prog.id);
      if (prev.length >= 3) return [...prev.slice(1), prog];
      return [...prev, prog];
    });
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      {/* Editorial White Header */}
      <section className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <nav className="flex items-center gap-2 text-xs text-[#596579]" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#101B35]">Home</Link>
              <span>/</span>
              <span className="text-[#2855C5] font-semibold">47 Programs Catalogue</span>
            </nav>
            <EyebrowTag>Complete Academic Catalogue</EyebrowTag>
            <h1 className="heading-1 text-[#101B35]">
              All 47 career programs
            </h1>
            <p className="body-2 text-[#596579]">
              Compare 22 short technical certifications, 13 MIU Advanced Diplomas, and 12 UGC recognised B.Voc degrees.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center tabular-nums">
            <div className="p-3.5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
              <span className="block text-xl font-bold text-[#101B35]">22</span>
              <span className="text-[11px] text-[#596579]">Short courses</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
              <span className="block text-xl font-bold text-[#2855C5]">13</span>
              <span className="text-[11px] text-[#596579]">Adv. diplomas</span>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
              <span className="block text-xl font-bold text-[#101B35]">12</span>
              <span className="text-[11px] text-[#596579]">B.Voc degrees</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Segmented Tabs */}
      <section className="bg-white border-b border-[#E6EAF1] py-5 px-4 sm:px-6">
        <div className="max-w-[1200px] mx-auto space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <Tabs value={programType} onValueChange={(v) => setProgramType(v as "all" | ProgramKind)} className="w-full md:w-auto">
              <TabsList className="bg-[#F6F8FC] border border-[#E6EAF1] p-1 !h-auto grid grid-cols-2 sm:inline-flex gap-1 !w-full sm:!w-auto rounded-xl">
                <TabsTrigger value="all" className="min-h-[40px] px-3 text-xs font-semibold text-[#596579] data-active:bg-[#101B35] data-active:text-white rounded-lg">
                  All programs 47
                </TabsTrigger>
                <TabsTrigger value="short" className="min-h-[40px] px-3 text-xs font-semibold text-[#596579] data-active:bg-[#101B35] data-active:text-white rounded-lg">
                  Short programs 22
                </TabsTrigger>
                <TabsTrigger value="diploma" className="min-h-[40px] px-3 text-xs font-semibold text-[#596579] data-active:bg-[#101B35] data-active:text-white rounded-lg">
                  Adv. diplomas 13
                </TabsTrigger>
                <TabsTrigger value="bvoc" className="min-h-[40px] px-3 text-xs font-semibold text-[#596579] data-active:bg-[#101B35] data-active:text-white rounded-lg">
                  B.Voc degrees 12
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {compareList.length > 0 && (
              <Button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="btn-primary min-h-[44px] px-4 text-xs gap-2 self-start md:self-auto"
              >
                <Scales size={16} weight="bold" />
                <span>Compare selected ({compareList.length}/3)</span>
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3">
            <div className="relative lg:col-span-4">
              <MagnifyingGlass size={16} className="text-[#596579] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Python, React, MRI..."
                aria-label="Search programs"
                className="pl-10 min-h-[44px] bg-[#F6F8FC] border-[#D8DFEC] text-base sm:text-sm text-[#101B35] placeholder:text-[#596579] rounded-xl"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                aria-label="Filter by duration"
                className="w-full min-h-[44px] bg-[#F6F8FC] border border-[#D8DFEC] rounded-xl px-3 text-base sm:text-xs font-semibold text-[#101B35]"
              >
                {durationOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                value={feeFilter}
                onChange={(e) => setFeeFilter(e.target.value)}
                aria-label="Filter by fee"
                className="w-full min-h-[44px] bg-[#F6F8FC] border border-[#D8DFEC] rounded-xl px-3 text-base sm:text-xs font-semibold text-[#101B35]"
              >
                {feeRangeOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "default" | "fee-asc" | "fee-desc" | "duration")}
                aria-label="Sort programs"
                className="w-full min-h-[44px] bg-[#F6F8FC] border border-[#D8DFEC] rounded-xl px-3 text-base sm:text-xs font-semibold text-[#101B35]"
              >
                <option value="default">Sort: Featured</option>
                <option value="fee-asc">Fee: Low to High</option>
                <option value="fee-desc">Fee: High to Low</option>
                <option value="duration">Duration: Shortest</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {tracksList.map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setSelectedTrack(track)}
                  className={cn(
                    "min-h-[38px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors border",
                    selectedTrack === track
                      ? "bg-[#2855C5] text-white border-[#2855C5]"
                      : "bg-[#F6F8FC] text-[#596579] hover:text-[#101B35] border-[#E6EAF1]"
                  )}
                >
                  {track}
                </button>
              ))}
            </div>

            <span className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium text-[#596579] shrink-0 tabular-nums">
              <SlidersHorizontal size={14} />
              <span>Showing {filteredPrograms.length} of 47</span>
            </span>
          </div>
        </div>
      </section>

      {/* Cards Grid — Shortlisted by Course Type */}
      <section className="py-12 px-4 sm:px-6 max-w-[1200px] mx-auto w-full flex-1 space-y-14">
        {filteredPrograms.length === 0 ? (
          <div className="editorial-card p-12 text-center space-y-4">
            <GraduationCap size={36} className="mx-auto text-[#2855C5]" />
            <h2 className="title-2 text-[#101B35]">No matching programs found</h2>
            <p className="body-4 text-[#596579] max-w-md mx-auto">
              Clear your filters to inspect all 47 programs.
            </p>
            <Button
              type="button"
              onClick={() => {
                setProgramType("all");
                setSelectedTrack("All");
                setSearchQuery("");
                setDurationFilter("all");
                setFeeFilter("all");
              }}
              className="btn-primary min-h-[44px] px-5 text-xs"
            >
              Reset filters
            </Button>
          </div>
        ) : (
          [
            {
              key: "short" as const,
              id: "short-technical-programs",
              title: "Short Technical Programs",
              subtitle: "3 to 6 months · Smart & Advance learning formats",
              hubHref: "/plans",
              hubLabel: "Compare Smart vs Advance",
            },
            {
              key: "diploma" as const,
              id: "miu-advanced-diplomas",
              title: "MIU Advanced Diplomas & Certifications",
              subtitle: "6 to 12 months · Offered with Manipur International University",
              hubHref: "/advanced-diploma",
              hubLabel: "Advanced Diplomas Hub",
            },
            {
              key: "bvoc" as const,
              id: "miu-bvoc-degrees",
              title: "MIU B.Voc Degrees",
              subtitle: "3 years (6 semesters) · UGC recognised NSQF Level 4 to 7",
              hubHref: "/bvoc",
              hubLabel: "B.Voc Degrees Hub",
            },
          ]
            .map((group) => ({
              ...group,
              items: filteredPrograms.filter((p) => p.kind === group.key),
            }))
            .filter((group) => group.items.length > 0)
            .map((group) => (
              <div key={group.key} id={group.id} className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 border-b border-[#E5E9F0]">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <h2 className="heading-2 text-[#101B35]">{group.title}</h2>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FA] border border-[#DCE4F5] text-[#2855C5] text-xs font-semibold tabular-nums">
                        {group.items.length}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#596579]">{group.subtitle}</p>
                  </div>

                  <Link
                    href={group.hubHref}
                    className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1 self-start sm:self-auto"
                  >
                    <span>{group.hubLabel}</span>
                    <ArrowRight size={13} weight="bold" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.items.map((p) => {
                    const isCompared = compareList.some((c) => c.id === p.id);
                    const badgeColor = trackBadgeColors[p.track] || trackBadgeColors.Development;
                    return (
                      <div
                        key={p.id}
                        className="editorial-card overflow-hidden flex flex-col justify-between group"
                      >
                        <div>
                          <div className="relative aspect-[16/10] w-full bg-[#EEF2FA] border-b border-[#E6EAF1] overflow-hidden">
                            <Image
                              src={p.image}
                              alt={p.name}
                              fill
                              sizes="(max-width: 768px) 100vw, 380px"
                              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                            />
                            <div className="absolute top-3 left-3 flex gap-1.5">
                              <span className="px-2.5 py-0.5 rounded-md bg-white/95 border border-[#E6EAF1] text-[#101B35] text-[10px] font-semibold">
                                {p.levelLabel}
                              </span>
                            </div>
                          </div>

                          <div className="p-5 space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={cn(
                                  "text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border",
                                  badgeColor.bg,
                                  badgeColor.text,
                                  badgeColor.border
                                )}
                              >
                                {p.track}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[11px] text-[#596579]">
                                <Clock size={12} weight="bold" />
                                <span>{p.duration}</span>
                              </span>
                            </div>

                            <h3 className="title-3 text-[#101B35] leading-snug" data-program-name>
                              <Link href={p.href} className="hover:text-[#2855C5] transition-colors">
                                {p.name}
                              </Link>
                            </h3>

                            <div className="flex flex-wrap gap-1">
                              {p.tools.slice(0, 3).map((tool) => (
                                <span
                                  key={tool}
                                  className="text-[10px] px-2 py-0.5 rounded bg-[#F6F8FC] border border-[#E6EAF1] text-[#101B35] font-medium"
                                >
                                  {tool}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="p-5 pt-3 border-t border-[#E6EAF1] bg-[#F6F8FC] space-y-3 tabular-nums">
                          <div className="flex items-baseline justify-between gap-2">
                            <div>
                              <span className="text-[10px] uppercase text-[#596579] font-semibold block">
                                {p.kind === "short" ? "Smart Fee" : "Programme Fee"}
                              </span>
                              <span className="text-base font-bold text-[#101B35]">{p.smartFee}</span>
                            </div>
                            {p.kind === "short" && (
                              <div className="text-right">
                                <span className="text-[10px] uppercase text-[#2855C5] font-semibold block">
                                  Advance
                                </span>
                                <span className="text-sm font-bold text-[#2855C5]">
                                  {p.advanceFee}
                                </span>
                              </div>
                            )}
                          </div>

                          <div className="flex items-center gap-2">
                            <Link
                              href={p.href}
                              className="btn-primary min-h-[42px] flex-1 text-xs inline-flex items-center justify-center gap-1.5"
                            >
                              <span>View program</span>
                              <ArrowRight size={13} weight="bold" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => toggleCompare(p)}
                              className={cn(
                                "min-h-[42px] px-3 rounded-lg border text-xs font-semibold inline-flex items-center gap-1 transition-colors",
                                isCompared
                                  ? "bg-[#EEF2FA] border-[#2855C5] text-[#2855C5]"
                                  : "bg-white border-[#D8DFEC] text-[#101B35]"
                              )}
                            >
                              {isCompared ? (
                                <CheckCircle size={14} weight="fill" />
                              ) : (
                                <Scales size={14} weight="bold" />
                              )}
                              <span>{isCompared ? "Added" : "Compare"}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
        )}
      </section>

      <Sheet open={compareOpen} onOpenChange={setCompareOpen}>
        <SheetContent side="bottom" className="max-h-[85dvh] overflow-y-auto bg-white border-t border-[#E6EAF1] text-[#101B35] p-6">
          <SheetHeader className="pb-4 border-b border-[#E6EAF1] max-w-[1200px] mx-auto w-full text-left">
            <SheetTitle className="title-2 text-[#101B35]">Compare Selected Programs ({compareList.length}/3)</SheetTitle>
          </SheetHeader>
          <div className="max-w-[1200px] mx-auto w-full pt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {compareList.map((prog) => (
              <div key={prog.id} className="editorial-card p-5 space-y-3">
                <h3 className="title-4 text-[#101B35]">{prog.name}</h3>
                <div className="text-xs text-[#596579] space-y-1.5 tabular-nums">
                  <div>Duration: <strong className="text-[#101B35]">{prog.duration}</strong></div>
                  <div>Tuition: <strong className="text-[#2855C5]">{prog.feeLabel}</strong></div>
                  <div>Tools: <span className="text-[#101B35]">{prog.tools.slice(0, 5).join(", ")}</span></div>
                </div>
                <Link href={prog.href} className="btn-primary min-h-[40px] w-full text-xs inline-flex items-center justify-center">
                  Open program page
                </Link>
              </div>
            ))}
          </div>
        </SheetContent>
      </Sheet>

      <Footer />
    </main>
  );
}

export default function CoursesCatalogPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F6F8FC]" />}>
      <CoursesCatalogContent />
    </Suspense>
  );
}
