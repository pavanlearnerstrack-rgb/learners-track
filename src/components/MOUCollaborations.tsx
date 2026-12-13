"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCap, ArrowRight, Buildings, CheckCircle } from "@phosphor-icons/react";
import { EyebrowTag } from "@/components/ui/GlassPanel";

const mouColleges = [
  {
    name: "VCET Hyderabad",
    fullTitle: "Vardhaman College of Engineering and Technology",
    city: "Hyderabad, Telangana",
    scope: "Centers of excellence in full stack and generative AI",
    logo: "/uploads/2026-11/vcet-logo-mou18.webp",
    photo: "/uploads/2026-11/vcet-mou-mou18.webp",
    badges: ["Full stack lab", "Campus drives", "AI workshops"],
  },
  {
    name: "Narayana Engineering College",
    fullTitle: "Narayana Engineering College",
    city: "Nellore, Andhra Pradesh",
    scope: "Technical internships and industry skill labs",
    logo: null,
    photo: "/uploads/2026-11/narayana-mou-mou18.webp",
    badges: ["Skill acceleration", "Faculty development", "Project labs"],
  },
  {
    name: "AIMS Degree College for Women",
    fullTitle: "AIMS Degree College for Women",
    city: "Hyderabad, Telangana",
    scope: "Women in technology career launch and corporate placement",
    logo: "/uploads/2026-11/aims-logo-mou18.webp",
    photo: "/uploads/2026-11/aims-mou-mou18.webp",
    badges: ["Women in tech", "Corporate hiring", "Placement mentorship"],
  },
  {
    name: "Anaya Degree College",
    fullTitle: "Anaya Degree College",
    city: "Regional Campus",
    scope: "B.Voc degree integration and vocational credential stacks",
    logo: "/uploads/2026-11/anaya-logo-mou18.webp",
    photo: "/uploads/2026-11/anaya-mou-mou18.webp",
    badges: ["B.Voc integration", "NSQF pathways", "Dual certification"],
  },
];

export default function MOUCollaborations() {
  return (
    <section aria-label="Academic MOU institutional collaborations" className="py-16 sm:py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
        <div className="space-y-3">
          <EyebrowTag>
            <GraduationCap size={15} weight="bold" className="mr-1.5" />
            <span>Academic alliances</span>
          </EyebrowTag>
          <h2 className="heading-2 text-white font-semibold">
            Institutional memorandums of understanding
          </h2>
          <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
            Learners Track actively partners with leading universities and engineering colleges across India to embed live industry curriculum into campus academic tracks.
          </p>
        </div>

        <Link
          href="/book-demo"
          className="btn-electric min-h-[46px] px-5 py-2.5 text-xs font-semibold self-start sm:self-auto inline-flex items-center gap-2 rounded-xl"
        >
          <span>Partner with our institute</span>
          <ArrowRight size={14} weight="bold" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mouColleges.map((col) => (
          <article
            key={col.name}
            className="glass-card p-6 hover:border-[#38CFEA]/45 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="relative w-full h-52 rounded-xl overflow-hidden mb-6 bg-[#070D24] border border-white/15">
                <Image
                  src={col.photo}
                  alt={`${col.name} MOU signing ceremony`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              <div className="flex items-start justify-between gap-4 mb-3">
                <div>
                  <h3 className="heading-3 text-white font-semibold">{col.name}</h3>
                  <p className="caption-2 text-[#9CB0DE]">{col.fullTitle}</p>
                </div>
                {col.logo ? (
                  <div className="relative w-12 h-12 shrink-0 rounded-xl overflow-hidden border border-white/15 bg-white/95 p-1">
                    <Image
                      src={col.logo}
                      alt={`${col.name} logo`}
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 shrink-0 rounded-xl border border-[#2F6BFF]/35 bg-[#2F6BFF]/20 flex items-center justify-center text-[#38CFEA]">
                    <GraduationCap size={22} weight="bold" />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 text-[#9CB0DE] caption-2 mb-4">
                <Buildings size={15} weight="bold" className="text-[#38CFEA]" />
                <span>{col.city}</span>
              </div>

              <p className="body-3 text-[#C7D4F2] mb-5 prose-justify">{col.scope}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {col.badges.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-white/[0.06] text-[#D9E3FA] border border-white/12"
                  >
                    <CheckCircle size={13} weight="fill" className="text-[#38CFEA]" />
                    <span>{b}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="caption-2 text-[#9CB0DE] font-medium">Formal MOU signed</span>
              <span className="caption-2 font-semibold text-[#4AE0AD]">Active cohort underway</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
