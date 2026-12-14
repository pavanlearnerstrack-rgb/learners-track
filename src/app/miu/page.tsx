import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import CompactFaqAccordion from "@/components/shared/CompactFaqAccordion";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { diplomaCatalog, bvocCatalog } from "@/lib/programs";

export const metadata: Metadata = {
  title: "Manipur International University Partnership Hub | Learners Track",
  description:
    "Academic partnership with UGC recognised Manipur International University across 13 Advanced Diplomas and 12 B.Voc degrees.",
};

const comparisonRows = [
  { label: "Duration", diploma: "6–12 months", bvoc: "3 years (6 semesters)" },
  { label: "Fee model", diploma: "₹47,000–₹80,000", bvoc: "₹1,80,000 {{fee_basis}}" },
  { label: "Entry", diploma: "12th pass / Graduate", bvoc: "10+2 / Equivalent" },
  { label: "Exit", diploma: "Single completion", bvoc: "Year 1, 2, or 3 exit" },
  { label: "Credential", diploma: "Advanced Diploma", bvoc: "UGC B.Voc Degree" },
  { label: "Best for", diploma: "Fast career entry", bvoc: "Full degree + skills" },
];

const partnershipFaqs = [
  {
    q: "Is Manipur International University UGC recognised?",
    a: "Yes. Manipur International University is a UGC recognised university offering vocational degree pathways.",
  },
  {
    q: "How do the two MIU pathways differ?",
    a: "Advanced Diplomas run 6 to 12 months. B.Voc degrees run 3 years with 60% practical skills and 40% general education.",
  },
  {
    q: "How does NSQF multiple exit work?",
    a: "B.Voc learners can exit with a Diploma after Year 1, Advanced Diploma after Year 2, or Degree after Year 3.",
  },
  {
    q: "How can employers verify MIU credentials?",
    a: "Use the Verify page or write to support@learnerstrack.com with your certificate reference.",
  },
];

export default function MiuPartnershipHubPage() {
  return (
    <div className="min-h-screen bg-white text-[#101B35] flex flex-col">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="bg-[#101B35] text-white py-14 sm:py-16 px-4 sm:px-6 border-b border-white/10">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <EyebrowTag dark>
                <ShieldCheck size={14} weight="fill" />
                <span>UGC Recognised University Partner</span>
              </EyebrowTag>

              <h1 className="heading-1 text-white">
                Manipur International University Partnership
              </h1>

              <p className="body-3 text-[#C8D4EC] max-w-xl">
                Official academic partnership delivering {diplomaCatalog.length} Advanced Diplomas and {bvocCatalog.length} B.Voc degrees.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  href="/advanced-diploma"
                  className="btn-primary min-h-[44px] px-5 py-2.5 text-sm inline-flex items-center justify-center gap-1.5"
                >
                  <span>Advanced diplomas</span>
                  <ArrowRight size={14} weight="bold" />
                </Link>
                <Link
                  href="/bvoc"
                  className="btn-outline-light min-h-[44px] px-5 py-2.5 text-sm inline-flex items-center justify-center gap-1.5"
                >
                  <span>B.Voc degrees</span>
                  <ArrowRight size={14} weight="bold" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/15 bg-[#0A1540]">
                <Image
                  src="/img/miu/campus.webp"
                  alt="Manipur International University campus"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Two Doors + Fee Note */}
        <section className="py-14 sm:py-16 px-4 sm:px-6 max-w-[1200px] mx-auto space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/advanced-diploma"
              className="rounded-xl border border-[#E5E9F0] bg-white p-6 space-y-3 hover:border-[#2855C5] transition-colors"
            >
              <span className="text-xs font-semibold text-[#2855C5] uppercase tracking-wider">
                {diplomaCatalog.length} Programs · 6–12 Months
              </span>
              <h2 className="title-2 text-[#101B35]">MIU Advanced Diplomas</h2>
              <p className="body-4 text-[#687386]">Single programme fee ₹47,000–₹80,000.</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2855C5]">
                <span>View diplomas</span>
                <ArrowRight size={13} weight="bold" />
              </span>
            </Link>

            <Link
              href="/bvoc"
              className="rounded-xl border border-[#E5E9F0] bg-white p-6 space-y-3 hover:border-[#2855C5] transition-colors"
            >
              <span className="text-xs font-semibold text-[#2855C5] uppercase tracking-wider">
                {bvocCatalog.length} Specialisations · 3 Years
              </span>
              <h2 className="title-2 text-[#101B35]">MIU B.Voc Degrees</h2>
              <p className="body-4 text-[#687386]">Programme fee ₹1,80,000 {"{{fee_basis}}"} · NSQF 4–7.</p>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2855C5]">
                <span>View degrees</span>
                <ArrowRight size={13} weight="bold" />
              </span>
            </Link>
          </div>

          {/* 6-Row Comparison Table */}
          <div className="rounded-xl border border-[#E5E9F0] overflow-hidden">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#F5F7FB] border-b border-[#E5E9F0]">
                  <th className="py-3 px-4 font-semibold text-[#101B35]">Feature</th>
                  <th className="py-3 px-4 font-semibold text-[#101B35]">Advanced Diploma</th>
                  <th className="py-3 px-4 font-semibold text-[#2855C5]">B.Voc Degree</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E9F0]">
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <td className="py-3 px-4 font-semibold text-[#101B35]">{row.label}</td>
                    <td className="py-3 px-4 text-[#596579]">{row.diploma}</td>
                    <td className="py-3 px-4 text-[#101B35] font-medium">{row.bvoc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 px-4 sm:px-6 bg-[#F5F7FB] border-y border-[#E5E9F0]">
          <div className="max-w-[1200px] mx-auto space-y-6">
            <h2 className="heading-2 text-[#101B35]">Partnership questions</h2>
            <CompactFaqAccordion faqs={partnershipFaqs} initialCount={4} />
          </div>
        </section>

        {/* Enquiry */}
        <section className="py-14 px-4 sm:px-6 max-w-[1200px] mx-auto">
          <ProgramEnquiryForm
            source="counselling"
            heading="MIU admissions desk"
            subheading="Confirm eligibility, fee basis, and upcoming intake dates."
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}
