import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { GraduationCap, Clock, Buildings, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { advancedDiplomas } from "@/data/diplomas";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DiplomaCatalogClient from "@/components/diploma/DiplomaCatalogClient";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Advanced Diploma Programs with MIU (13 Programs) | Learners Track",
  description:
    "Explore specialised 6 to 12 month Advanced Diploma and Master certification programs offered in collaboration with Manipur International University through Learners Track.",
};

const diplomaFaqs = [
  {
    q: "Who awards these Advanced Diplomas?",
    a: "All 13 Advanced Diplomas and Master certifications are offered in collaboration with Manipur International University (UGC recognised) through Learners Track.",
  },
  {
    q: "How long do the diplomas run?",
    a: "Programmes run between 6 and 12 months depending on the specialisation, with the exact duration displayed on each diploma card and syllabus page.",
  },
  {
    q: "Do Advanced Diplomas use Smart vs Advance pricing?",
    a: "No. Unlike short certificate courses, each Advanced Diploma carries a single transparent programme fee ranging from ₹47,000 to ₹80,000 (HRMS tuition confirmed on counselling call).",
  },
  {
    q: "How does an Advanced Diploma differ from the 3 year B.Voc degree?",
    a: "Advanced Diplomas are intensive 6 to 12 month career credentials for graduates and professionals, whereas B.Voc is a full 3 year (6 semester) undergraduate degree.",
  },
];

export default function AdvancedDiplomaHubPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F5F7FB] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      {/* 1. Premium Academic Hero */}
      <section className="bg-[#040816] text-white py-16 sm:py-24 px-4 sm:px-6 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto space-y-8">
          <nav className="flex items-center gap-2 text-xs text-[#9AA8C4]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/miu" className="hover:text-white">MIU Partnership</Link>
            <span>/</span>
            <span className="text-white font-semibold">Advanced Diplomas (13)</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-white/[0.06] border border-white/15 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#38CFEA]">
                University-Linked Career Education
              </span>

              <h1 className="display-hero text-white">
                Advance Your Expertise.{" "}
                <span className="hero-text-gradient block">Build Your Future.</span>
              </h1>

              <p className="body-1 text-[#B9C6DF] max-w-2xl">
                Explore specialised university-linked diploma programs designed to develop practical skills, industry knowledge and professional capabilities.
              </p>

              {/* Three Concise Information Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
                <div className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-2.5">
                  <GraduationCap size={16} weight="bold" className="text-[#38CFEA] shrink-0" />
                  <span className="font-semibold text-white">13 Specialised Programs</span>
                </div>
                <div className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-2.5">
                  <Clock size={16} weight="bold" className="text-[#38CFEA] shrink-0" />
                  <span className="font-semibold text-white">6–12 Month Learning Pathways</span>
                </div>
                <div className="px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 flex items-center gap-2.5">
                  <Buildings size={16} weight="bold" className="text-[#38CFEA] shrink-0" />
                  <span className="font-semibold text-white">Manipur International University Partnership</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3.5">
                <a
                  href="#diploma-catalog"
                  className="min-h-[48px] px-7 py-3 rounded-xl bg-[#2F6BFF] hover:bg-[#4178FF] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Explore Diplomas</span>
                  <ArrowRight size={15} weight="bold" />
                </a>
                <Link
                  href="/book-demo"
                  className="min-h-[48px] px-6 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
                >
                  Speak to an Advisor
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#070D24] shadow-2xl">
                <Image
                  src="/img/site/hero-classroom.webp"
                  alt="Learners Track mentor-led classroom for Advanced Diploma cohorts"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. MIU Partnership Identity (White & Navy) */}
      <section className="bg-white py-12 px-4 sm:px-6 border-b border-[#E5E9F0]">
        <div className="max-w-[1200px] mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center gap-2.5">
              <Image
                src="/brand/logo.png"
                alt="Learners Track official logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain shrink-0"
              />
              <span className="font-semibold text-base text-[#101B35] whitespace-nowrap">
                Learners Track
              </span>
            </div>

            <span aria-hidden="true" className="h-7 w-px bg-[#E5E9F0]" />

            <div className="inline-flex items-center gap-2.5">
              <Image
                src="/brand/miu-seal.png"
                alt="Manipur International University official logo"
                width={42}
                height={42}
                className="w-10 h-10 object-contain shrink-0"
              />
              <div>
                <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2855C5] block">
                  University Collaboration
                </span>
                <span className="font-semibold text-sm sm:text-base text-[#101B35]">
                  Manipur International University
                </span>
              </div>
            </div>
          </div>

          <div className="max-w-xl space-y-2">
            <p className="body-4 text-[#596579]">
              These diploma programs are offered in collaboration with Manipur International University through Learners Track, combining live mentor-led instruction with structured syllabus evaluation and official university certification.
            </p>
            <Link
              href="/miu"
              className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1"
            >
              <span>Explore MIU Partnership Hub</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. All 13 Diplomas Catalogue with Category Filtering */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-[1200px] mx-auto w-full space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <EyebrowTag>6 to 12 Month Tracks</EyebrowTag>
            <h2 className="heading-2 text-[#101B35]">
              All 13 Advanced Diplomas &amp; Certifications
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#2855C5] tabular-nums">
            ₹47,000 to ₹80,000 · Single programme fee
          </span>
        </div>

        <DiplomaCatalogClient diplomas={advancedDiplomas} />
      </section>

      {/* 4. FAQ + Diploma-Filtered Enquiry */}
      <section className="py-16 px-4 sm:px-6 bg-white border-t border-[#E5E9F0]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="heading-3 text-[#101B35]">Advanced Diploma FAQ</h2>
            <Accordion defaultValue={[0]} className="space-y-3">
              {diplomaFaqs.map((f, idx) => (
                <AccordionItem
                  key={f.q}
                  value={idx}
                  className="rounded-xl bg-[#F5F7FB] border border-[#E5E9F0] px-5"
                >
                  <AccordionTrigger className="py-4 text-sm font-semibold text-[#101B35] hover:text-[#2855C5] hover:no-underline text-left">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm text-[#596579] border-t border-[#E5E9F0]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:col-span-6">
            <ProgramEnquiryForm
              variant="paper"
              programFilter="diploma"
              defaultProgramSlug="advanced-diploma-data-analytics"
              source="counselling"
              heading="Request syllabus & fee details"
              subheading="Speak directly on WhatsApp with our admissions team about intake schedules and eligibility."
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
