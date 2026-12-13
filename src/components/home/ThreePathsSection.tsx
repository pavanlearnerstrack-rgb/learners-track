"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code, GraduationCap, Certificate } from "@phosphor-icons/react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import SpotlightCard from "@/components/SpotlightCard";

const pathways = [
  {
    eyebrow: "22 Programs · 3–6 Months",
    title: "Technical Programs",
    description:
      "Focused skill cohorts in Full Stack, Data Science, Generative AI, Cloud, Cyber Security, and Core Engineering.",
    href: "/courses?type=short",
    cta: "View Programs",
    image: "/img/courses/fullstackdev-course.webp",
    icon: Code,
  },
  {
    eyebrow: "13 Programs · 6–12 Months",
    title: "Advanced Diplomas",
    description:
      "Intensive career-track diplomas delivered with Manipur International University across AI, Analytics, BFSI, and DevOps.",
    href: "/advanced-diploma",
    cta: "View Programs",
    image: "/img/courses/datascience.webp",
    icon: Certificate,
  },
  {
    eyebrow: "12 Specialisations · 3 Years",
    title: "B.Voc Degrees",
    description:
      "UGC-recognised Bachelor of Vocation undergraduate degrees with NSQF Level 4 to 7 multiple entry and exit pathways.",
    href: "/bvoc",
    cta: "View Programs",
    image: "/img/miu/campus.webp",
    icon: GraduationCap,
  },
];

export default function ThreePathsSection() {
  return (
    <section
      aria-label="Explore learning pathways"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#040816] border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto space-y-12">
        <Reveal className="max-w-2xl space-y-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38CFEA] block">
            Explore Learning Pathways
          </span>
          <h2 className="heading-1 text-white">
            Three structured pathways to your career goal
          </h2>
          <p className="body-2 text-[#9AA8C4]">
            Choose a focused technical cohort, a university-aligned diploma, or a three-year vocational degree.
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pathways.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title} className="h-full">
                <SpotlightCard
                  theme="dark"
                  spotlightColor="#2F6BFF"
                  intensity={0.14}
                  borderGlow={0.15}
                  className="luxury-card overflow-hidden flex flex-col justify-between h-full group"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#070D24]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 380px"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#38CFEA]">
                        <Icon size={14} weight="bold" />
                        <span>{item.eyebrow}</span>
                      </div>
                      <h3 className="title-1 text-white">{item.title}</h3>
                      <p className="body-4 text-[#9AA8C4]">{item.description}</p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-[#38CFEA] transition-colors"
                    >
                      <span>{item.cta}</span>
                      <ArrowRight size={15} weight="bold" />
                    </Link>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
