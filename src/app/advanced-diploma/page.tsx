import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { GraduationCap, Clock, ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { advancedDiplomas } from "@/data/diplomas";
import { trackBadgeColors } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Advanced Diploma & Master Programs with MIU (13 Programs) | Learners Track",
  description:
    "Career focused 6 to 12 month Advanced Diploma and Master certification programs with Manipur International University, from ₹47,000 to ₹80,000.",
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
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      {/* Electric-Blue Framed Hero for 13 Advanced Diplomas */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 px-4 sm:px-6 border-b border-white/[0.08] overflow-hidden">
        <div className="absolute inset-0 ambient-glow-hero pointer-events-none" />
        <div className="max-w-[1200px] mx-auto relative z-10 space-y-6">
          <nav className="flex items-center gap-2 text-xs text-[#94A3C4]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link href="/miu" className="hover:text-white transition-colors">MIU Partnership</Link>
            <span>/</span>
            <span className="text-[#9DC0FF] font-semibold">Advanced Diplomas (13)</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2F6BFF]/20 border border-[#2F6BFF]/45 text-[#9DC0FF] text-xs font-semibold">
                <GraduationCap size={15} weight="bold" />
                <span>6 to 12 Months · Single Programme Fee · With MIU</span>
              </div>

              <h1 className="heading-1 font-semibold">
                MIU Advanced{" "}
                <span className="hero-text-gradient">Diplomas (13)</span>
              </h1>

              <p className="body-2 text-[#B6C3E0] max-w-2xl prose-justify">
                Focused 6 to 12 month university diploma and master certifications ranging from ₹47,000 to ₹80,000. Designed for graduates and professionals building specialised production portfolios.
              </p>

              <div className="pt-1 flex flex-col sm:flex-row gap-3">
                <a
                  href="#diploma-grid"
                  className="btn-electric min-h-[46px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Browse all 13 diplomas</span>
                  <ArrowRight size={15} weight="bold" />
                </a>
                <Link
                  href="/bvoc"
                  className="btn-glass min-h-[46px] px-5 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Explore 3 year B.Voc degrees</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 glass-panel p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                  <Image
                    src="/brand/miu-seal.png"
                    alt="Manipur International University seal"
                    width={36}
                    height={36}
                    className="w-8 h-8 object-contain"
                  />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-[#9DC0FF] block">
                    Awarding Partner
                  </span>
                  <strong className="text-sm font-semibold text-white">Manipur International University</strong>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-[#D4DFF7]">
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#2F6BFF] shrink-0" />
                  <span>13 specialised diploma tracks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#2F6BFF] shrink-0" />
                  <span>₹47,000 to ₹80,000 tuition range</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#2F6BFF] shrink-0" />
                  <span>1 year LMS access &amp; recorded archives</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* All 13 Diplomas Grid */}
      <section id="diploma-grid" className="py-16 sm:py-24 px-4 sm:px-6 max-w-[1200px] mx-auto w-full scroll-mt-24">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <EyebrowTag>6 to 12 Month Tracks</EyebrowTag>
            <h2 className="heading-2 text-white mt-3">
              All 13 Advanced Diplomas &amp; Certifications
            </h2>
          </div>
          <span className="text-xs font-mono text-[#9DC0FF] tabular-nums">
            ₹47,000 to ₹80,000 · Single programme fee
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advancedDiplomas.map((d) => {
            const trackStyle = trackBadgeColors[d.track] || trackBadgeColors.Development;
            return (
              <div
                key={d.slug}
                className="glass-card border-t-2 flex flex-col justify-between overflow-hidden"
                style={{ borderTopColor: "#2F6BFF" }}
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-[#070D24] border-b border-white/[0.08] overflow-hidden">
                    <Image
                      src={d.image}
                      alt={d.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover opacity-90"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#215AEF] text-white text-[10px] font-semibold shadow">
                        MIU Diploma
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#040816]/85 border border-white/[0.16] text-white text-[10px] font-semibold">
                        {d.duration}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md border",
                          trackStyle.glassBg,
                          trackStyle.glassText,
                          trackStyle.glassBorder
                        )}
                      >
                        {d.track}
                      </span>
                      <span className="text-[11px] text-[#94A3C4] font-medium inline-flex items-center gap-1">
                        <Clock size={12} weight="bold" />
                        <span>{d.mode}</span>
                      </span>
                    </div>

                    <h3 className="title-3 font-semibold text-white leading-snug">
                      <Link href={`/advanced-diploma/${d.slug}`} className="hover:text-[#38CFEA] transition-colors">
                        {d.name}
                      </Link>
                    </h3>

                    <p className="text-xs text-[#B6C3E0] line-clamp-2 prose-justify">
                      {d.outcomes[0]}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {d.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="text-[10px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.1] font-mono text-[#D4DFF7]"
                        >
                          {tool}
                        </span>
                      ))}
                      {d.tools.length > 3 && (
                        <span className="text-[10px] px-1.5 py-0.5 text-[#94A3C4]">
                          +{d.tools.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-3 border-t border-white/[0.1] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-[#94A3C4] block">
                      Programme fee
                    </span>
                    <span className="font-mono text-base font-semibold text-white tabular-nums">
                      {d.fee}
                    </span>
                  </div>

                  <Link
                    href={`/advanced-diploma/${d.slug}`}
                    className="btn-electric min-h-[42px] px-4 py-2 text-xs inline-flex items-center gap-1.5"
                  >
                    <span>View diploma</span>
                    <ArrowRight size={13} weight="bold" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ + Enquiry */}
      <section className="py-16 px-4 sm:px-6 bg-[#070D24] border-t border-white/[0.08]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="heading-3 text-white">Advanced Diploma FAQ</h2>
            <Accordion defaultValue={[0]} className="space-y-3">
              {diplomaFaqs.map((f, idx) => (
                <AccordionItem
                  key={f.q}
                  value={idx}
                  className="rounded-2xl bg-white/[0.05] border border-white/[0.12] px-5"
                >
                  <AccordionTrigger className="py-4 text-sm font-semibold text-white hover:text-[#9DC0FF] hover:no-underline text-left">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm text-[#B6C3E0] border-t border-white/[0.1] prose-justify">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:col-span-6">
            <ProgramEnquiryForm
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
