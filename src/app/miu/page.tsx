import React from "react";
import Link from "next/link";
import Image from "next/image";
import { miuSpecialisations } from "@/data/miu";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MiuSpecialisationCatalog from "@/components/miu/MiuSpecialisationCatalog";
import { GraduationCapIcon, CheckCircleIcon, ArrowRightIcon } from "@/components/Icons";

const miuFaqs = [
  {
    q: "Are the B.Voc degrees UGC recognised and valid for government exams?",
    a: "Yes. Manipur International University is established by the State Legislature of Manipur under Act No. 8 of 2018 and recognized by the University Grants Commission (UGC) under Section 2(f) of the UGC Act 1956. B.Voc degrees are formal Bachelor degrees eligible for all government civil service examinations, public sector employment, and postgraduate university admissions (M.Voc, MBA, MCA, M.Sc).",
  },
  {
    q: "How does the multiple entry and exit ladder work?",
    a: "Under the National Skills Qualifications Framework (NSQF), students can exit after Year 1 with a Diploma (NSQF Level 5, 60 credits), after Year 2 with an Advanced Diploma (NSQF Level 6, 120 credits), or complete Year 3 for the full B.Voc Degree (NSQF Level 7, 180 credits). Students who pause studies can re-enter within the academic framework to complete remaining credits.",
  },
  {
    q: "What is the fee structure and are monthly EMI plans available?",
    a: "The total 3-year programme tuition fee is ₹1,80,000, payable as ₹30,000 per semester across the 6 academic semesters. Learners Track provides flexible zero-cost and low-cost monthly EMI options in partnership with recognized educational finance institutions.",
  },
  {
    q: "What are the eligibility criteria for enrolling in a B.Voc degree?",
    a: "Candidates must have completed 10+2 / Intermediate in any stream from a recognized central or state education board, or hold a recognized 3-year polytechnic diploma. For Allied Healthcare tracks (Medical Imaging, Critical Care, Dialysis), a science background with Biology or Chemistry is preferred.",
  },
  {
    q: "How do I verify the university transcript and credentials?",
    a: "Students receive official semester grade sheets, mark lists, and degree transcripts issued by Manipur International University. Transcripts and degree certificates can be authenticated online through the Learners Track credential portal at /verify or via the university academic registrar.",
  },
];

export default function MiuDegreePage() {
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
            <span className="text-[#FFDD00] font-semibold">MIU University Partnership</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111C4E] border border-[#283B8E]">
                <GraduationCapIcon className="w-4 h-4 text-[#FFDD00]" />
                <span className="text-[11px] sm:text-xs uppercase font-extrabold text-[#FFDD00] tracking-wider">
                  UGC Recognised University Partnership
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black hero-text-gradient leading-tight">
                B.Voc degrees with Manipur International University
              </h1>

              <p className="text-sm sm:text-base text-[#E6EAF5] max-w-xl leading-relaxed text-pretty">
                Three year undergraduate vocational degrees (6 semesters) combining 60% skills training with 40% general education, aligned with NSQF levels L4 through L7 and multiple exit credentials.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href="/book-demo"
                  className="btn-sun px-6 py-3.5 rounded-xl font-bold text-sm tracking-tight flex items-center justify-center gap-2 shadow-lg text-center"
                >
                  <span>Book free counselling</span>
                  <ArrowRightIcon className="w-4 h-4 text-brand-navy" />
                </Link>

                <a
                  href="#specialisations"
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors text-center"
                >
                  <span>Browse 12 specialisations</span>
                  <ArrowRightIcon className="w-3.5 h-3.5 text-[#FFDD00]" />
                </a>
              </div>
            </div>

            {/* Right Campus Photo & Co-Brand Lockup */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-[#283B8E] aspect-[4/3] w-full shadow-2xl bg-[#111C4E]">
                <Image
                  src="/img/miu/campus.webp"
                  alt="Manipur International University campus"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1540]/90 via-transparent to-transparent" />

                {/* In Partnership Lockup Overlay */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#0A1540]/90 backdrop-blur-md border border-white/15 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                    <Image
                      src="/brand/miu-seal.png"
                      alt="MIU Seal"
                      width={36}
                      height={36}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div>
                    <span className="caption-5 font-bold uppercase text-[#FFDD00] block">
                      In partnership with
                    </span>
                    <strong className="text-xs font-bold text-white block">
                      Manipur International University
                    </strong>
                    <span className="text-[10px] text-neutral-300">
                      UGC Act 1956 · Govt Recognized
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts Band (4 Static Items) */}
      <section className="py-8 bg-[#FAFBFD] border-b border-[#E3E7F1] px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          <div className="p-4 rounded-xl bg-white border border-[#E3E7F1] shadow-sm">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-[#0A1540] block">3 Years</span>
            <span className="caption-4 text-[#555F80] font-semibold">Total Duration</span>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#E3E7F1] shadow-sm">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-[#283B8E] block">6 Semesters</span>
            <span className="caption-4 text-[#555F80] font-semibold">180 Credits</span>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#E3E7F1] shadow-sm">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-[#0A1540] block">NSQF L4–L7</span>
            <span className="caption-4 text-[#555F80] font-semibold">National Standards</span>
          </div>
          <div className="p-4 rounded-xl bg-white border border-[#E3E7F1] shadow-sm">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-[#0F7B57] block">60% / 40%</span>
            <span className="caption-4 text-[#555F80] font-semibold">Skills vs Education</span>
          </div>
        </div>
      </section>

      {/* Skills vs General Education Split */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="p-6 sm:p-8 rounded-3xl bg-[#FAFBFD] border border-[#E3E7F1] space-y-6">
          <div className="max-w-2xl">
            <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block">
              Curriculum Architecture
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0A1540]">
              60% Practical Skill Training & 40% General Higher Education
            </h2>
            <p className="text-xs sm:text-sm text-[#555F80] mt-1">
              Unlike purely theoretical university degrees, B.Voc devotes the majority of academic credits to hands-on laboratory experiments, clinical rotations, coding sprints, and live corporate internships.
            </p>
          </div>

          {/* Flat Two-Segment Bar */}
          <div>
            <div className="h-5 sm:h-6 w-full rounded-full overflow-hidden flex shadow-inner">
              <div className="h-full bg-[#FFD400] w-[60%] flex items-center justify-center text-[10px] sm:text-xs font-bold text-[#0A1540]">
                60% Practical Skills & Labs
              </div>
              <div className="h-full bg-[#0A1540] w-[40%] flex items-center justify-center text-[10px] sm:text-xs font-bold text-white">
                40% General Education
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-3 text-xs">
              <div className="text-left">
                <strong className="text-[#0A1540] block font-bold">108 Practical Credits</strong>
                <span className="text-[#555F80] text-[11px]">Laboratory simulations, hospital rotations, capstone coding & live tools</span>
              </div>
              <div className="text-right">
                <strong className="text-[#0A1540] block font-bold">72 Foundation Credits</strong>
                <span className="text-[#555F80] text-[11px]">Theoretical principles, mathematics, workplace communications & ethics</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Exit Qualification Ladder */}
      <section className="py-8 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-6">
        <div>
          <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block">
            Accredited Exit Pathways
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1540]">
            Three-Stage Progressive Exit Ladder
          </h2>
          <p className="text-xs sm:text-sm text-[#555F80] mt-1">
            Flexibility to graduate with formal credentials at the end of each academic year, in full alignment with NSQF guidelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase font-bold text-[#283B8E] block mb-1">Year 1 · 60 Credits</span>
              <h3 className="title-3 font-bold text-[#0A1540]">Diploma</h3>
              <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">NSQF Level 5</span>
              <p className="text-xs text-[#4A5568] mt-3 leading-relaxed">
                Foundational technical knowledge, hands-on laboratory practice, and workplace competencies.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm flex flex-col justify-between">
            <div>
              <span className="font-mono text-xs uppercase font-bold text-[#283B8E] block mb-1">Year 2 · 120 Credits</span>
              <h3 className="title-3 font-bold text-[#0A1540]">Advanced Diploma</h3>
              <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">NSQF Level 6</span>
              <p className="text-xs text-[#4A5568] mt-3 leading-relaxed">
                Specialized domain knowledge, equipment operation, clinical procedures, and live industrial internship.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border-2 border-[#283B8E] shadow-md flex flex-col justify-between relative">
            <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-[#FFD400] text-[#0A1540] font-bold text-[10px] shadow">
              Bachelor Graduation
            </span>
            <div>
              <span className="font-mono text-xs uppercase font-bold text-[#283B8E] block mb-1">Year 3 · 180 Credits</span>
              <h3 className="title-3 font-bold text-[#0A1540]">B.Voc Degree</h3>
              <span className="caption-4 text-[#0F7B57] font-semibold block mt-0.5">NSQF Level 7</span>
              <p className="text-xs text-[#4A5568] mt-3 leading-relaxed">
                Full UGC recognized Bachelor degree. Qualifies graduates for postgraduate studies (M.Voc, MBA, MCA) and corporate placements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12 Specialisations Interactive Catalog (3 Tabs + Search) */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-6">
        <div>
          <span className="caption-3 font-bold uppercase tracking-wider text-[#283B8E] block mb-1">
            Degree Catalog
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1540]">
            Browse all 12 B.Voc Specialisations
          </h2>
          <p className="text-xs sm:text-sm text-[#555F80] mt-1">
            Explore industry-aligned degree curricula across healthcare, computing, artificial intelligence, and robotics.
          </p>
        </div>

        <MiuSpecialisationCatalog specialisations={miuSpecialisations} />
      </section>

      {/* Transparent Fee Block */}
      <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="p-8 rounded-3xl bg-gradient-to-br from-[#FAFBFD] to-white border-2 border-[#283B8E] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="caption-4 uppercase font-bold text-[#283B8E] block">
              Official Degree Tuition Rule
            </span>
            <h3 className="title-2 font-bold text-[#0A1540]">
              Programme fee ₹1,80,000 Total 3-Year Tuition
            </h3>
            <p className="text-xs sm:text-sm text-[#555F80] max-w-xl leading-relaxed">
              Covers all 3 academic years (6 semesters), clinical hospital postings, coding lab access, internal assessments, and university examination registration. Flexible payment schedule of ₹30,000 per semester with monthly EMI options.
            </p>
          </div>

          <Link
            href="/book-demo"
            className="btn-sun px-6 py-3.5 rounded-xl font-bold text-sm tracking-tight shrink-0 w-full md:w-auto text-center"
          >
            Apply for admission counselling
          </Link>
        </div>
      </section>

      {/* Who Can Apply & How it Works (3 Short Rows) */}
      <section className="py-10 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-6">
        <div>
          <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block">
            Admissions Roadmap
          </span>
          <h2 className="text-2xl font-bold text-[#0A1540]">
            Who can apply & how enrolment works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-[#E3E7F1]">
            <span className="font-mono text-xs uppercase font-bold text-[#283B8E] block mb-2">Step 01 · Eligibility</span>
            <h3 className="title-4 font-bold text-[#0A1540]">10+2 or Polytechnic Diploma</h3>
            <p className="text-xs text-[#555F80] mt-2 leading-relaxed">
              Pass in 10+2 / Intermediate in any stream from a recognized state/central board, or 3-year polytechnic diploma.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E3E7F1]">
            <span className="font-mono text-xs uppercase font-bold text-[#283B8E] block mb-2">Step 02 · Counselling</span>
            <h3 className="title-4 font-bold text-[#0A1540]">Free Academic Guidance</h3>
            <p className="text-xs text-[#555F80] mt-2 leading-relaxed">
              Meet senior university academic mentors to verify your prerequisites, select your specialisation, and inspect the syllabus.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-[#E3E7F1]">
            <span className="font-mono text-xs uppercase font-bold text-[#283B8E] block mb-2">Step 03 · Enrolment</span>
            <h3 className="title-4 font-bold text-[#0A1540]">Batch Seat Allocation</h3>
            <p className="text-xs text-[#555F80] mt-2 leading-relaxed">
              Submit academic certificates, complete university enrollment, and receive your student ID and LMS portal login.
            </p>
          </div>
        </div>
      </section>

      {/* University FAQ Section (5 Questions) */}
      <section className="py-12 px-4 sm:px-6 bg-[#FAFBFD] border-t border-[#E3E7F1] w-full">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center">
            <span className="caption-3 font-bold uppercase tracking-wider text-[#283B8E] block mb-2">
              University Accreditation
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0A1540]">
              Frequently asked questions about B.Voc
            </h2>
          </div>

          <div className="space-y-3">
            {miuFaqs.map((faq) => (
              <div
                key={faq.q}
                className="p-5 rounded-2xl bg-white border border-[#E3E7F1] shadow-sm space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#0A1540]">
                  {faq.q}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <Link
              href="/verify"
              className="text-xs font-bold text-[#283B8E] hover:underline inline-flex items-center gap-1"
            >
              <span>Need to authenticate a degree certificate? Verify credentials online</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
