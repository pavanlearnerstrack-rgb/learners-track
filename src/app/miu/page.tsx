import React from "react";
import Link from "next/link";
import Image from "next/image";
import { miuSpecialisations } from "@/data/miu";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GraduationCapIcon, CheckCircleIcon, ArrowRightIcon } from "@/components/Icons";

const exitLevels = [
  { year: "Year 1", credential: "Diploma", nsqf: "NSQF Level 4 and 5", credits: "60 Credits", desc: "Foundational technical core, hands on laboratory practice, and workplace competencies." },
  { year: "Year 2", credential: "Advanced Diploma", nsqf: "NSQF Level 6", credits: "120 Credits", desc: "Specialized engineering knowledge, industrial live internship, and applied project development." },
  { year: "Year 3", credential: "B.Voc Degree", nsqf: "NSQF Level 7", credits: "180 Credits", desc: "Full UGC recognised Bachelor of Vocation degree with capstone research and corporate placement." },
];

export default function MiuDegreePage() {
  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      {/* Header */}
      <section className="bg-[#0A1540] text-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">MIU Partnership</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111C4E] border border-[#1C2B72]">
                <GraduationCapIcon className="w-4 h-4 text-[#FFD400]" />
                <span className="caption-3 uppercase font-bold text-[#FFD400] tracking-wider">
                  UGC Recognised University Partnership
                </span>
              </div>

              <h1 className="heading-1 hero-text-gradient">
                B.Voc degrees with Manipur International University
              </h1>

              <p className="body-2 text-[#E6E9F5] max-w-2xl text-pretty">
                Three year undergraduate vocational degrees (6 semesters) combining 60% skills training with 40% general education, aligned with the National Skills Qualifications Framework (NSQF).
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/book-demo"
                  className="button-lg btn-sun"
                >
                  Book free counselling session
                </Link>
                <a
                  href="#specialisations"
                  className="button-lg bg-[#111C4E] hover:bg-[#1C2B72] text-white border border-[#1C2B72] font-semibold"
                >
                  Browse 12 specialisations
                </a>
              </div>
            </div>

            {/* University Seal and Campus */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-[#1C2B72] shadow-2xl bg-[#111C4E]">
                <Image
                  src="/img/miu/campus.webp"
                  alt="Manipur International University campus"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 380px"
                  className="object-cover"
                />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-[#0A1540]/90 backdrop-blur-sm border border-white/20 text-[11px] font-bold text-[#FFD400]">
                  UGC Recognised
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 60/40 Ratio Bar & Academic Counters */}
      <section className="py-14 px-4 sm:px-6 bg-[#FAFBFD] border-b border-[#E3E7F1]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <span className="caption-4 uppercase font-bold text-[#283B8E] block mb-1">
                Vocational Framework
              </span>
              <h2 className="title-2 font-bold text-[#0A1540] mb-3">
                60% Practical skills / 40% General education
              </h2>
              <p className="body-4 text-[#555F80]">
                Unlike conventional theoretical degree courses, every semester is weighted heavily toward laboratory practice, coding sprints, and industry internships.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold mb-2">
                <span className="text-[#283B8E]">60% Skills & Labs</span>
                <span className="text-[#9A5300]">40% General Theory</span>
              </div>
              <div className="h-4 w-full rounded-full bg-[#E3E7F1] overflow-hidden flex">
                <div className="h-full bg-[#283B8E]" style={{ width: "60%" }} />
                <div className="h-full bg-[#FFD400]" style={{ width: "40%" }} />
              </div>
              <p className="caption-5 text-[#555F80] mt-2">
                180 credits completed over 6 semesters with corporate placement drives.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 text-center">
            <div className="p-5 rounded-2xl bg-white border border-[#E3E7F1]">
              <span className="text-3xl font-mono font-bold text-[#0A1540] block">100+</span>
              <span className="caption-4 text-[#555F80]">University faculty</span>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-[#E3E7F1]">
              <span className="text-3xl font-mono font-bold text-[#283B8E] block">50+</span>
              <span className="caption-4 text-[#555F80]">Academic programs</span>
            </div>
            <div className="p-5 rounded-2xl bg-white border border-[#E3E7F1]">
              <span className="text-3xl font-mono font-bold text-[#0A1540] block">10+</span>
              <span className="caption-4 text-[#555F80]">Research centres</span>
            </div>
          </div>
        </div>
      </section>

      {/* Multiple Entry & Exit Ladder */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block mb-2">
            Flexible progression
          </span>
          <h2 className="heading-2 text-[#0A1540]">
            Multiple entry and exit policy
          </h2>
          <p className="body-3 text-[#555F80] mt-2 text-pretty">
            Under NEP guidelines, students have the option to exit after any academic year with a government recognised qualification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {exitLevels.map((lvl) => (
            <div
              key={lvl.year}
              className="p-6 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="caption-4 uppercase font-bold text-[#283B8E] font-mono">{lvl.year}</span>
                  <span className="caption-5 px-2 py-0.5 rounded bg-white text-[#0A1540] font-bold border border-[#E3E7F1]">
                    {lvl.nsqf}
                  </span>
                </div>
                <h3 className="title-3 font-bold text-[#0A1540] mb-2">{lvl.credential}</h3>
                <p className="body-4 text-[#555F80] mb-4">{lvl.desc}</p>
              </div>
              <div className="pt-3 border-t border-[#E3E7F1] caption-4 text-[#555F80]">
                {lvl.credits} completed
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12 Specialisations Catalog */}
      <section id="specialisations" className="py-16 px-4 sm:px-6 bg-[#FAFBFD] border-t border-[#E3E7F1]">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10">
            <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block mb-1">
              Degree specialisations
            </span>
            <h2 className="heading-2 text-[#0A1540]">
              All 12 B.Voc specialisations
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {miuSpecialisations.map((spec) => (
              <Link
                key={spec.slug}
                href={`/miu/${spec.slug}`}
                className="group p-6 rounded-2xl bg-white border border-[#E3E7F1] hover:border-[#283B8E] shadow-sm hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="caption-4 font-bold text-[#283B8E]">{spec.degree} Degree</span>
                    <span className="caption-5 text-[#0F7B57] font-semibold">UGC Recognised</span>
                  </div>
                  <h3 className="title-4 font-bold text-[#0A1540] group-hover:text-[#283B8E] transition-colors leading-snug mb-2">
                    {spec.name}
                  </h3>
                  <p className="body-5 text-[#555F80] line-clamp-2 mb-4">
                    {spec.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E3E7F1] flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-[#0A1540]">{spec.fee}</span>
                  <span className="caption-4 font-bold text-[#283B8E] group-hover:translate-x-1 transition-transform">
                    View degree →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
