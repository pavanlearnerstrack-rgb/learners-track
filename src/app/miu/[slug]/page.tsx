import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { miuSpecialisations, MiuProgram } from "@/data/miu";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MiuSemesterViewer from "@/components/miu/MiuSemesterViewer";
import { CheckCircleIcon, ArrowRightIcon, GraduationCapIcon, StarIcon } from "@/components/Icons";

export function generateStaticParams() {
  return miuSpecialisations.map((spec) => ({
    slug: spec.slug,
  }));
}

export default async function MiuSpecialisationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = miuSpecialisations.find((s) => s.slug === slug);

  if (!spec) {
    notFound();
  }

  const related = miuSpecialisations
    .filter((s) => s.slug !== spec.slug && s.category === spec.category)
    .slice(0, 2);

  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#0A1540] text-white py-12 sm:py-16 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#CAD2E8] mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/miu" className="hover:text-white transition-colors">B.Voc Degrees</Link>
            <span>/</span>
            <span className="text-[#FFDD00] font-semibold truncate max-w-[200px] sm:max-w-none">{spec.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              {/* Badges */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#111C4E] border border-[#283B8E] text-[#FFDD00] font-bold text-xs uppercase tracking-wider">
                  {spec.degree} Degree · {spec.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>UGC Recognised University Partnership</span>
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black hero-text-gradient leading-tight">
                {spec.name}
              </h1>

              <p className="text-sm sm:text-base text-[#E6EAF5] max-w-2xl leading-relaxed text-pretty">
                {spec.summary}
              </p>

              {/* Key Quick Facts Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-xl text-left">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Duration</span>
                  <span className="text-xs sm:text-sm font-bold text-white">{spec.duration}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Degree Fee</span>
                  <span className="text-xs sm:text-sm font-bold text-[#FFDD00]">{spec.fee}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 col-span-2 sm:col-span-1">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Weightage</span>
                  <span className="text-xs sm:text-sm font-bold text-white">60% Skills / 40% Edu</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href="/book-demo"
                  className="btn-sun px-6 py-3.5 rounded-xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 shadow-lg text-center"
                >
                  <span>Apply for free counselling</span>
                  <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
                </Link>

                <Link
                  href="/miu"
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors text-center"
                >
                  <span>Browse all 12 specialisations</span>
                </Link>
              </div>
            </div>

            {/* University Lockup Card */}
            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#111C4E] border border-[#283B8E] text-center shadow-xl space-y-4">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-white p-2 flex items-center justify-center shadow-md">
                  <Image
                    src="/brand/miu-seal.png"
                    alt="Manipur International University seal"
                    width={72}
                    height={72}
                    className="w-16 h-16 object-contain"
                  />
                </div>

                <div>
                  <span className="caption-5 font-bold uppercase tracking-wider text-[#FFDD00] block">
                    Degree Awarding Authority
                  </span>
                  <h3 className="text-base font-bold text-white mt-0.5">
                    Manipur International University
                  </h3>
                  <p className="caption-4 text-[#CAD2E8] mt-1 leading-snug">
                    Established under Manipur Act No. 8 of 2018 & UGC Act 1956
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 text-xs text-[#E6EAF5] space-y-1.5 text-left">
                  <div className="flex items-center gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Nationwide & Global UGC Recognition</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Valid for Higher Studies & Govt. Jobs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>National Skills Qualification Aligned</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Body */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-14">
        {/* 1. Overview & Practical Focus */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block">
              Program Overview
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1540]">
              What you will master in {spec.name}
            </h2>
            <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
              {spec.description}
            </p>

            {/* Eligibility & Internship Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E3E7F1]">
                <strong className="text-xs font-bold text-[#0A1540] block mb-1 uppercase tracking-wider text-[#283B8E]">
                  Admission Eligibility
                </strong>
                <p className="text-xs text-[#4A5568] leading-relaxed">
                  {spec.eligibility}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E3E7F1]">
                <strong className="text-xs font-bold text-[#0A1540] block mb-1 uppercase tracking-wider text-[#0F7B57]">
                  Clinical / Industry Internship
                </strong>
                <p className="text-xs text-[#4A5568] leading-relaxed">
                  {spec.internship}
                </p>
              </div>
            </div>
          </div>

          {/* Tools & Labs Box */}
          <div className="lg:col-span-4 p-6 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1] space-y-4">
            <span className="caption-4 uppercase font-bold text-[#283B8E] block">
              Key Tools & Equipment Covered
            </span>
            <ul className="space-y-2.5">
              {spec.toolsAndEquipments.map((tool) => (
                <li key={tool} className="flex items-center gap-2.5 text-xs text-[#0A1540] font-semibold">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57] shrink-0" />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2. Two-Part Semester Curriculum Viewer */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block">
                6-Semester Comprehensive Curriculum
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1540]">
                Two-Part Semester Syllabus & Practical Labs
              </h2>
            </div>
            <span className="text-xs text-[#555F80]">
              60% Practical Skills · 40% General Education
            </span>
          </div>

          {/* Interactive Semester Viewer Component */}
          <MiuSemesterViewer semesters={spec.semesters} />
        </div>

        {/* 3. Accredited Multi-Exit Ladder */}
        <div className="space-y-6">
          <div>
            <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block">
              Flexible Career Progression
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1540]">
              Accredited Multiple Exit Qualifications
            </h2>
            <p className="text-xs sm:text-sm text-[#555F80] mt-1">
              Aligned with the National Skills Qualifications Framework (NSQF). Earn recognized credentials at every year mark.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase font-bold text-[#283B8E] block mb-1">Year 1 Exit · 60 Credits</span>
                <h3 className="title-3 font-bold text-[#0A1540]">Diploma</h3>
                <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">NSQF Level 5</span>
                <p className="text-xs text-[#4A5568] mt-3 leading-relaxed">
                  Entry-level operational and laboratory technician qualification with foundational practical skill mastery.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase font-bold text-[#283B8E] block mb-1">Year 2 Exit · 120 Credits</span>
                <h3 className="title-3 font-bold text-[#0A1540]">Advanced Diploma</h3>
                <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">NSQF Level 6</span>
                <p className="text-xs text-[#4A5568] mt-3 leading-relaxed">
                  Supervisory technical credential covering specialized equipment operation, complex diagnostic protocols, and industry projects.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border-2 border-[#283B8E] shadow-md flex flex-col justify-between relative">
              <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#FFD400] text-[#0A1540] font-bold text-[10px] shadow">
                Full Graduation Degree
              </span>
              <div>
                <span className="font-mono text-xs uppercase font-bold text-[#283B8E] block mb-1">Year 3 Completion · 180 Credits</span>
                <h3 className="title-3 font-bold text-[#0A1540]">B.Voc Degree</h3>
                <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">NSQF Level 7</span>
                <p className="text-xs text-[#4A5568] mt-3 leading-relaxed">
                  Complete UGC recognized Bachelor of Vocation degree. Eligible for civil service exams, university master programs, and corporate roles.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4. Career Roles & Employment Paths */}
        <div className="p-8 rounded-3xl bg-[#FAFBFD] border border-[#E3E7F1] space-y-6">
          <div>
            <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block">
              Employment Readiness
            </span>
            <h2 className="text-2xl font-bold text-[#0A1540]">
              Target Career Roles & Job Profiles
            </h2>
            <p className="text-xs sm:text-sm text-[#555F80] mt-1">
              Graduates from this specialisation are recruited across hospitals, diagnostic laboratories, corporate tech firms, and research facilities.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {spec.careerRoles.map((role) => (
              <div
                key={role}
                className="p-4 rounded-xl bg-white border border-[#E3E7F1] flex items-center gap-3 shadow-sm"
              >
                <div className="w-8 h-8 rounded-lg bg-[#283B8E]/10 text-[#283B8E] flex items-center justify-center shrink-0">
                  <StarIcon className="w-4 h-4 fill-[#283B8E]" />
                </div>
                <span className="text-xs font-bold text-[#0A1540] leading-snug">
                  {role}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Transparent Fee Block */}
        <div className="p-8 rounded-3xl bg-gradient-to-br from-[#FAFBFD] to-white border-2 border-[#283B8E] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="caption-4 uppercase font-bold text-[#283B8E] block">
              Fee Structure & Payment Schedule
            </span>
            <h3 className="title-2 font-bold text-[#0A1540]">
              Programme fee: {spec.fee}
            </h3>
            <p className="text-xs sm:text-sm text-[#555F80] max-w-xl">
              Covers all 3 years of tuition, 6 semesters of clinical/coding lab sessions, internal examinations, and university registration. Available as ₹30,000 per semester with flexible monthly EMI assistance.
            </p>
          </div>

          <Link
            href="/book-demo"
            className="btn-sun px-6 py-3.5 rounded-xl font-bold text-sm tracking-tight shrink-0 w-full md:w-auto text-center"
          >
            Apply for admission counselling
          </Link>
        </div>

        {/* 6. Related Specialisations */}
        {related.length > 0 && (
          <div className="space-y-4">
            <h3 className="title-3 font-bold text-[#0A1540]">
              Related {spec.category} Specialisations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/miu/${rel.slug}`}
                  className="p-6 rounded-2xl bg-white border border-[#E3E7F1] hover:border-[#283B8E] shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div>
                    <span className="caption-5 uppercase font-bold text-[#283B8E] block mb-1">
                      {rel.category}
                    </span>
                    <h4 className="title-4 font-bold text-[#0A1540] group-hover:text-[#283B8E] transition-colors">
                      {rel.name}
                    </h4>
                    <p className="text-xs text-[#555F80] line-clamp-2 mt-2 leading-relaxed">
                      {rel.summary}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E3E7F1] flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-[#0A1540]">{rel.fee}</span>
                    <span className="text-[#283B8E] font-bold group-hover:underline flex items-center gap-1">
                      <span>View details</span>
                      <ArrowRightIcon className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
