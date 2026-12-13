import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  GraduationCap,
  Clock,
  ArrowRight,
  CheckCircle,
} from "@phosphor-icons/react/dist/ssr";
import { advancedDiplomas } from "@/data/diplomas";
import { trackBadgeColors } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Advanced Diploma & Certification Programs with MIU | Learners Track",
  description:
    "Career focused 6 to 12 month Advanced Diploma and Master certification programs with Manipur International University (UGC recognised), from ₹47,000 to ₹80,000.",
};

const diplomaFaqs = [
  {
    q: "Who offers these advanced diplomas?",
    a: "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee.",
  },
  {
    q: "How long do the advanced diploma programs take?",
    a: "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page.",
  },
  {
    q: "How much do the advanced diplomas cost?",
    a: "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page (HRMS fee is shared on counselling call).",
  },
  {
    q: "How do I enrol?",
    a: "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps.",
  },
];

export default function AdvancedDiplomaHubPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white text-brand-navy flex flex-col justify-between">
      <Navbar />

      {/* Editorial Navy Hero */}
      <section className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#CAD2E8] mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">Advanced Diplomas</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-dark-card border border-surface-dark-border">
                <GraduationCap size={15} weight="bold" className="text-brand-accent" />
                <span className="text-[11px] uppercase font-bold text-brand-accent tracking-wider">
                  With Manipur International University (UGC Recognised)
                </span>
              </div>

              <h1 className="heading-1 hero-text-gradient max-w-3xl">
                Advanced diploma programs
              </h1>

              <p className="body-2 text-[#E6EAF5] max-w-2xl">
                Career focused diploma and certification programs from 6 to 12 months with Manipur International University, ranging from ₹47,000 to ₹80,000. Live mentor led sessions, practical projects, and placement support.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href="#diploma-grid"
                  className="btn-sun min-h-[44px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Browse all 13 diplomas</span>
                  <ArrowRight size={15} weight="bold" />
                </a>
                <Link
                  href="/miu"
                  className="min-h-[44px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2"
                >
                  <span>Compare with 3 year B.Voc degrees</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-surface-dark-card border border-surface-dark-border space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shrink-0">
                  <Image
                    src="/brand/miu-seal.png"
                    alt="Manipur International University seal"
                    width={40}
                    height={40}
                    className="w-9 h-9 object-contain"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-accent block">
                    Awarding University
                  </span>
                  <strong className="text-sm font-bold text-white">Manipur International University</strong>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-[#E6EAF5]">
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-brand-accent shrink-0" />
                  <span>13 specialised diplomas and certifications</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-brand-accent shrink-0" />
                  <span>6 to 12 month intensive tracks</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-brand-accent shrink-0" />
                  <span>1 year LMS access &amp; recorded archives</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* All 13 Diplomas Grid */}
      <section id="diploma-grid" className="py-14 px-4 sm:px-6 max-w-7xl mx-auto w-full scroll-mt-20">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs uppercase font-bold tracking-wider text-brand-primary block mb-1">
              6 to 12 Month Tracks
            </span>
            <h2 className="heading-2 text-brand-navy">
              All 13 Advanced Diplomas &amp; Certifications
            </h2>
          </div>
          <span className="text-xs font-semibold text-slate tabular-nums">
            Fees range from ₹47,000 to ₹80,000 · Single programme fee
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advancedDiplomas.map((d) => {
            const trackStyle = trackBadgeColors[d.track] || trackBadgeColors.Development;
            return (
              <Card
                key={d.slug}
                className="border border-line border-t-4 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between overflow-hidden py-0 gap-0"
                style={{ borderTopColor: trackStyle.bar }}
              >
                <div>
                  <div className="relative aspect-[16/9] w-full bg-brand-tint border-b border-line overflow-hidden">
                    <Image
                      src={d.image}
                      alt={d.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <Badge className="bg-brand-navy text-white text-[10px] font-bold">
                        MIU Diploma
                      </Badge>
                      <Badge className="bg-white/95 text-brand-navy border border-line text-[10px] font-bold">
                        {d.duration}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={cn(
                          "font-bold uppercase tracking-wider px-2 py-0.5 rounded border",
                          trackStyle.bg,
                          trackStyle.text,
                          trackStyle.border
                        )}
                      >
                        {d.track}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate font-medium">
                        <Clock size={12} weight="bold" />
                        <span>{d.mode}</span>
                      </span>
                    </div>

                    <h3 className="title-3 font-bold text-brand-navy leading-snug">
                      <Link href={`/advanced-diploma/${d.slug}`} className="hover:text-brand-primary transition-colors">
                        {d.name}
                      </Link>
                    </h3>

                    <p className="text-xs text-slate line-clamp-2">
                      {d.outcomes[0] || d.eligibility}
                    </p>

                    <div className="pt-2 border-t border-line/60">
                      <span className="text-[10px] uppercase font-bold text-slate block mb-1">
                        Tools covered ({d.tools.length})
                      </span>
                      <p className="text-xs font-mono text-brand-navy line-clamp-1">
                        {d.tools.slice(0, 4).join(", ")}
                        {d.tools.length > 4 ? ` +${d.tools.length - 4} more` : ""}
                      </p>
                    </div>
                  </CardContent>
                </div>

                <div className="p-5 pt-0 space-y-3">
                  <div className="p-3 rounded-xl bg-surface-subtle border border-line flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate block">Programme fee</span>
                      <span className="text-base font-bold font-mono text-brand-navy tabular-nums">
                        {d.feeNumber ? `From ${d.fee}` : d.fee}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-ok">EMI available</span>
                  </div>

                  <Link
                    href={`/advanced-diploma/${d.slug}`}
                    className="btn-navy w-full min-h-[44px] px-4 text-xs font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>View syllabus &amp; details</span>
                    <ArrowRight size={13} weight="bold" className="text-brand-accent" />
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* FAQ + Enquiry Section */}
      <section className="py-14 px-4 sm:px-6 bg-surface-subtle border-t border-line">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-brand-primary block mb-1">
                Common Questions
              </span>
              <h2 className="heading-3 text-brand-navy">
                About MIU Advanced Diplomas
              </h2>
            </div>

            <Accordion className="space-y-2.5">
              {diplomaFaqs.map((item, idx) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${idx}`}
                  className="rounded-xl bg-white border border-line px-4"
                >
                  <AccordionTrigger className="py-3.5 text-sm font-bold text-brand-navy text-left hover:no-underline min-h-[48px]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm text-slate leading-relaxed border-t border-line">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              defaultProgramSlug="advanced-diploma-data-analytics"
              source="counselling"
              heading="Admission enquiry for Advanced Diplomas"
              subheading="Eligibility, intake dates, and EMI plans confirmed directly by our admissions counsellors."
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
