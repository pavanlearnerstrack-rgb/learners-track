import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  CheckCircle,
  ArrowRight,
  Clock,
  GraduationCap,
  Briefcase,
  Wrench,
} from "@phosphor-icons/react/dist/ssr";
import { advancedDiplomas } from "@/data/diplomas";
import { trackBadgeColors } from "@/lib/programs";
import { safeJsonLd } from "@/lib/safeJsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TwoPartCurriculum from "@/components/curriculum/TwoPartCurriculum";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import MobileStickyBar from "@/components/MobileStickyBar";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return advancedDiplomas.map((d) => ({ slug: d.slug }));
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = advancedDiplomas.find((x) => x.slug === slug);
  if (!d) return { title: "Program Not Found | Learners Track" };
  return {
    title: `${d.name} (${d.duration}) | MIU Advanced Diploma | Learners Track`,
    description: `${d.name} is a ${d.duration} program with Manipur International University, offered through Learners Track (${d.mode}). Programme fee: ${d.fee}.`,
    openGraph: {
      title: `${d.name} | Learners Track`,
      description: `${d.duration} Advanced Diploma awarded with Manipur International University. Fee: ${d.fee}.`,
      images: [d.image],
    },
  };
}

export default async function AdvancedDiplomaDetailPage({ params }: Props) {
  const { slug } = await params;
  const d = advancedDiplomas.find((x) => x.slug === slug);
  if (!d) notFound();

  const related = advancedDiplomas
    .filter((x) => x.slug !== d.slug && (x.track === d.track || true))
    .slice(0, 3);

  const trackColor = trackBadgeColors[d.track] || trackBadgeColors.Development;

  const curriculumModules = d.curriculum.map((m, idx) => ({
    number: m.number || String(idx + 1).padStart(2, "0"),
    title: m.title,
    subtitle: `${d.name} · ${d.duration}`,
    topics: m.topics,
    tools: d.tools.slice(0, 5),
    outcome: d.outcomes[idx % d.outcomes.length] || undefined,
  }));

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: d.name,
    description: `${d.name} (${d.duration}) offered with Manipur International University through Learners Track.`,
    provider: {
      "@type": "EducationalOrganization",
      name: "Learners Track",
      sameAs: "https://www.learnerstrack.com",
    },
    ...(d.feeNumber
      ? {
          offers: {
            "@type": "Offer",
            price: d.feeNumber,
            priceCurrency: "INR",
          },
        }
      : {}),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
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
            <Link href="/advanced-diploma" className="hover:text-white">Advanced diplomas</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold truncate max-w-[220px] sm:max-w-none">{d.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-brand-accent text-brand-navy font-bold text-xs px-3 py-1">
                  With MIU · UGC Recognised
                </Badge>
                <Badge className="bg-white/10 text-white border border-white/20 text-xs">
                  {d.track} Track
                </Badge>
              </div>

              <h1 className="heading-1 hero-text-gradient">{d.name}</h1>

              <p className="body-2 text-[#E6EAF5] max-w-2xl">
                A {d.duration} intensive advanced diploma program awarded with Manipur International University and delivered live through Learners Track ({d.mode}).
              </p>

              {/* Key Facts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-surface-dark-card border border-surface-dark-border">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Duration</span>
                  <span className="text-sm font-bold text-white inline-flex items-center gap-1 mt-0.5">
                    <Clock size={14} weight="bold" className="text-brand-accent" />
                    {d.duration}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-dark-card border border-surface-dark-border">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Programme Fee</span>
                  <span className="text-sm font-bold font-mono text-brand-accent tabular-nums block mt-0.5">
                    {d.fee}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-dark-card border border-surface-dark-border">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Mode</span>
                  <span className="text-xs font-bold text-white block mt-1">{d.mode}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-surface-dark-card border border-surface-dark-border">
                  <span className="text-[10px] uppercase font-bold text-[#CAD2E8] block">Awarded by</span>
                  <span className="text-xs font-bold text-white block mt-1">MIU University</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link
                  href="/book-demo"
                  className="btn-sun min-h-[44px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Book a free demo class</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>
                <a
                  href="#diploma-syllabus"
                  className="min-h-[44px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center"
                >
                  Inspect {d.curriculum.length} month syllabus
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/15 bg-surface-dark-card shadow-2xl">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-brand-navy/90 border border-white/15 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center">
                    <Image
                      src="/brand/miu-seal.png"
                      alt="MIU Seal"
                      width={32}
                      height={32}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-bold text-brand-accent block">
                      University Certified
                    </span>
                    <span className="text-xs font-bold text-white block">
                      Advanced Skill Certification &amp; Statement of Marks
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview, Eligibility, Highlights, Outcomes */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-brand-primary block mb-1">
                Program Overview
              </span>
              <h2 className="heading-3 text-brand-navy">
                What you will be able to do
              </h2>
            </div>

            <ul className="space-y-3">
              {d.outcomes.map((out) => (
                <li
                  key={out}
                  className="p-3.5 rounded-xl bg-surface-subtle border border-line flex items-start gap-3 text-xs sm:text-sm text-brand-navy"
                >
                  <CheckCircle size={18} weight="fill" className="text-ok shrink-0 mt-0.5" />
                  <span className="font-medium leading-relaxed">{out}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-2xl bg-brand-tint border border-line space-y-3">
              <div className="flex items-center gap-2 text-brand-primary">
                <GraduationCap size={18} weight="bold" />
                <h3 className="title-4 font-bold text-brand-navy">Admission Eligibility</h3>
              </div>
              <p className="body-4 text-brand-navy leading-relaxed">{d.eligibility}</p>
              <div className="pt-3 border-t border-line/80 flex items-center justify-between text-xs">
                <span className="text-slate">Programme fee</span>
                <span className="font-mono font-bold text-brand-navy text-sm tabular-nums">
                  {d.fee} · EMI available
                </span>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-line space-y-3">
              <h3 className="title-4 font-bold text-brand-navy flex items-center gap-2">
                <Wrench size={17} weight="bold" className="text-brand-primary" />
                <span>Tools &amp; Technologies Covered ({d.tools.length})</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {d.tools.map((t) => (
                  <Badge
                    key={t}
                    variant="secondary"
                    className={cn(
                      "text-xs font-medium border",
                      trackColor.bg,
                      trackColor.text,
                      trackColor.border
                    )}
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Two-Part Month-by-Month Curriculum */}
        <div id="diploma-syllabus" className="scroll-mt-20">
          <TwoPartCurriculum
            eyebrow="Complete Month by Month Syllabus"
            heading={`${d.curriculum.length} Month Structured Curriculum`}
            subheading={`Inspect topics and practical labs across all ${d.duration} of the ${d.name} syllabus.`}
            modules={curriculumModules}
            unitLabel="Month"
          />
        </div>

        {/* Career Roles + Certificate Sample */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-surface-subtle border border-line space-y-5">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-brand-primary block mb-1">
                Career Opportunities
              </span>
              <h2 className="heading-3 text-brand-navy">
                Roles this diploma prepares you for
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {d.careerRoles.map((role) => (
                <div
                  key={role}
                  className="p-3.5 rounded-xl bg-white border border-line flex items-center gap-2.5 shadow-xs"
                >
                  <Briefcase size={16} weight="fill" className="text-brand-primary shrink-0" />
                  <span className="text-xs font-bold text-brand-navy">{role}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-white border border-line space-y-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-brand-primary block mb-1">
                Certificate on Completion
              </span>
              <h3 className="title-2 font-bold text-brand-navy">
                MIU Diploma &amp; Statement of Marks
              </h3>
              <p className="body-4 text-slate mt-1">
                On completing the program you receive an Advanced Skill Certification Diploma and a statement of marks from Manipur International University.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-line bg-surface-subtle">
                <Image
                  src="/img/miu/degree-sample.webp"
                  alt="MIU diploma sample"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-line bg-surface-subtle">
                <Image
                  src="/img/miu/sample-miu-certificate.webp"
                  alt="MIU certificate sample"
                  fill
                  className="object-contain p-2"
                />
              </div>
            </div>
          </div>
        </div>

        {/* FAQ + Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4 border-t border-line">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-brand-primary block mb-1">
                Questions Answered
              </span>
              <h2 className="heading-3 text-brand-navy">
                Frequently asked questions
              </h2>
            </div>

            <Accordion className="space-y-2.5">
              {d.faq.map((f, idx) => (
                <AccordionItem
                  key={f.q}
                  value={`dip-faq-${idx}`}
                  className="rounded-xl bg-surface-subtle border border-line px-4"
                >
                  <AccordionTrigger className="py-3.5 text-sm font-bold text-brand-navy text-left hover:no-underline min-h-[48px]">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm text-slate leading-relaxed border-t border-line">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              defaultProgramSlug={d.slug}
              source="course-enquiry"
              heading={`Enquire about ${d.name}`}
              subheading={`Programme fee: ${d.fee}. Ask our team about eligibility, upcoming batch dates and EMI support.`}
            />
          </div>
        </div>

        {/* Related Diplomas */}
        <div className="space-y-5 pt-6 border-t border-line">
          <div className="flex items-center justify-between">
            <h2 className="heading-3 text-brand-navy">Related Advanced Diplomas</h2>
            <Link
              href="/advanced-diploma"
              className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center gap-1"
            >
              <span>View all 13</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/advanced-diploma/${r.slug}`}
                className="p-5 rounded-2xl bg-surface-subtle border border-line hover:border-brand-primary transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-2">
                    <Badge variant="secondary">{r.track}</Badge>
                    <span className="font-mono text-slate">{r.duration}</span>
                  </div>
                  <h3 className="title-4 font-bold text-brand-navy">{r.name}</h3>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-line text-xs">
                  <span className="font-mono font-bold text-brand-navy tabular-nums">{r.fee}</span>
                  <span className="font-bold text-brand-primary inline-flex items-center gap-1">
                    <span>View details</span>
                    <ArrowRight size={12} weight="bold" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MobileStickyBar
        title={d.name}
        priceLabel={d.fee}
        ctaLabel="Book free demo"
        ctaHref="/book-demo"
      />
      <Footer />
    </main>
  );
}
