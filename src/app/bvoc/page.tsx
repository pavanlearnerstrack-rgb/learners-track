import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { GraduationCap, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { miuSpecialisations } from "@/data/miu";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MiuSpecialisationCatalog from "@/components/miu/MiuSpecialisationCatalog";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import MobileStickyBar from "@/components/MobileStickyBar";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "B.Voc Degrees Catalogue (12 Specialisations) | UGC Recognised with MIU",
  description:
    "Browse all 12 UGC recognised 3 year B.Voc degree specialisations offered with Manipur International University: Health & Allied Sciences, Computing & IT, and Data, AI & Robotics.",
};

const bvocFaqs = [
  {
    q: "How long are the B.Voc degree programs?",
    a: "Each B.Voc degree runs for 3 years across 6 semesters, combining 60% hands on practical training with 40% general education.",
  },
  {
    q: "What are the exit milestones in the B.Voc degree?",
    a: "Learners earn NSQF aligned exit awards: Diploma after Year 1 (L4/L5), Advanced Diploma after Year 2 (L6), and the complete B.Voc Degree after Year 3 (L7).",
  },
  {
    q: "What is the B.Voc degree tuition fee?",
    a: "All 12 B.Voc degree specialisations carry a transparent programme fee of ₹1,80,000 across the 3 year degree, with EMI options explained during academic counselling.",
  },
  {
    q: "Who is eligible to apply for B.Voc degrees?",
    a: "Students who have completed 10+2 (or equivalent) are eligible. Individual specialisation prerequisites are confirmed during admissions counselling.",
  },
];

export default function BvocCatalogPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between pb-20 md:pb-0">
      <Navbar />

      {/* Deep Navy Header for 12 B.Voc Degrees */}
      <section className="bg-[#101B35] text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1D2B50]">
        <div className="max-w-[1200px] mx-auto space-y-8">
          <nav className="flex items-center gap-2 text-xs text-[#B8C5DF]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/miu" className="hover:text-white">MIU Partnership</Link>
            <span>/</span>
            <span className="text-white font-semibold">B.Voc Degrees (12)</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <EyebrowTag dark>
                <GraduationCap size={14} weight="bold" />
                <span>3 Years · 6 Semesters · NSQF Level 4 to 7</span>
              </EyebrowTag>

              <h1 className="heading-1 text-white">
                UGC Recognised B.Voc Degrees (12)
              </h1>

              <p className="body-2 text-[#D8E1F0] max-w-2xl">
                Undergraduate Bachelor of Vocation degrees awarded by Manipur International University combining 60% workplace skill labs with 40% general education. Explore all 12 specialisations grouped by field below.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href="#specialisations"
                  className="btn-primary min-h-[46px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Browse 12 specialisations</span>
                  <ArrowRight size={15} weight="bold" />
                </a>
                <Link
                  href="/advanced-diploma"
                  className="btn-outline-light min-h-[46px] px-5 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Or view 13 shorter Advanced Diplomas</span>
                </Link>
              </div>
            </div>

            {/* White Programme Fee Card for Clear Seal Contrast */}
            <div className="lg:col-span-4 rounded-2xl bg-white text-[#101B35] p-6 space-y-4 shadow-lg">
              <div className="flex items-center gap-3">
                <Image
                  src="/brand/miu-seal.png"
                  alt="MIU Seal"
                  width={40}
                  height={40}
                  className="w-10 h-10 object-contain shrink-0"
                />
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#2855C5] block">
                    Uniform Programme Fee
                  </span>
                  <strong className="text-2xl font-bold text-[#101B35] tabular-nums">
                    ₹1,80,000
                  </strong>
                </div>
              </div>
              <p className="text-xs text-[#596579] leading-relaxed">
                Covers the full 3 year (6 semester) B.Voc degree across all 12 specialisations. EMI options are detailed during academic counselling.
              </p>
              <div className="pt-2 border-t border-[#E6EAF1] grid grid-cols-2 gap-2 text-xs font-semibold text-[#101B35]">
                <div>60% Practical Labs</div>
                <div>40% Education</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B.Voc Exit Ladder */}
      <section className="py-12 px-4 sm:px-6 bg-white border-b border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="editorial-panel p-5 space-y-1.5">
            <span className="text-[11px] text-[#2855C5] font-semibold">Year 1 Exit · Sem 1–2</span>
            <h2 className="title-3 text-[#101B35]">Diploma (NSQF L4–L5)</h2>
            <p className="text-xs text-[#596579]">Core practical toolkit &amp; foundational industry subjects.</p>
          </div>
          <div className="editorial-panel p-5 space-y-1.5">
            <span className="text-[11px] text-[#2855C5] font-semibold">Year 2 Exit · Sem 3–4</span>
            <h2 className="title-3 text-[#101B35]">Advanced Diploma (NSQF L6)</h2>
            <p className="text-xs text-[#596579]">
              Project labs &amp; specialised workflows.{" "}
              <Link href="/advanced-diploma" className="text-[#2855C5] underline">
                See standalone diplomas
              </Link>
              .
            </p>
          </div>
          <div className="editorial-panel p-5 border-[#2855C5]/35 space-y-1.5">
            <span className="text-[11px] text-[#0F6E4E] font-semibold">Year 3 Completion · Sem 5–6</span>
            <h2 className="title-3 text-[#101B35]">B.Voc Degree (NSQF L7)</h2>
            <p className="text-xs text-[#596579]">Full UGC recognised Bachelor of Vocation degree.</p>
          </div>
        </div>
      </section>

      {/* 12 Specialisations Interactive Catalog */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-[1200px] mx-auto w-full space-y-10">
        <div className="max-w-2xl space-y-2">
          <EyebrowTag>All 12 Specialisations</EyebrowTag>
          <h2 className="heading-2 text-[#101B35]">Select a B.Voc degree discipline</h2>
        </div>

        <MiuSpecialisationCatalog specialisations={miuSpecialisations} />
      </section>

      {/* FAQ + Application */}
      <section className="py-16 px-4 sm:px-6 bg-white border-t border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="heading-3 text-[#101B35]">B.Voc Admissions FAQ</h2>
            <Accordion defaultValue={[0]} className="space-y-3">
              {bvocFaqs.map((f, idx) => (
                <AccordionItem
                  key={f.q}
                  value={idx}
                  className="rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] px-5"
                >
                  <AccordionTrigger className="py-4 text-sm font-semibold text-[#101B35] hover:text-[#2855C5] hover:no-underline text-left">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm text-[#596579] border-t border-[#E6EAF1]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
          <div className="lg:col-span-6">
            <ProgramEnquiryForm
              variant="paper"
              source="counselling"
              heading="Apply for B.Voc counselling"
              subheading="Discuss eligibility, semesters, and the ₹1,80,000 fee schedule directly on WhatsApp."
            />
          </div>
        </div>
      </section>

      <MobileStickyBar
        title="B.Voc Degrees (MIU)"
        priceLabel="3 Years · ₹1,80,000"
        ctaLabel="Apply counselling"
        ctaHref="/book-demo"
      />

      <Footer />
    </main>
  );
}
