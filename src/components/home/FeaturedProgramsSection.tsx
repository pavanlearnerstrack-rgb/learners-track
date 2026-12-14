import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { allPrograms, shortPrograms, diplomaCatalog, bvocCatalog } from "@/lib/programs";

const FEATURED_SLUGS = [
  "full-stack-web-development",
  "data-science",
  "generative-ai",
  "cyber-security-and-ethical-hacking",
  "aws",
  "power-bi",
];

export default function FeaturedProgramsSection() {
  const featured = FEATURED_SLUGS.map((slug) =>
    shortPrograms.find((p) => p.slug === slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const totalCount = shortPrograms.length + diplomaCatalog.length + bvocCatalog.length || allPrograms.length;

  return (
    <section
      aria-label="Featured programs"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F5F7FB] border-y border-[#E5E9F0] text-[#101B35]"
    >
      <div className="max-w-[1200px] mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <h2 className="heading-2 text-[#101B35]">Featured programs</h2>
            <p className="body-4 text-[#687386]">
              Cohort-based technical tracks with verified projects.
            </p>
          </div>
          <Link
            href="/courses"
            className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1 shrink-0"
          >
            <span>All {totalCount} programs</span>
            <ArrowRight size={13} weight="bold" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((program) => (
            <div
              key={program.slug}
              className="rounded-xl border border-[#E5E9F0] bg-white overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] w-full bg-[#F5F7FB]">
                  <Image
                    src={program.image}
                    alt={program.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover"
                  />
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[#687386] tabular-nums">
                    <span>{program.duration}</span>
                    <span className="font-semibold text-[#101B35]">
                      {program.smartFee || "Counselling fee"}
                    </span>
                  </div>

                  <h3 className="title-4 text-[#101B35]" data-program-name>
                    {program.name}
                  </h3>

                  <div className="flex flex-wrap gap-1.5">
                    {program.tools.slice(0, 3).map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 rounded-md bg-[#F5F7FB] border border-[#E5E9F0] text-[11px] font-medium text-[#596579]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2">
                <Link
                  href={`/courses/${program.slug}`}
                  className="btn-secondary min-h-[40px] w-full px-3 text-xs inline-flex items-center justify-center gap-1.5"
                >
                  <span>View</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
