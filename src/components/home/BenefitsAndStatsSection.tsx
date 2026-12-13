import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";

const boostStats = [
  { figure: "22", label: "short programs across 6 tracks" },
  { figure: "12", label: "B.Voc degree specialisations" },
  { figure: "1 year", label: "of LMS access on every program" },
  { figure: "3", label: "industry verified certificates per program" },
];

const studentBenefits = [
  {
    eyebrow: "Top class practical training",
    title: "An online classroom that does not feel like one",
    image: "/img/benefits/onlineclassroom.webp",
    bullets: [
      "Top class instructors and industry experts",
      "Hands on exercises and capstone projects",
    ],
  },
  {
    eyebrow: "24 x 7 support",
    title: "Dedicated academic guidance when you need it",
    image: "/img/benefits/support.webp",
    bullets: [
      "Dedicated support manager and 24 x 7 support team",
      "Direct interaction with industry experts",
    ],
  },
  {
    eyebrow: "100% job assistance",
    title: "Interview readiness built into your schedule",
    image: "/img/benefits/job.webp",
    bullets: [
      "Resume building support and multiple mock interviews",
      "Soft skill sessions and 200+ hiring partners",
    ],
  },
];

const alumniCompanies = [
  { name: "Google", src: "/img/logos/google-logo.webp" },
  { name: "Meta", src: "/img/logos/meta-logo.webp" },
  { name: "Amazon", src: "/img/logos/amazon-logo.webp" },
  { name: "IBM", src: "/img/logos/ibm-logo.webp" },
  { name: "Cisco", src: "/img/logos/cisco-logo.webp" },
  { name: "TCS", src: "/img/logos/tcs-logo.webp" },
  { name: "Infosys", src: "/img/logos/infosys-logo.webp" },
  { name: "Wipro", src: "/img/logos/wipro-logo.webp" },
];

export default function BenefitsAndStatsSection() {
  return (
    <>
      {/* Boost 5X Stats Band on Navy */}
      <section
        aria-label="Key academic reach metrics"
        className="py-14 sm:py-16 px-4 sm:px-6 bg-brand-navy text-white border-y border-surface-dark-border"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h2 className="heading-2 text-white">
              Boost your job opportunities <span className="text-brand-accent">5X</span>
            </h2>
            <p className="body-3 text-[#CAD2E8] prose-justify">
              With job ready, practical training programs designed around what employers actively hire for.
            </p>
            <Link
              href="/book-demo"
              className="btn-sun min-h-[44px] px-5 py-3 text-xs font-bold inline-flex items-center gap-2"
            >
              <span>Get started</span>
              <ArrowRight size={14} weight="bold" className="text-brand-navy" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {boostStats.map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-2xl bg-surface-dark-card border border-surface-dark-border"
              >
                <span className="text-2xl sm:text-3xl font-mono font-bold text-brand-accent block tabular-nums">
                  {stat.figure}
                </span>
                <span className="text-xs text-[#E6EAF5] mt-1.5 block leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Every Student Gets + Static Alumni Logos */}
      <section
        aria-label="What every student gets and alumni companies"
        className="py-14 sm:py-20 px-4 sm:px-6 bg-white border-b border-line"
      >
        <div className="max-w-7xl mx-auto space-y-14">
          <div className="space-y-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-2">
                Whichever program you choose
              </span>
              <h2 className="heading-2 text-brand-navy">
                What <span className="highlight-word">every student</span> gets
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {studentBenefits.map((b) => (
                <div
                  key={b.eyebrow}
                  className="rounded-2xl border border-line bg-surface-subtle overflow-hidden flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] w-full bg-brand-tint border-b border-line">
                    <Image
                      src={b.image}
                      alt={b.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between bg-white">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-brand-primary block mb-1">
                        {b.eyebrow}
                      </span>
                      <h3 className="title-4 font-bold text-brand-navy">{b.title}</h3>
                    </div>
                    <ul className="space-y-2 pt-3 border-t border-line">
                      {b.bullets.map((pt) => (
                        <li key={pt} className="flex items-start gap-2 text-xs text-slate">
                          <CheckCircle size={15} weight="fill" className="text-[#0F7B57] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Static Alumni Company Logos Strip (No motion, no marquee) */}
          <div className="pt-8 border-t border-line space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-navy">
                Our alumni work at
              </h3>
              <Link href="/jobs" className="text-xs font-bold text-brand-primary hover:underline">
                View hiring partners on Jobs page →
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
              {alumniCompanies.map((comp) => (
                <div
                  key={comp.name}
                  className="h-16 px-4 rounded-xl border border-line bg-surface-subtle flex items-center justify-center"
                >
                  <Image
                    src={comp.src}
                    alt={`${comp.name} logo`}
                    width={96}
                    height={36}
                    className="max-h-8 w-auto object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
