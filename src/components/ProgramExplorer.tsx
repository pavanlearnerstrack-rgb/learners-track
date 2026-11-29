"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { programsData, Program } from "@/data/programs";
import { ArrowRightIcon, SparkleIcon } from "./Icons";

const tracks = [
  "Popular",
  "Development",
  "Data & AI",
  "Engineering",
  "Security",
  "Business",
  "Science",
] as const;

type TrackType = (typeof tracks)[number];

const b7Ease = [0.22, 1, 0.36, 1];

export default function ProgramExplorer() {
  const [selectedTrack, setSelectedTrack] = useState<TrackType>("Popular");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Filter programs based on track and search query
  const filteredPrograms = useMemo(() => {
    return programsData.filter((prog) => {
      const matchesTrack =
        selectedTrack === "Popular"
          ? prog.popular
          : prog.track === selectedTrack;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        prog.name.toLowerCase().includes(q) ||
        prog.track.toLowerCase().includes(q) ||
        prog.tools.some((t) => t.toLowerCase().includes(q));

      return matchesTrack && matchesSearch;
    });
  }, [selectedTrack, searchQuery]);

  const handleTrackChange = (track: TrackType) => {
    if (track === selectedTrack) return;
    setIsLoading(true);
    setSelectedTrack(track);
    setTimeout(() => {
      setIsLoading(false);
    }, 180);
  };

  return (
    <section id="programs" aria-label="Explore programs" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-brand-cyan" />
            <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium">
              Curriculum catalog
            </span>
          </div>
          <h2 className="heading-2 text-white">
            Explore job ready programs
          </h2>
          <p className="body-3 text-neutral-400 mt-2 max-w-xl">
            Choose from 22 live mentor led programs across 6 specialized career tracks with practical capstones and placement assistance.
          </p>
        </div>

        {/* Search Field */}
        <div className="w-full md:w-80">
          <label htmlFor="program-search" className="sr-only">
            Search programs by title or skill
          </label>
          <div className="relative">
            <input
              id="program-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Python, React, AWS, AI..."
              className="w-full bg-[#181818] border border-[#272727] rounded-xl px-4 py-2.5 pl-10 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
            />
            <svg
              className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              viewBox="0 0 256 256"
              fill="currentColor"
            >
              <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white p-1 text-xs"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sticky Track Filter */}
      <div className="sticky top-20 z-30 mb-10 py-3 bg-[#000000]/90 backdrop-blur-md border-y border-[#272727]">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar scroll-smooth">
          {tracks.map((track) => (
            <button
              key={track}
              onClick={() => handleTrackChange(track)}
              className={`button-sm rounded-full shrink-0 transition-all font-medium ${
                selectedTrack === track
                  ? "bg-brand-accent text-white shadow-md"
                  : "bg-[#181818] text-neutral-400 hover:text-white hover:bg-[#272727] border border-[#272727]"
              }`}
            >
              {track}
            </button>
          ))}
        </div>
      </div>

      {/* Program Cards Grid or Skeletons */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div
              key={n}
              className="rounded-2xl bg-[#181818] border border-[#272727] p-6 h-[340px] animate-pulse flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="h-4 bg-[#272727] rounded w-1/3" />
                <div className="h-6 bg-[#272727] rounded w-3/4" />
                <div className="h-4 bg-[#272727] rounded w-full" />
                <div className="flex gap-2 pt-2">
                  <div className="h-6 bg-[#272727] rounded w-16" />
                  <div className="h-6 bg-[#272727] rounded w-16" />
                  <div className="h-6 bg-[#272727] rounded w-16" />
                </div>
              </div>
              <div className="h-10 bg-[#272727] rounded-xl" />
            </div>
          ))}
        </div>
      ) : filteredPrograms.length === 0 ? (
        <div className="rounded-2xl bg-[#181818] border border-[#272727] p-12 text-center max-w-md mx-auto">
          <p className="title-4 text-white mb-2">No matching programs found</p>
          <p className="caption-1 text-neutral-400 mb-6">
            Try adjusting your search keywords or switch to another track category.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedTrack("Popular");
            }}
            className="button-sm bg-[#272727] hover:bg-[#313131] text-white rounded-lg border border-[#313131]"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredPrograms.map((program, index) => (
              <motion.div
                key={program.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.04, 0.3),
                  ease: b7Ease,
                }}
              >
                <Link
                  href={`/courses/${program.slug}`}
                  className="group rounded-2xl bg-[#181818] hover:bg-[#1F1F1F] border border-[#272727] p-6 h-full flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 block"
                >
                  <div>
                    {/* Meta Row: Track + Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="caption-3 px-2.5 py-1 rounded-md bg-[#272727] text-neutral-300 font-medium">
                        {program.track}
                      </span>
                      {program.popular && (
                        <span className="caption-4 px-2 py-0.5 rounded-full bg-brand-deep text-brand-cyan border border-brand-accent/30 font-medium">
                          Popular
                        </span>
                      )}
                    </div>

                    {/* Program Title */}
                    <h3 className="title-2 text-white group-hover:text-brand-cyan transition-colors mb-2 leading-snug">
                      {program.name}
                    </h3>

                    {/* Short Description */}
                    <p className="body-4 text-neutral-400 mb-5 line-clamp-2">
                      {program.description}
                    </p>

                    {/* Live Duration & Hours */}
                    <div className="flex items-center gap-4 pb-4 mb-4 border-b border-[#272727]">
                      <div className="flex items-center gap-1.5 text-xs text-neutral-300">
                        <svg className="w-4 h-4 text-neutral-500" viewBox="0 0 256 256" fill="currentColor">
                          <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z" />
                        </svg>
                        <span>{program.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-neutral-300">
                        <svg className="w-4 h-4 text-emerald-400" viewBox="0 0 256 256" fill="currentColor">
                          <path d="M208,40H48A16,16,0,0,0,32,56V184a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V56A16,16,0,0,0,208,40ZM160,128a8,8,0,0,1-3.66,6.72l-40,24A8,8,0,0,1,104,152V104a8,8,0,0,1,12.34-6.72l40,24A8,8,0,0,1,160,128Z" />
                        </svg>
                        <span>{program.liveHours}</span>
                      </div>
                    </div>

                    {/* Tools Covered Chips */}
                    <div className="mb-6">
                      <span className="caption-5 uppercase tracking-wider text-neutral-500 font-semibold block mb-2">
                        Tools and platforms
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {program.tools.slice(0, 4).map((tool) => (
                          <span
                            key={tool}
                            className="caption-4 font-mono px-2 py-1 rounded bg-[#272727] text-neutral-300 border border-[#313131]"
                          >
                            {tool}
                          </span>
                        ))}
                        {program.tools.length > 4 && (
                          <span className="caption-4 font-mono px-1.5 py-1 rounded bg-[#272727] text-neutral-400">
                            +{program.tools.length - 4} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom: Fee + Hover CTA */}
                  <div className="pt-4 border-t border-[#272727] flex items-center justify-between">
                    <div>
                      <span className="caption-5 text-neutral-400 block">Starting from</span>
                      <span className="title-3 font-bold text-white font-mono">{program.fee}</span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-cyan group-hover:translate-x-1 transition-transform">
                      <span>View program</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
