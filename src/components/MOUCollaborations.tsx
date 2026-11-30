"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GraduationCapIcon, ArrowRightIcon, BuildingIcon, CheckCircleIcon } from "./Icons";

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

const b7Ease = [0.22, 1, 0.36, 1];

export default function MOUCollaborations() {
  return (
    <section aria-label="Academic MOU institutional collaborations" className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy/5 border border-brand-navy/10 mb-4">
            <GraduationCapIcon className="w-4 h-4 text-brand-primary" />
            <span className="caption-3 uppercase tracking-wider text-brand-navy font-semibold">
              Academic alliances
            </span>
          </div>
          <h2 className="heading-2 text-brand-navy">
            Institutional memorandums of understanding
          </h2>
          <p className="body-2 text-neutral-600 mt-2 max-w-2xl">
            Learners Track actively partners with leading universities and engineering colleges across India to embed live industry curriculum into campus academic tracks.
          </p>
        </div>

        <Link
          href="/book-demo"
          className="btn-sun self-start sm:self-auto flex items-center gap-2"
        >
          <span>Partner with our institute</span>
          <ArrowRightIcon className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mouColleges.map((col) => (
          <article
            key={col.name}
            className="rounded-2xl border border-line bg-surface-light p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
          >
            <div>
              <div className="relative w-full h-48 rounded-xl overflow-hidden mb-6 bg-surface-subtle border border-line">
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
                  <h3 className="heading-3 text-brand-navy">{col.name}</h3>
                  <p className="caption-2 text-neutral-500">{col.fullTitle}</p>
                </div>
                {col.logo ? (
                  <div className="relative w-12 h-12 flex-shrink-0 rounded-lg overflow-hidden border border-line bg-white p-1">
                    <Image
                      src={col.logo}
                      alt={`${col.name} logo`}
                      fill
                      className="object-contain p-1"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 flex-shrink-0 rounded-lg border border-brand-primary/20 bg-brand-primary/10 flex items-center justify-center text-brand-primary">
                    <GraduationCapIcon className="w-6 h-6" />
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 text-neutral-500 caption-2 mb-4">
                <BuildingIcon className="w-4 h-4 text-brand-primary" />
                <span>{col.city}</span>
              </div>

              <p className="body-3 text-neutral-600 mb-5">{col.scope}</p>

              <div className="flex flex-wrap gap-2 mb-6">
                {col.badges.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-brand-tint text-brand-navy border border-brand-navy/10"
                  >
                    <CheckCircleIcon className="w-3.5 h-3.5 text-brand-primary" />
                    <span>{b}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-line flex items-center justify-between">
              <span className="caption-2 text-neutral-500 font-medium">Formal MOU signed</span>
              <span className="caption-2 font-semibold text-brand-primary">Active cohort underway</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
