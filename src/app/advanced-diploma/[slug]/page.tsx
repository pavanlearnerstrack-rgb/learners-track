import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle, ArrowRight, Clock, GraduationCap, Wrench } from "@phosphor-icons/react/dist/ssr";
import { advancedDiplomas } from "@/data/diplomas";
import { trackBadgeColors } from "@/lib/programs";
import { safeJsonLd } from "@/lib/safeJsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TwoPartCurriculum from "@/components/curriculum/TwoPartCurriculum";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import CareerOpportunitiesCard from "@/components/diploma/CareerOpportunitiesCard";
import { MIU_ADVANCED_DIPLOMA_BENEFITS } from "@/lib/benefits";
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
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between pb-20 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(courseJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

      <Navbar />

      {/* Editorial Header */}
      <section className="bg-white py-14 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-[#596579]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <Link href="/advanced-diploma" className="hover:text-[#101B35]">Advanced diplomas</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold truncate max-w-[220px] sm:max-w-none">{d.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <EyebrowTag>MIU Advanced Diploma · UGC Recognised</EyebrowTag>
                <span className={cn("px-3 py-1 rounded-md text-xs font-semibold border", trackColor.bg, trackColor.text, trackColor.border)}>
                  {d.track} Track
                </span>
              </div>

              <h1 className="heading-1 text-[#101B35]">{d.name}</h1>

              <p className="body-2 text-[#596579] max-w-2xl">
                A {d.duration} intensive advanced diploma awarded with Manipur International University and delivered live through Learners Track ({d.mode}).
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 tabular-nums">
                <div className="p-3.5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
                  <span className="text-[10px] uppercase font-semibold text-[#596579] block">Duration</span>
                  <span className="text-sm font-semibold text-[#101B35] inline-flex items-center gap-1 mt-0.5">
                    <Clock size={14} weight="bold" className="text-[#2855C5]" />
                    {d.duration}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#EEF2FA] border border-[#DCE4F5]">
                  <span className="text-[10px] uppercase font-semibold text-[#2855C5] block">Programme Fee</span>
                  <span className="text-sm font-bold text-[#101B35] mt-0.5 block">{d.fee}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
                  <span className="text-[10px] uppercase font-semibold text-[#596579] block">Mode</span>
                  <span className="text-xs font-semibold text-[#101B35] mt-1 block">{d.mode}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1]">
                  <span className="text-[10px] uppercase font-semibold text-[#596579] block">Awarded by</span>
                  <span className="text-xs font-semibold text-[#101B35] mt-1 block">MIU University</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link href="/book-demo" className="btn-primary min-h-[48px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2">
                  <span>Book a free demo class</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>
                <a href="#diploma-syllabus" className="btn-secondary min-h-[48px] px-5 py-3 text-xs sm:text-sm inline-flex items-center justify-center">
                  Inspect {d.curriculum.length} month syllabus
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="editorial-card p-3 space-y-3">
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#F6F8FC]">
                  <Image src={d.image} alt={d.name} fill priority sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" />
                </div>
                <div className="p-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#F6F8FC] border border-[#E6EAF1] p-1 shrink-0 flex items-center justify-center">
                    <Image src="/brand/miu-seal.png" alt="MIU Seal" width={32} height={32} className="w-8 h-8 object-contain" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-semibold text-[#2855C5] block">University Certified</span>
                    <span className="text-xs font-semibold text-[#101B35] block">Advanced Skill Diploma &amp; Statement of Marks</span>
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
              <h2 className="heading-3 text-[#101B35] mt-3">What you will be able to do</h2>
            </div>

            <ul className="space-y-3">
              {d.outcomes.map((out) => (
                <li key={out} className="editorial-card p-4 flex items-start gap-3 text-xs sm:text-sm text-[#101B35]">
                  <CheckCircle size={18} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{out}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="editorial-card p-6 space-y-3 border-[#2855C5]/30">
              <div className="flex items-center gap-2 text-[#2855C5]">
                <GraduationCap size={18} weight="bold" />
                <h3 className="title-4 text-[#101B35]">Admission Eligibility</h3>
              </div>
              <p className="body-4 text-[#596579]">{d.eligibility}</p>
              <div className="pt-3 border-t border-[#E6EAF1] flex items-center justify-between text-xs tabular-nums">
                <span className="text-[#596579]">Single programme fee</span>
                <span className="font-bold text-[#101B35] text-sm">{d.fee} · EMI available</span>
              </div>
            </div>

            <div className="editorial-card p-6 space-y-3">
              <h3 className="title-4 text-[#101B35] flex items-center gap-2">
                <Wrench size={17} weight="bold" className="text-[#2855C5]" />
                <span>Tools Covered ({d.tools.length})</span>
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {d.tools.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-md bg-[#F6F8FC] border border-[#E6EAF1] text-xs font-medium text-[#101B35]">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <CareerOpportunitiesCard roles={d.careerRoles} />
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

        {/* Complete Advanced Learning Benefits (16) */}
        <div className="editorial-card p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <EyebrowTag>Complete Program Deliverables</EyebrowTag>
            <h2 className="heading-3 text-[#101B35]">
              All {MIU_ADVANCED_DIPLOMA_BENEFITS.length} Advanced Learning Benefits Included
            </h2>
            <p className="text-xs sm:text-sm text-[#596579]">
              Every MIU Advanced Diploma includes the full Advanced learning experience, Advanced Diploma Certificate, and Course Marksheet.
            </p>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-left">
            {MIU_ADVANCED_DIPLOMA_BENEFITS.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm text-[#101B35]">
                <CheckCircle size={18} weight="fill" className="text-[#0F6E4E] shrink-0 mt-0.5" />
                <span className="leading-snug">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Academic Credentials on Completion (Two-Column) */}
        <div className="editorial-card p-6 sm:p-8 space-y-6">
          <div className="space-y-1.5">
            <EyebrowTag>Credentials on Completion</EyebrowTag>
            <h2 className="heading-3 text-[#101B35]">
              Advanced Diploma Certificate &amp; Course Marksheet
            </h2>
            <p className="text-xs sm:text-sm text-[#596579] max-w-2xl">
              Graduates receive the official Manipur International University Advanced Diploma Certificate and Course Marksheet upon completing all assessments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-[#F5F7FB] border border-[#E5E9F0] space-y-3">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-white border border-[#E5E9F0]">
                <Image src="/img/miu/degree-sample.webp" alt="MIU Advanced Diploma Certificate sample" fill className="object-contain p-2" />
              </div>
              <p className="text-xs font-semibold text-[#101B35]">Advanced Diploma Certificate</p>
            </div>
            <div className="p-4 rounded-xl bg-[#F5F7FB] border border-[#E5E9F0] space-y-3">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-white border border-[#E5E9F0]">
                <Image src="/img/miu/sample-miu-certificate.webp" alt="MIU Course Marksheet sample" fill className="object-contain p-2" />
              </div>
              <p className="text-xs font-semibold text-[#101B35]">Course Marksheet</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4 border-t border-[#E6EAF1]">
          <div className="lg:col-span-5 space-y-5">
            <EyebrowTag>Questions Answered</EyebrowTag>
            <h2 className="heading-3 text-[#101B35]">Frequently asked questions</h2>
            <Accordion defaultValue={[0]} className="space-y-2.5">
              {d.faq.map((f, idx) => (
                <AccordionItem key={f.q} value={idx} className="rounded-xl bg-white border border-[#E6EAF1] px-4">
                  <AccordionTrigger className="py-3.5 text-sm font-semibold text-[#101B35] text-left hover:no-underline min-h-[48px]">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-2 text-xs sm:text-sm text-[#596579] leading-relaxed border-t border-[#E6EAF1]">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              variant="paper"
              programFilter="diploma"
              defaultProgramSlug={d.slug}
              source="course-enquiry"
              heading={`Enquire about ${d.name}`}
              subheading={`Programme fee: ${d.fee}. Confirm eligibility, upcoming intake dates, and EMI options via WhatsApp.`}
            />
          </div>
        </div>

        <div className="space-y-5 pt-6 border-t border-[#E6EAF1]">
          <div className="flex items-center justify-between">
            <h2 className="heading-3 text-[#101B35]">Related Advanced Diplomas</h2>
            <Link href="/advanced-diploma" className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1">
              <span>View all 13</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link key={r.slug} href={`/advanced-diploma/${r.slug}`} className="editorial-card p-5 flex flex-col justify-between gap-4">
                <div>
                  <span className="text-[11px] font-semibold text-[#2855C5] block mb-1.5">{r.duration} · {r.track}</span>
                  <h3 className="title-4 text-[#101B35]">{r.name}</h3>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#E6EAF1] text-xs tabular-nums">
                  <span className="font-bold text-[#101B35]">{r.fee}</span>
                  <span className="font-semibold text-[#2855C5] inline-flex items-center gap-1">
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
