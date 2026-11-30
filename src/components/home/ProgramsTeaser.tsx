"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { programs } from "@/lib/programs";
import { ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";
import SpotlightCard from "@/components/ui/SpotlightCard";

export default function ProgramsTeaser() {
  const fswd = programs.find((p) => p.slug === "full-stack-web-development") || programs[0];
  const ds = programs.find((p) => p.slug === "data-science") || programs[5];
  const genai = programs.find((p) => p.slug === "generative-ai") || programs[6];
  const cyber = programs.find((p) => p.slug === "cyber-security-and-ethical-hacking") || programs[16];

  const featured = [fswd, ds, genai, cyber];

  const courseImages: Record<string, string> = {
    "full-stack-web-development": "/img/courses/fullstackdev-course.webp",
    "data-science": "/img/courses/datascience.webp",
    "generative-ai": "/img/courses/generativeai.webp",
    "cyber-security-and-ethical-hacking": "/img/courses/cybersecurity.webp",
  };

  return (
    <section aria-label="Featured technical programs" className="py-12 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto bg-surface-light">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
        <div>
          <span className="caption-3 font-bold uppercase tracking-wider text-brand-primary block mb-2">
            Curriculum catalog
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-navy">
            Featured career programs
          </h2>
          <p className="text-xs sm:text-base text-[#2D3748] mt-2 max-w-xl">
            Live mentor led training with practical capstones, industry tools, and career placement support.
          </p>
        </div>

        <Link
          href="/courses"
          className="btn-navy shrink-0 flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl w-full sm:w-auto text-center"
        >
          <span>Browse all 22 programs</span>
          <ArrowRightIcon className="w-4 h-4 text-[#FFDD00]" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featured.map((p) => (
          <SpotlightCard key={p.slug} className="group shadow-sm hover:shadow-md transition-all">
            <Link href={`/courses/${p.slug}`} className="flex flex-col h-full justify-between p-0 block">
              <div>
                {/* Card Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-tint">
                  {courseImages[p.slug] ? (
                    <Image
                      src={courseImages[p.slug]}
                      alt={p.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-neutral-400">
                      Learners Track
                    </div>
                  )}

                  {p.popular && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FFDD00] text-[#0A1540] shadow-sm">
                      Popular
                    </span>
                  )}

                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded text-[10px] font-semibold bg-[#0A1540]/90 text-white backdrop-blur-sm">
                    {p.duration}
                  </span>
                </div>

                <div className="p-5">
                  <span className="caption-3 uppercase font-bold text-[#283B8E] block mb-1">
                    {p.track}
                  </span>
                  <h3 className="heading-4 text-[#0A1540] group-hover:text-[#283B8E] transition-colors line-clamp-1 mb-2 font-bold">
                    {p.name}
                  </h3>
                  <p className="caption-2 text-[#4A5568] line-clamp-2 mb-4 leading-relaxed">
                    {p.toolsSummary}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 border-t border-line/60 mt-auto flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase text-[#718096] font-semibold block">From</span>
                  <p className="font-mono text-base font-bold text-[#0A1540]">{p.smartFee}</p>
                </div>
                <span className="text-xs font-bold text-[#283B8E] group-hover:underline flex items-center gap-1">
                  <span>View</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
