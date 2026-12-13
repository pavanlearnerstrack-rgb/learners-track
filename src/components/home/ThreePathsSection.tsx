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
    image: "/img/site/hero-classroom.webp",
    icon: Code,
  },
  {
    eyebrow: "13 Programs · 6–12 Months",
    title: "Advanced Diploma Programs",
    description:
      "Explore specialised diploma pathways offered in collaboration with Manipur International University, with structured learning and subject-focused training.",
    href: "/advanced-diploma",
    cta: "View Programs",
    image: "/img/courses/datascience.webp",
    icon: Certificate,
  },
  {
    eyebrow: "12 Specialisations · 3 Years",
    title: "Undergraduate Degree Programs",
    description:
      "Explore vocational degree pathways combining academic study with practical, career-oriented learning.",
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
            Learning Pathways
          </span>
          <h2 className="heading-1 text-white">
            Explore Our Programs
          </h2>
          <p className="body-2 text-[#9AA8C4]">
            Find a learning pathway that matches your academic background, interests and career goals.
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
