import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { shortPrograms, diplomaCatalog, bvocCatalog } from "@/lib/programs";

const pathways = [
  {
    title: `Short programs (${shortPrograms.length})`,
    fact: "3–6 months · ₹5,999–₹7,999",
    href: "/courses?type=short",
    cta: "View programs",
    image: shortPrograms[0]?.image || "/img/courses/fullstackdev.webp",
  },
  {
    title: `Advanced diplomas (${diplomaCatalog.length})`,
    fact: "6–12 months · ₹47,000–₹80,000",
    href: "/advanced-diploma",
    cta: "View diplomas",
    image: diplomaCatalog[0]?.image || "/img/diplomas/advanced-diploma-data-analytics.webp",
  },
  {
    title: `B.Voc degrees (${bvocCatalog.length})`,
    fact: "3 years · NSQF Levels 4–7",
    href: "/bvoc",
    cta: "View degrees",
    image: "/img/miu/campus.webp",
  },
];

export default function ThreePathsSection() {
  return (
    <section
      aria-label="Choose your path"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-white text-[#101B35]"
    >
      <div className="max-w-[1200px] mx-auto space-y-8">
        <div className="space-y-1.5">
          <h2 className="heading-2 text-[#101B35]">Choose your path</h2>
          <p className="body-4 text-[#687386]">
            Three structured formats aligned with your career timeline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pathways.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-xl border border-[#E5E9F0] bg-white overflow-hidden hover:border-[#2855C5] transition-colors flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full bg-[#F5F7FB] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="title-3 text-[#101B35]">{item.title}</h3>
                  <p className="text-xs font-medium text-[#687386] tabular-nums">{item.fact}</p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2855C5] group-hover:underline">
                  <span>{item.cta}</span>
                  <ArrowRight size={13} weight="bold" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
