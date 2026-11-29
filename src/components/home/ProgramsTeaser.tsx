import React from "react";
import Link from "next/link";
import Image from "next/image";
import { programs } from "@/lib/programs";
import { ArrowRightIcon } from "@/components/Icons";

export default function ProgramsTeaser() {
  // 4 high impact programs across core tracks
  const featured = [
    programs.find((p) => p.slug === "full-stack-web-development")!,
    programs.find((p) => p.slug === "data-science")!,
    programs.find((p) => p.slug === "generative-ai")!,
    programs.find((p) => p.slug === "cyber-security-and-ethical-hacking")!,
  ];

  const courseImages: Record<string, string> = {
    "full-stack-web-development": "/img/courses/fullstackdev-course.webp",
    "data-science": "/img/courses/datascience.webp",
    "generative-ai": "/img/courses/generativeai.webp",
    "cyber-security-and-ethical-hacking": "/img/courses/cybersecurity.webp",
  };

  return (
    <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto bg-white">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span className="caption-3 font-bold uppercase tracking-wider text-[#283B8E] block mb-2">
            Curriculum catalog
          </span>
          <h2 className="heading-2 text-[#0A1540]">
            Featured career programs
          </h2>
          <p className="body-3 text-[#555F80] mt-2 max-w-xl">
            Live mentor led training with practical capstones, industry tools, and career placement support.
          </p>
        </div>

        <Link
          href="/courses"
          className="button-md btn-navy shrink-0 gap-2 font-bold"
        >
          <span>Browse all 22 programs</span>
          <ArrowRightIcon className="w-4 h-4 text-[#FFD400]" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featured.map((p) => (
          <Link
            key={p.slug}
            href={`/courses/${p.slug}`}
            className="group rounded-2xl bg-[#FAFBFD] hover:bg-white border border-[#E3E7F1] hover:border-[#283B8E]/40 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              {/* Card Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F4F6FB]">
                {courseImages[p.slug] ? (
                  <Image
                    src={courseImages[p.slug]}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-bold text-[#0A1540]">
                    {p.name}
                  </div>
                )}
                {p.popular && (
                  <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-[#FFD400] text-[#0A1540] font-bold text-[10px] shadow">
                    Popular
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5">
                <span className="caption-4 font-bold text-[#283B8E] uppercase tracking-wider block mb-1">
                  {p.track}
                </span>
                <h3 className="title-4 text-[#0A1540] group-hover:text-[#283B8E] transition-colors leading-snug mb-2 font-bold">
                  {p.name}
                </h3>
                <p className="body-5 text-[#555F80] line-clamp-2 mb-4">
                  {p.description}
                </p>

                <div className="flex items-center justify-between text-xs text-[#555F80] py-2 border-y border-[#E3E7F1]">
                  <span>{p.duration}</span>
                  <span className="font-semibold text-[#0A1540]">{p.liveHours}</span>
                </div>
              </div>
            </div>

            {/* Card Footer */}
            <div className="p-5 pt-0 flex items-center justify-between">
              <div>
                <span className="caption-5 text-[#555F80] block">From</span>
                <span className="title-3 font-bold font-mono text-[#0A1540]">{p.smartFee}</span>
              </div>
              <span className="caption-3 font-bold text-[#283B8E] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                View course →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
