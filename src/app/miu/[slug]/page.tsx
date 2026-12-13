import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle, ArrowRight, Briefcase } from "@phosphor-icons/react/dist/ssr";
import { miuSpecialisations } from "@/data/miu";
import { safeJsonLd } from "@/lib/safeJsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MiuSemesterViewer from "@/components/miu/MiuSemesterViewer";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import MobileStickyBar from "@/components/MobileStickyBar";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function generateStaticParams() {
  return miuSpecialisations.map((spec) => ({
    slug: spec.slug,
  }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const spec = miuSpecialisations.find((s) => s.slug === slug);
  if (!spec) return { title: "Degree Not Found | Learners Track" };
  return {
    title: `B.Voc in ${spec.name} | Manipur International University | Learners Track`,
    description: `${spec.name} is a 3 year B.Voc degree with Manipur International University offered through Learners Track. ${spec.summary}`,
  };
}

export default async function MiuSpecialisationDetailPage({ params }: Props) {
  const { slug } = await params;
  const spec = miuSpecialisations.find((s) => s.slug === slug);
  if (!spec) notFound();

  const related = miuSpecialisations
    .filter((s) => s.slug !== spec.slug && s.category === spec.category)
    .slice(0, 2);

  const degreeFaqs = [
    {
      q: "How long is this B.Voc degree?",
      a: "Three years, split into six semesters (60% practical skills training and 40% general education).",
    },
    {
      q: "Can I exit before completing three years?",
      a: "Yes. Aligned with NSQF guidelines, learners can exit after Year 1 with a Diploma, after Year 2 with an Advanced Diploma, or complete Year 3 for the B.Voc Degree.",
    },
    {
      q: "Is Manipur International University UGC recognised?",
      a: "Yes. Established under Manipur Act No. 8 of 2018 and recognised under Section 2(f) of the UGC Act, 1956.",
    },
    {
      q: "What are the eligibility criteria and fee schedule?",
      a: `Eligibility: ${spec.eligibility} Programme fee is listed at ${spec.fee} for the 3 year degree; speak with admissions for semester schedule and EMI options.`,
    },
  ];

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `B.Voc in ${spec.name}`,
    description: spec.summary,
    provider: {
      "@type": "EducationalOrganization",
      name: "Manipur International University & Learners Track",
      sameAs: "https://www.learnerstrack.com/miu",
    },
    offers: {
      "@type": "Offer",
      price: 180000,
      priceCurrency: "INR",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: degreeFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main id="main-content" className="min-h-screen bg-white text-brand-navy flex flex-col justify-between pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(courseJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }}
      />

      <Navbar />

      {/* Hero Section */}
      <section className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-[#CAD2E8] mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/miu" className="hover:text-white">MIU Partnership</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold truncate max-w-[200px] sm:max-w-none">{spec.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-brand-accent text-brand-navy text-xs font-bold">
                  {spec.degree} Degree · {spec.category}
                </Badge>
                <Badge className="bg-white/10 text-emerald-300 border border-emerald-400/30 text-xs">
                  UGC Recognised
                </Badge>
              </div>

              <h1 className="heading-1 hero-text-gradient">{spec.name}</h1>

              <p className="body-2 text-[#E6EAF5] max-w-2xl">{spec.summary}</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-xl">
                <div className="p-3 rounded-xl bg-surface-dark-card border border-surface-dark-border">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Duration</span>
                  <span className="text-xs sm:text-sm font-bold text-white">{spec.duration}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-dark-card border border-surface-dark-border">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Programme Fee</span>
                  <span className="text-xs sm:text-sm font-bold font-mono text-brand-accent tabular-nums">{spec.fee}</span>
                </div>
                <div className="p-3 rounded-xl bg-surface-dark-card border border-surface-dark-border col-span-2 sm:col-span-1">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Ratio</span>
                  <span className="text-xs sm:text-sm font-bold text-white">60% Skills / 40% Edu</span>
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/book-demo"
                  className="btn-sun min-h-[44px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Apply for counselling</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>
                <Link
                  href="/miu"
                  className="min-h-[44px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-semibold inline-flex items-center justify-center"
                >
                  Browse all 12 specialisations
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-surface-dark-card border border-surface-dark-border text-center space-y-4">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-white p-2 flex items-center justify-center">
                  <Image
                    src="/brand/miu-seal.png"
                    alt="Manipur International University seal"
                    width={72}
                    height={72}
                    className="w-16 h-16 object-contain"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-brand-accent block">
                    Awarding University
                  </span>
                  <h2 className="title-4 font-bold text-white mt-0.5">Manipur International University</h2>
                  <p className="text-xs text-[#CAD2E8] mt-1">Manipur Act No. 8 of 2018 &amp; UGC Act 1956</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-4">
            <span className="text-xs uppercase font-bold text-brand-primary tracking-wider block">
              Program Overview
            </span>
            <h2 className="heading-3 text-brand-navy">What you will learn in {spec.name}</h2>
            <p className="body-3 text-slate">{spec.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-surface-subtle border border-line">
                <strong className="text-xs font-bold text-brand-primary block mb-1 uppercase">Eligibility</strong>
                <p className="text-xs text-brand-navy leading-relaxed">{spec.eligibility}</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-subtle border border-line">
                <strong className="text-xs font-bold text-ok block mb-1 uppercase">Practical Internship</strong>
                <p className="text-xs text-brand-navy leading-relaxed">{spec.internship}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 p-6 rounded-2xl bg-surface-subtle border border-line space-y-4">
            <span className="text-xs uppercase font-bold text-brand-primary block">
              Tools &amp; Lab Equipment
            </span>
            <ul className="space-y-2.5">
              {spec.toolsAndEquipments.map((tool) => (
                <li key={tool} className="flex items-center gap-2.5 text-xs text-brand-navy font-semibold">
                  <CheckCircle size={16} weight="fill" className="text-ok shrink-0" />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Two-part Semester Curriculum */}
        <MiuSemesterViewer semesters={spec.semesters} />

        {/* Accredited Exit Levels */}
        <div className="space-y-5">
          <div>
            <span className="text-xs uppercase font-bold text-brand-primary tracking-wider block">
              NSQF Multiple Exits
            </span>
            <h2 className="heading-3 text-brand-navy">Accredited graduation levels</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-line">
              <span className="font-mono text-xs uppercase font-bold text-brand-primary block mb-1">Year 1 Completion</span>
              <h3 className="title-3 font-bold text-brand-navy">Diploma (NSQF Level 4/5)</h3>
              <p className="text-xs text-slate mt-2 leading-relaxed">Foundational practical lab proficiency and entry operational roles.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-line">
              <span className="font-mono text-xs uppercase font-bold text-brand-primary block mb-1">Year 2 Completion</span>
              <h3 className="title-3 font-bold text-brand-navy">Advanced Diploma (NSQF 6)</h3>
              <p className="text-xs text-slate mt-2 leading-relaxed">Specialised workflows, industrial projects and supervised practice.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white border-2 border-brand-primary">
              <span className="font-mono text-xs uppercase font-bold text-brand-primary block mb-1">Year 3 Completion</span>
              <h3 className="title-3 font-bold text-brand-navy">B.Voc Degree (NSQF 7)</h3>
              <p className="text-xs text-slate mt-2 leading-relaxed">Complete UGC recognised undergraduate degree with capstone defence.</p>
            </div>
          </div>
        </div>

        {/* Career Roles */}
        <div className="p-6 sm:p-8 rounded-2xl bg-surface-subtle border border-line space-y-5">
          <h2 className="heading-3 text-brand-navy">Target Career Roles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {spec.careerRoles.map((role) => (
              <div key={role} className="p-4 rounded-xl bg-white border border-line flex items-center gap-3">
                <Briefcase size={16} weight="fill" className="text-brand-primary shrink-0" />
                <span className="text-xs font-bold text-brand-navy">{role}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ + Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4 border-t border-line">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="heading-3 text-brand-navy">Program FAQ</h2>
            <Accordion className="space-y-2.5">
              {degreeFaqs.map((faq, idx) => (
                <AccordionItem
                  key={faq.q}
                  value={`spec-faq-${idx}`}
                  className="rounded-xl bg-surface-subtle border border-line px-4"
                >
                  <AccordionTrigger className="py-3.5 text-sm font-bold text-brand-navy text-left hover:no-underline min-h-[48px]">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm text-slate leading-relaxed border-t border-line">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              defaultProgramSlug={spec.slug}
              source="counselling"
              heading={`Enquire about B.Voc in ${spec.name}`}
              subheading="Check eligibility, batch schedule and semester tuition options."
            />
          </div>
        </div>

        {/* Related Specialisations */}
        {related.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-line">
            <h3 className="title-2 font-bold text-brand-navy">Related {spec.category} Degrees</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/miu/${rel.slug}`}
                  className="p-6 rounded-2xl bg-surface-subtle border border-line hover:border-brand-primary transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <Badge variant="secondary" className="mb-2 text-[10px]">{rel.category}</Badge>
                    <h4 className="title-3 font-bold text-brand-navy">{rel.name}</h4>
                    <p className="text-xs text-slate mt-1.5 line-clamp-2">{rel.summary}</p>
                  </div>
                  <div className="pt-3 border-t border-line flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-brand-navy tabular-nums">{rel.fee} (3 years)</span>
                    <span className="font-bold text-brand-primary inline-flex items-center gap-1">
                      <span>View degree</span>
                      <ArrowRight size={12} weight="bold" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <MobileStickyBar
        title={`B.Voc: ${spec.name}`}
        priceLabel={spec.fee}
        ctaLabel="Book counselling"
        ctaHref="/book-demo"
      />
      <Footer />
    </main>
  );
}
