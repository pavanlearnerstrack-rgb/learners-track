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
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function generateStaticParams() {
  return miuSpecialisations.map((spec) => ({ slug: spec.slug }));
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
    offers: { "@type": "Offer", price: 180000, priceCurrency: "INR" },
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
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between pb-20 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(courseJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(faqJsonLd) }} />

      <Navbar />

      {/* Deep Navy Header */}
      <section className="bg-[#101B35] text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1D2B50]">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-[#B8C5DF]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/bvoc" className="hover:text-white">B.Voc degrees</Link>
            <span>/</span>
            <span className="text-white font-semibold truncate max-w-[220px] sm:max-w-none">{spec.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <EyebrowTag dark>
                  {spec.degree} Degree · {spec.category}
                </EyebrowTag>
                <span className="px-3 py-1 rounded-md bg-white/10 border border-white/20 text-[#9EB7F5] text-xs font-semibold">
                  UGC Recognised · NSQF L4 to L7
                </span>
              </div>

              <h1 className="heading-1 text-white">{spec.name}</h1>
              <p className="body-2 text-[#D8E1F0] max-w-2xl">{spec.summary}</p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1 max-w-xl tabular-nums">
                <div className="p-3.5 rounded-xl bg-[#162344] border border-white/15">
                  <span className="text-[10px] uppercase font-semibold text-[#B8C5DF] block">Duration</span>
                  <span className="text-xs sm:text-sm font-semibold text-white mt-0.5 block">{spec.duration}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#162344] border border-white/15">
                  <span className="text-[10px] uppercase font-semibold text-[#9EB7F5] block">Programme Fee</span>
                  <span className="text-xs sm:text-sm font-bold text-white mt-0.5 block">{spec.fee}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-[#162344] border border-white/15 col-span-2 sm:col-span-1">
                  <span className="text-[10px] uppercase font-semibold text-[#B8C5DF] block">Split</span>
                  <span className="text-xs sm:text-sm font-semibold text-white mt-0.5 block">60% Skills / 40% Edu</span>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <Link href="/book-demo" className="btn-primary min-h-[48px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2">
                  <span>Apply for counselling</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>
                <Link href="/bvoc" className="btn-outline-light min-h-[48px] px-5 py-3 text-xs sm:text-sm inline-flex items-center justify-center">
                  Browse all 12 B.Voc specialisations
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-4">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-white/15 bg-[#162344] shadow-lg">
                <Image
                  src={`/img/bvoc/${spec.slug}.webp`}
                  alt={`B.Voc in ${spec.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover"
                />
              </div>

              <div className="rounded-2xl bg-white text-[#101B35] p-5 flex items-center gap-3.5 shadow-lg">
                <Image
                  src="/brand/miu-seal.png"
                  alt="Manipur International University seal"
                  width={56}
                  height={56}
                  className="w-12 h-12 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#2855C5] block">
                    Awarding University
                  </span>
                  <h2 className="title-4 text-[#101B35] leading-snug">Manipur International University</h2>
                  <p className="text-[11px] text-[#596579] mt-0.5">Manipur Act No. 8 of 2018 &amp; UGC Act 1956</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4 sm:px-6 max-w-[1200px] mx-auto w-full space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div>
              <EyebrowTag>Program Overview</EyebrowTag>
              <h2 className="heading-3 text-[#101B35] mt-3">What you will learn in {spec.name}</h2>
            </div>
            <p className="body-3 text-[#596579]">{spec.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="editorial-card p-5">
                <strong className="text-xs font-semibold text-[#2855C5] block mb-1.5 uppercase">Eligibility</strong>
                <p className="text-xs text-[#101B35] leading-relaxed">{spec.eligibility}</p>
              </div>
              <div className="editorial-card p-5">
                <strong className="text-xs font-semibold text-[#0F6E4E] block mb-1.5 uppercase">Practical Internship</strong>
                <p className="text-xs text-[#101B35] leading-relaxed">{spec.internship}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 editorial-card p-6 space-y-4">
            <span className="text-xs uppercase font-semibold text-[#2855C5] block">Tools &amp; Lab Equipment</span>
            <ul className="space-y-2.5">
              {spec.toolsAndEquipments.map((tool) => (
                <li key={tool} className="flex items-center gap-2.5 text-xs text-[#101B35] font-medium">
                  <CheckCircle size={16} weight="fill" className="text-[#0F6E4E] shrink-0" />
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <MiuSemesterViewer semesters={spec.semesters} />

        {/* Accredited NSQF Exits */}
        <div className="space-y-5">
          <div>
            <EyebrowTag>NSQF Multiple Exits</EyebrowTag>
            <h2 className="heading-3 text-[#101B35] mt-3">Accredited graduation levels</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="editorial-card p-6 space-y-2">
              <span className="text-xs uppercase font-semibold text-[#2855C5]">Year 1 Completion</span>
              <h3 className="title-3 text-[#101B35]">Diploma (NSQF Level 4/5)</h3>
              <p className="text-xs text-[#596579] leading-relaxed">Foundational practical lab proficiency and entry roles.</p>
            </div>
            <div className="editorial-card p-6 space-y-2">
              <span className="text-xs uppercase font-semibold text-[#2855C5]">Year 2 Completion</span>
              <h3 className="title-3 text-[#101B35]">Advanced Diploma (NSQF 6)</h3>
              <p className="text-xs text-[#596579] leading-relaxed">Specialised workflows, industrial projects, and supervised labs.</p>
            </div>
            <div className="editorial-card p-6 border-[#2855C5]/40 space-y-2">
              <span className="text-xs uppercase font-semibold text-[#0F6E4E]">Year 3 Completion</span>
              <h3 className="title-3 text-[#101B35]">B.Voc Degree (NSQF 7)</h3>
              <p className="text-xs text-[#596579] leading-relaxed">Complete UGC recognised undergraduate degree.</p>
            </div>
          </div>
        </div>

        <div className="editorial-card p-6 sm:p-8 space-y-5">
          <h2 className="heading-3 text-[#101B35]">Target Career Roles</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {spec.careerRoles.map((role) => (
              <div key={role} className="p-4 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] flex items-center gap-3">
                <Briefcase size={16} weight="fill" className="text-[#2855C5] shrink-0" />
                <span className="text-xs font-semibold text-[#101B35]">{role}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4 border-t border-[#E6EAF1]">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="heading-3 text-[#101B35]">Program FAQ</h2>
            <Accordion defaultValue={[0]} className="space-y-2.5">
              {degreeFaqs.map((faq, idx) => (
                <AccordionItem key={faq.q} value={idx} className="rounded-xl bg-white border border-[#E6EAF1] px-4">
                  <AccordionTrigger className="py-3.5 text-sm font-semibold text-[#101B35] text-left hover:no-underline min-h-[48px]">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 pt-2 text-xs sm:text-sm text-[#596579] leading-relaxed border-t border-[#E6EAF1]">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              variant="paper"
              defaultProgramSlug={spec.slug}
              source="counselling"
              heading={`Enquire about B.Voc in ${spec.name}`}
              subheading="Check eligibility, batch schedules, and EMI guidance via WhatsApp."
            />
          </div>
        </div>

        {related.length > 0 && (
          <div className="space-y-4 pt-4 border-t border-[#E6EAF1]">
            <h3 className="title-2 text-[#101B35]">Related {spec.category} Degrees</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <Link key={rel.slug} href={`/miu/${rel.slug}`} className="editorial-card p-6 flex flex-col justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-semibold text-[#2855C5] block mb-1.5">{rel.category}</span>
                    <h4 className="title-3 text-[#101B35]">{rel.name}</h4>
                    <p className="text-xs text-[#596579] mt-1.5 line-clamp-2">{rel.summary}</p>
                  </div>
                  <div className="pt-3 border-t border-[#E6EAF1] flex items-center justify-between text-xs tabular-nums">
                    <span className="font-bold text-[#101B35]">{rel.fee} (3 years)</span>
                    <span className="font-semibold text-[#2855C5] inline-flex items-center gap-1">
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

      <MobileStickyBar title={`B.Voc: ${spec.name}`} priceLabel={spec.fee} ctaLabel="Book counselling" ctaHref="/book-demo" />
      <Footer />
    </main>
  );
}
