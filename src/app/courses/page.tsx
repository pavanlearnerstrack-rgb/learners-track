"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { programs, Program } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRightIcon, CloseIcon, CheckCircleIcon } from "@/components/Icons";
import SpotlightCard from "@/components/ui/SpotlightCard";

const tracks = [
  "All",
  "Development",
  "Data & AI",
  "Engineering",
  "Security",
  "Business",
  "Science",
] as const;

const courseImages: Record<string, string> = {
  "full-stack-web-development": "/img/courses/fullstackdev-course.webp",
  "data-science": "/img/courses/datascience.webp",
  "generative-ai": "/img/courses/generativeai.webp",
  "deep-learning": "/img/courses/deeplearning.webp",
  "machine-learning-and-ai": "/img/courses/machinelearning.webp",
  "power-bi": "/img/courses/powerbi.webp",
  "back-end-web-development": "/img/courses/backenddev.webp",
  "front-end-web-development": "/img/courses/frontenddev.webp",
  "java-programming": "/img/courses/javaprogramming.webp",
  "python": "/img/courses/python.webp",
  "iot": "/img/courses/iot.webp",
  "autocad": "/img/courses/autocad.webp",
  "aws": "/img/courses/aws.webp",
  "embedded-systems": "/img/courses/embeddedsystems.webp",
  "robotics": "/img/courses/robotics.webp",
  "vlsi": "/img/courses/vlsi.webp",
  "cyber-security": "/img/courses/cybersecurity.webp",
  "cyber-security-and-ethical-hacking": "/img/courses/cybersecurity.webp",
  "digital-marketing": "/img/courses/digitalmarketing.webp",
  "financial-management": "/img/courses/financialmanagement.webp",
  "finance": "/img/courses/financialmanagement.webp",
  "human-resource": "/img/courses/humanresource.webp",
  "genetic-engineering": "/img/courses/geneticengineering.webp",
  "nanotechnology": "/img/courses/nanotechnology.webp",
  "nano-technology": "/img/courses/nanotechnology.webp",
};

export default function CoursesCatalogPage() {
  const [selectedTrack, setSelectedTrack] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "fee-asc" | "fee-desc" | "duration">("default");
  const [compareList, setCompareList] = useState<Program[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const toggleCompare = (p: Program) => {
    if (compareList.some((c) => c.slug === p.slug)) {
      setCompareList(compareList.filter((c) => c.slug !== p.slug));
    } else {
      if (compareList.length < 3) {
        setCompareList([...compareList, p]);
        setCompareOpen(true);
      }
    }
  };

  const filteredPrograms = useMemo(() => {
    let result = programs.filter((p) => {
      const matchTrack = selectedTrack === "All" || p.track === selectedTrack;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.track.toLowerCase().includes(q) ||
        p.tools.some((t) => t.toLowerCase().includes(q));
      return matchTrack && matchSearch;
    });

    if (sortBy === "fee-asc") {
      result.sort((a, b) => a.smartFeeNumber - b.smartFeeNumber);
    } else if (sortBy === "fee-desc") {
      result.sort((a, b) => b.smartFeeNumber - a.smartFeeNumber);
    } else if (sortBy === "duration") {
      result.sort((a, b) => parseInt(a.duration) - parseInt(b.duration));
    }

    return result;
  }, [selectedTrack, searchQuery, sortBy]);

  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      {/* Header */}
      <section className="bg-[#0A1540] text-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Courses</span>
          </nav>

          <span className="caption-3 uppercase font-bold text-[#FFD400] tracking-wider block mb-2">
            Curriculum directory
          </span>
          <h1 className="heading-1 hero-text-gradient mb-4">
            All 22 career programs
          </h1>
          <p className="body-2 text-[#E6E9F5] max-w-2xl text-pretty">
            Explore industry verified programs across Development, Data & AI, Engineering, Security, Business, and Science.
          </p>
        </div>
      </section>

      {/* Controls Bar: Track Tabs, Search, Sort */}
      <section className="sticky top-18 z-30 bg-white/95 backdrop-blur-md border-b border-[#E3E7F1] py-4 px-4 sm:px-6 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Track Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
            {tracks.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTrack(t)}
                className={`button-sm rounded-xl shrink-0 font-bold transition-all ${
                  selectedTrack === t
                    ? "bg-[#0A1540] text-white shadow-sm"
                    : "bg-[#FAFBFD] hover:bg-[#F4F6FB] text-[#555F80] hover:text-[#0A1540] border border-[#E3E7F1]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Python, React, AWS..."
                className="w-full bg-[#FAFBFD] border border-[#E3E7F1] rounded-xl px-3 py-2 pl-9 text-xs text-[#0A1540] placeholder-[#555F80] focus:outline-none focus:border-[#283B8E]"
              />
              <svg className="w-3.5 h-3.5 text-[#555F80] absolute left-3 top-1/2 -translate-y-1/2" viewBox="0 0 256 256" fill="currentColor">
                <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
              </svg>
            </div>

            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-[#FAFBFD] border border-[#E3E7F1] rounded-xl px-3 py-2 text-xs font-semibold text-[#0A1540] focus:outline-none focus:border-[#283B8E]"
            >
              <option value="default">Sort by: Default</option>
              <option value="fee-asc">Fee: Low to High</option>
              <option value="fee-desc">Fee: High to Low</option>
              <option value="duration">Duration</option>
            </select>

            {compareList.length > 0 && (
              <button
                onClick={() => setCompareOpen(true)}
                className="button-sm btn-sun shrink-0"
              >
                Compare ({compareList.length}/3)
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-14 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((p) => {
            const isCompared = compareList.some((c) => c.slug === p.slug);
            return (
              <SpotlightCard
                key={p.slug}
                className="group shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Card Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F6FB]">
                    {courseImages[p.slug] ? (
                      <Image
                        src={courseImages[p.slug]}
                        alt={p.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-bold text-[#0A1540]">
                        {p.name}
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/90 backdrop-blur-sm text-[#0A1540] font-bold text-[10px] shadow">
                        {p.track}
                      </span>
                      {p.popular && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FFD400] text-[#0A1540] font-bold text-[10px] shadow">
                          Popular
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Card Info */}
                  <div className="p-6">
                    <h3 className="title-3 text-[#0A1540] group-hover:text-[#283B8E] transition-colors leading-snug font-bold mb-2">
                      <Link href={`/courses/${p.slug}`}>
                        {p.name}
                      </Link>
                    </h3>

                    <p className="body-4 text-[#555F80] line-clamp-2 mb-4">
                      {p.description}
                    </p>

                    <div className="flex items-center justify-between text-xs text-[#555F80] py-2.5 border-y border-[#E3E7F1] mb-4">
                      <span>{p.duration}</span>
                      <span className="font-semibold text-[#0A1540]">{p.liveHours}</span>
                    </div>

                    {/* Tools Chips */}
                    <div>
                      <span className="caption-5 uppercase font-bold text-[#555F80] block mb-1.5">
                        Tools covered:
                      </span>
                      <p className="caption-3 font-mono text-[#0A1540] line-clamp-1">
                        {p.toolsSummary}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Bottom */}
                <div className="p-6 pt-0 space-y-3">
                  <div className="flex items-center justify-between pt-3 border-t border-[#E3E7F1]">
                    <div>
                      <span className="caption-5 text-[#555F80] block">Smart Learning</span>
                      <span className="title-3 font-bold font-mono text-[#0A1540]">{p.smartFee}</span>
                    </div>
                    <div className="text-right">
                      <span className="caption-5 text-[#555F80] block">Advance Learning</span>
                      <span className="title-4 font-bold font-mono text-[#283B8E]">{p.advanceFee}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/courses/${p.slug}`}
                      className="button-sm btn-navy flex-1 text-center font-bold"
                    >
                      View details
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleCompare(p)}
                      className={`button-sm text-xs font-semibold rounded-xl border transition-colors ${
                        isCompared
                          ? "bg-[#FFD400] text-[#0A1540] border-[#FFD400]"
                          : "bg-white text-[#555F80] border-[#E3E7F1] hover:text-[#0A1540]"
                      }`}
                    >
                      {isCompared ? "Added" : "+ Compare"}
                    </button>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </section>

      {/* Compare Programs Drawer */}
      <AnimatePresence>
        {compareOpen && compareList.length > 0 && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 bottom-0 z-50 bg-white border-t-2 border-[#0A1540] shadow-2xl p-6"
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E3E7F1]">
                <div className="flex items-center gap-2">
                  <span className="title-4 font-bold text-[#0A1540]">Compare programs</span>
                  <span className="caption-4 text-[#555F80]">({compareList.length} of 3 selected)</span>
                </div>
                <button
                  onClick={() => setCompareOpen(false)}
                  className="p-1 text-[#555F80] hover:text-[#0A1540]"
                  aria-label="Close comparison drawer"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {compareList.map((p) => (
                  <div key={p.slug} className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E3E7F1] relative">
                    <button
                      onClick={() => toggleCompare(p)}
                      className="absolute top-3 right-3 text-[#555F80] hover:text-rose-600 text-xs font-bold"
                    >
                      Remove
                    </button>
                    <h4 className="title-5 font-bold text-[#0A1540] pr-12 mb-2">{p.name}</h4>
                    <div className="space-y-1 text-xs text-[#0A1540]">
                      <div><strong>Smart fee:</strong> {p.smartFee}</div>
                      <div><strong>Advance fee:</strong> {p.advanceFee}</div>
                      <div><strong>Duration:</strong> {p.duration} ({p.liveHours})</div>
                      <div className="caption-4 text-[#555F80] pt-1"><strong>Tools:</strong> {p.toolsSummary}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}
