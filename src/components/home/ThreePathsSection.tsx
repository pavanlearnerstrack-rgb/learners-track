import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Certificate, GraduationCap, Compass } from "@phosphor-icons/react/dist/ssr";
import { Card, CardContent } from "@/components/ui/card";

const pathways = [
  {
    id: "short",
    eyebrow: "22 Career Programs",
    title: "Short technical programs",
    duration: "3 to 6 months",
    fee: "₹5,999 to ₹9,999",
    audience: "Ideal for students, freshers, and working professionals adding job ready skills quickly.",
    image: "/img/courses/fullstackdev-course.webp",
    href: "/courses?type=short",
    cta: "Explore 22 short programs",
    icon: Certificate,
  },
  {
    id: "diploma",
    eyebrow: "13 University Diplomas",
    title: "MIU Advanced diplomas",
    duration: "6 to 12 months",
    fee: "₹47,000 to ₹80,000",
    audience: "Ideal for graduates and diploma holders aiming for deep domain specialisation with Manipur International University.",
    image: "/img/courses/powerbi.webp",
    href: "/courses?type=diploma",
    cta: "Explore 13 advanced diplomas",
    icon: Compass,
  },
  {
    id: "bvoc",
    eyebrow: "12 UGC Degrees",
    title: "B.Voc degree programs",
    duration: "3 years · 6 semesters",
    fee: "₹1,80,000 total",
    audience: "Ideal after 10+2 for a full UGC recognised undergraduate degree combining 60% skills with 40% education.",
    image: "/img/miu/campus.webp",
    href: "/courses?type=bvoc",
    cta: "Explore 12 B.Voc degrees",
    icon: GraduationCap,
  },
];

export default function ThreePathsSection() {
  return (
    <section
      aria-label="Three learning pathways at Learners Track"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-white border-b border-line"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-2">
            Three academic pathways
          </span>
          <h2 className="heading-2 text-brand-navy">
            Pick the format built for <span className="highlight-word">your career stage</span>
          </h2>
          <p className="body-3 text-slate mt-2 prose-justify">
            Whether you need a three month technical skill upgrade, a year long university diploma, or a complete three year undergraduate degree, every format includes practical projects and placement preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {pathways.map((item) => {
            const IconComp = item.icon;
            return (
              <Card
                key={item.id}
                className="border border-line border-t-4 border-t-brand-primary rounded-2xl bg-surface-subtle hover:bg-white shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden py-0 gap-0"
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-brand-navy overflow-hidden border-b border-line">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-brand-navy/95 text-brand-accent text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                      <IconComp size={13} weight="fill" />
                      <span>{item.eyebrow}</span>
                    </div>
                  </div>

                  <CardContent className="p-6 space-y-3">
                    <h3 className="title-2 font-bold text-brand-navy">{item.title}</h3>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold tabular-nums">
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-line text-brand-navy">
                        {item.duration}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-brand-tint text-brand-primary font-mono">
                        {item.fee}
                      </span>
                    </div>
                    <p className="body-4 text-slate leading-relaxed prose-justify">
                      {item.audience}
                    </p>
                  </CardContent>
                </div>

                <div className="px-6 pb-6 pt-3 border-t border-line/70">
                  <Link
                    href={item.href}
                    className="btn-navy min-h-[44px] w-full text-xs font-bold inline-flex items-center justify-center gap-2"
                  >
                    <span>{item.cta}</span>
                    <ArrowRight size={14} weight="bold" className="text-brand-accent" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
