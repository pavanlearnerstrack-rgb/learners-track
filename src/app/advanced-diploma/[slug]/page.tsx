import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle, ArrowRight, Clock, GraduationCap, Briefcase, Wrench } from "@phosphor-icons/react/dist/ssr";
import { advancedDiplomas } from "@/data/diplomas";
import { trackBadgeColors } from "@/lib/programs";
import { safeJsonLd } from "@/lib/safeJsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TwoPartCurriculum from "@/components/curriculum/TwoPartCurriculum";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import MobileStickyBar from "@/components/MobileStickyBar";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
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
    ...(d.feeNumber ? { offers: { "@type": "Offer", price: d.feeNumber, priceCurrency: "INR" } } : {}),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: d.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between pb-20 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(courseJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

      <Navbar />

      {/* Dark Glass Hero */}
      <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 px-4 sm:px-6 border-b border-white/[0.08] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 ambient-glow-hero pointer-events-none" />
        <div className="max-w-[1200px] mx-auto relative z-10 space-y-6">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-[#94A3C4]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/advanced-diploma" className="hover:text-white">Advanced diplomas</Link>
            <span>/</span>
            <span className="text-[#9DC0FF] font-semibold truncate max-w-[220px] sm:max-w-none">{d.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#2F6BFF]/20 border border-[#2F6BFF]/45 text-[#9DC0FF] text-xs font-semibold">
                  MIU Advanced Diploma · UGC Recognised
                </span>
                <span className={cn("px-3 py-1 rounded-full text-xs font-semibold border", trackColor.glassBg, trackColor.glassText, trackColor.glassBorder)}>
                  {d.track} Track
                </span>
              </div>

              <h1 className="heading-1 font-semibold">{d.name}</h1>

              <p className="body-2 text-[#B6C3E0] max-w-2xl prose-justify">
                A {d.duration} intensive advanced diploma awarded with Manipur International University and delivered live through Learners Track ({d.mode}).
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 tabular-nums">
                <div className="glass-panel p-3.5 rounded-2xl">
                  <span className="text-[10px] uppercase font-semibold text-[#94A3C4] block">Duration</span>
                  <span className="text-sm font-semibold text-white inline-flex items-center gap-1 mt-0.5">
                    <Clock size={14} weight="bold" className="text-[#9DC0FF]" />
                    {d.duration}
                  </span>
                </div>
                <div className="glass-panel p-3.5 rounded-2xl">
                  <span className="text-[10px] uppercase font-semibold text-[#9DC0FF] block">Programme Fee</span>
                  <span className="text-sm font-mono font-semibold text-white mt-0.5 block">{d.fee}</span>
                </div>
                <div className="glass-panel p-3.5 rounded-2xl">
                  <span className="text-[10px] uppercase font-semibold text-[#94A3C4] block">Mode</span>
                  <span className="text-xs font-semibold text-white mt-1 block">{d.mode}</span>
                </div>
                <div className="glass-panel p-3.5 rounded-2xl">
                  <span className="text-[10px] uppercase font-semibold text-[#94A3C4] block">Awarded by</span>
                  <span className="text-xs font-semibold text-white mt-1 block">MIU University</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link href="/book-demo" className="btn-electric min-h-[48px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2">
                  <span>Book a free demo class</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>
                <a href="#diploma-syllabus" className="btn-glass min-h-[48px] px-5 py-3 text-xs sm:text-sm inline-flex items-center justify-center">
                  Inspect {d.curriculum.length} month syllabus
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-panel p-2.5 space-y-3">
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#070D24]">
                  <Image src={d.image} alt={d.name} fill priority sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" />
                </div>
                <div className="p-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center">
                    <Image src="/brand/miu-seal.png" alt="MIU Seal" width={32} height={32} className="w-8 h-8 object-contain" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-semibold text-[#9DC0FF] block">University Certified</span>
                    <span className="text-xs font-medium text-white block">Advanced Skill Diploma &amp; Statement of Marks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Detail Content */}
      <section className="py-16 px-4 sm:px-6 max-w-[1200px] mx-auto w-full space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div>
              <EyebrowTag>Program Overview</EyebrowTag>
              <h2 className="heading-3 text-white mt-3">What you will be able to do</h2>
            </div>

            <ul className="space-y-3">
              {d.outcomes.map((out) => (
                <li key={out} className="glass-card p-4 flex items-start gap-3 text-xs sm:text-sm text-[#D4DFF7]">
                  <CheckCircle size={18} weight="fill" className="text-[#10B981] shrink-0 mt-0.5" />
                  <span className="leading-relaxed prose-justify">{out}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel p-6 space-y-3 border-[#2F6BFF]/35">
              <div className="flex items-center gap-2 text-[#9DC0FF]">
                <GraduationCap size={18} weight="bold" />
                <h3 className="title-4 text-white">Admission Eligibility</h3>
              </div>
              <p className="body-4 text-[#B6C3E0] prose-justify">{d.eligibility}</p>
              <div className="pt-3 border-t border-white/[0.1] flex items-center justify-between text-xs tabular-nums">
                <span className="text-[#94A3C4]">Single programme fee</span>
                <span className="font-mono font-semibold text-white text-sm">{d.fee} · EMI available</span>
              </div>
            </div>

            <div className="glass-card p-6 space-y-3">
              <h3 className="title-4 text-white flex items-center gap-2">
                <Wrench size={17} weight="bold" className="text-[#9DC0FF]" />
                <span>Tools Covered ({d.tools.length})</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {d.tools.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.12] text-xs font-mono text-[#D4DFF7]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div id="diploma-syllabus" className="scroll-mt-24">
          <TwoPartCurriculum
            eyebrow="Complete Month by Month Syllabus"
            heading={`${d.curriculum.length} Month Structured Curriculum`}
            subheading={`Inspect topics and practical labs across all ${d.duration} of the ${d.name} syllabus.`}
            modules={curriculumModules}
            unitLabel="Month"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 glass-panel p-6 sm:p-8 space-y-5">
            <div>
              <EyebrowTag>Career Opportunities</EyebrowTag>
              <h2 className="heading-3 text-white mt-3">Target job roles</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {d.careerRoles.map((role) => (
                <div key={role} className="p-3.5 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center gap-2.5">
                  <Briefcase size={16} weight="fill" className="text-[#9DC0FF] shrink-0" />
                  <span className="text-xs font-medium text-white">{role}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 glass-panel p-6 sm:p-8 space-y-4">
            <EyebrowTag>Certificate on Completion</EyebrowTag>
            <h3 className="title-2 text-white">MIU Diploma &amp; Statement of Marks</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.12] bg-white/[0.04]">
                <Image src="/img/miu/degree-sample.webp" alt="MIU diploma sample" fill className="object-contain p-2" />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/[0.12] bg-white/[0.04]">
                <Image src="/img/miu/sample-miu-certificate.webp" alt="MIU certificate sample" fill className="object-contain p-2" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4 border-t border-white/[0.08]">
          <div className="lg:col-span-5 space-y-5">
            <EyebrowTag>Questions Answered</EyebrowTag>
            <h2 className="heading-3 text-white">Frequently asked questions</h2>
            <Accordion defaultValue={[0]} className="space-y-2.5">
              {d.faq.map((f, idx) => (
                <AccordionItem key={f.q} value={idx} className="rounded-2xl bg-white/[0.05] border border-white/[0.12] px-4">
                  <AccordionTrigger className="py-3.5 text-sm font-semibold text-white text-left hover:no-underline min-h-[48px]">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm text-[#B6C3E0] leading-relaxed border-t border-white/[0.1] prose-justify">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              variant="glass"
              defaultProgramSlug={d.slug}
              source="course-enquiry"
              heading={`Enquire about ${d.name}`}
              subheading={`Programme fee: ${d.fee}. Confirm eligibility, upcoming intake dates, and EMI options via WhatsApp.`}
            />
          </div>
        </div>

        <div className="space-y-5 pt-6 border-t border-white/[0.08]">
          <div className="flex items-center justify-between">
            <h2 className="heading-3 text-white">Related Advanced Diplomas</h2>
            <Link href="/advanced-diploma" className="text-xs font-semibold text-[#9DC0FF] hover:underline inline-flex items-center gap-1">
              <span>View all 13</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link key={r.slug} href={`/advanced-diploma/${r.slug}`} className="glass-card p-5 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono text-[#9DC0FF] block mb-1.5">{r.duration} · {r.track}</span>
                  <h3 className="title-4 text-white">{r.name}</h3>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/[0.1] text-xs tabular-nums">
                  <span className="font-mono font-semibold text-white">{r.fee}</span>
                  <span className="font-semibold text-[#38CFEA] inline-flex items-center gap-1">
                    <span>View details</span>
                    <ArrowRight size={12} weight="bold" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <MobileStickyBar title={d.name} priceLabel={d.fee} ctaLabel="Book free demo" ctaHref="/book-demo" />
      <Footer />
    </main>
  );
}
