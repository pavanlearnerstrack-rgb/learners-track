import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { GraduationCap, ArrowRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { miuSpecialisations } from "@/data/miu";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MiuSpecialisationCatalog from "@/components/miu/MiuSpecialisationCatalog";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import MobileStickyBar from "@/components/MobileStickyBar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "B.Voc Degrees & Advanced Diplomas with Manipur International University | Learners Track",
  description:
    "Explore 12 UGC recognised B.Voc degrees (3 years, 6 semesters, 60% skills / 40% education, NSQF Level 4 to 7) and 13 Advanced Diplomas with Manipur International University.",
};

const miuFaqs = [
  {
    q: "Are the B.Voc degrees UGC recognised and valid for higher studies?",
    a: "Yes. Manipur International University is established by the State Legislature of Manipur under Act No. 8 of 2018 and recognised by the University Grants Commission (UGC) under Section 2(f) of the UGC Act, 1956. B.Voc is a recognised undergraduate degree eligible for government recruitment and postgraduate admission.",
  },
  {
    q: "How does the multiple entry and exit ladder work?",
    a: "Under the National Skills Qualifications Framework (NSQF), learners can exit after Year 1 with a Diploma (NSQF Level 4/5), after Year 2 with an Advanced Diploma (NSQF Level 6), or complete Year 3 for the B.Voc Degree (NSQF Level 7).",
  },
  {
    q: "What is the B.Voc programme fee and is EMI available?",
    a: "The programme fee is ₹1,80,000 for the 3 year degree (6 semesters). Payment schedules and EMI assistance are confirmed during counselling.",
  },
  {
    q: "What is the difference between a B.Voc degree and an Advanced Diploma?",
    a: "A B.Voc is a 3 year (6 semester) full undergraduate degree, whereas our 13 MIU Advanced Diplomas run for 6 to 12 months with fees from ₹47,000 to ₹80,000.",
  },
  {
    q: "How do employers verify credentials?",
    a: "Graduates receive official statements of marks and university certificates. Credential verification tools are being set up on our Verify page, with support available via support@learnerstrack.com.",
  },
];

export default function MiuDegreePage() {
  return (
    <main id="main-content" className="min-h-screen bg-white text-brand-navy flex flex-col justify-between pb-20 md:pb-0">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#CAD2E8] mb-5" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">MIU Partnership</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-dark-card border border-surface-dark-border">
                <GraduationCap size={16} weight="bold" className="text-brand-accent" />
                <span className="text-[11px] sm:text-xs uppercase font-bold text-brand-accent tracking-wider">
                  UGC Recognised University Partnership
                </span>
              </div>

              <h1 className="heading-1 hero-text-gradient">
                B.Voc degrees with Manipur International University
              </h1>

              <p className="body-2 text-[#E6EAF5] max-w-xl">
                Three year undergraduate vocational degrees (6 semesters) combining 60% skills training with 40% general education, aligned with NSQF levels L4 through L7 and multiple exit credentials.
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href="/book-demo"
                  className="btn-sun min-h-[44px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Book free counselling</span>
                  <ArrowRight size={15} weight="bold" />
                </Link>

                <a
                  href="#specialisations"
                  className="min-h-[44px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Browse 12 specialisations</span>
                  <ArrowRight size={14} weight="bold" className="text-brand-accent" />
                </a>

                <Link
                  href="/advanced-diploma"
                  className="text-xs font-bold text-brand-accent underline underline-offset-4 py-2 px-2 inline-flex items-center justify-center gap-1"
                >
                  <span>See 13 Advanced Diplomas</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-surface-dark-border aspect-[4/3] w-full shadow-2xl bg-surface-dark-card">
                <Image
                  src="/img/miu/campus.webp"
                  alt="Manipur International University campus"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-brand-navy/95 border border-white/15 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                    <Image
                      src="/brand/miu-seal.png"
                      alt="Manipur International University seal"
                      width={36}
                      height={36}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase text-brand-accent block">
                      In partnership with
                    </span>
                    <strong className="text-xs font-bold text-white block">
                      Manipur International University
                    </strong>
                    <span className="text-[10px] text-[#CAD2E8]">
                      Manipur Act No. 8 of 2018 · UGC Act 1956
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Facts Band (4 Static Items) */}
      <section className="py-8 bg-surface-subtle border-b border-line px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          <div className="p-4 rounded-xl bg-white border border-line">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-brand-navy block tabular-nums">3 Years</span>
            <span className="caption-2 text-slate font-semibold">Total Duration</span>
          </div>
          <div className="p-4 rounded-xl bg-white border border-line">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-brand-primary block tabular-nums">6 Semesters</span>
            <span className="caption-2 text-slate font-semibold">Flexible Learning</span>
          </div>
          <div className="p-4 rounded-xl bg-white border border-line">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-brand-navy block tabular-nums">NSQF L4 to L7</span>
            <span className="caption-2 text-slate font-semibold">National Framework</span>
          </div>
          <div className="p-4 rounded-xl bg-white border border-line">
            <span className="text-2xl sm:text-3xl font-mono font-bold text-ok block tabular-nums">60% / 40%</span>
            <span className="caption-2 text-slate font-semibold">Skills vs Education</span>
          </div>
        </div>
      </section>

      {/* 60/40 Split Bar & Exit Ladder */}
      <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-12">
        <div className="p-6 sm:p-8 rounded-2xl bg-surface-subtle border border-line space-y-5">
          <div>
            <span className="text-xs uppercase font-bold text-brand-primary tracking-wider block">
              Skills vs General Education
            </span>
            <h2 className="heading-3 text-brand-navy mt-1">
              60% practical skills and 40% general education
            </h2>
          </div>

          <div className="space-y-3">
            <div className="h-6 w-full rounded-full overflow-hidden flex border border-line">
              <div className="h-full bg-brand-accent w-[60%] flex items-center justify-center text-[11px] font-bold text-brand-navy">
                60% Skills
              </div>
              <div className="h-full bg-brand-navy w-[40%] flex items-center justify-center text-[11px] font-bold text-white">
                40% Education
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate">
              <div><strong className="text-brand-navy">Skills training (60%):</strong> Practical labs, software/equipment workshops, projects and internships.</div>
              <div className="sm:text-right"><strong className="text-brand-navy">General education (40%):</strong> Domain theory, analytical foundations and communication.</div>
            </div>
          </div>
        </div>

        {/* Exit Ladder */}
        <div className="space-y-5">
          <div>
            <span className="text-xs uppercase font-bold text-brand-primary tracking-wider block">
              Multiple Entry and Exit
            </span>
            <h2 className="heading-3 text-brand-navy mt-1">Three stage progressive exit ladder</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-line flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase font-bold text-brand-primary block mb-1">Year 1 Exit</span>
                <h3 className="title-2 font-bold text-brand-navy">Diploma</h3>
                <span className="text-xs text-ok font-semibold block mt-0.5">NSQF Level 4 and 5</span>
                <p className="body-4 text-slate mt-3">
                  Foundational technical core, hands on laboratory practice, and workplace competencies.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-line flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs uppercase font-bold text-brand-primary block mb-1">Year 2 Exit</span>
                <h3 className="title-2 font-bold text-brand-navy">Advanced Diploma</h3>
                <span className="text-xs text-ok font-semibold block mt-0.5">NSQF Level 6</span>
                <p className="body-4 text-slate mt-3">
                  Specialised domain knowledge, applied equipment or system operation, and industry internships.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border-2 border-brand-primary shadow-sm flex flex-col justify-between relative">
              <span className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-brand-accent text-brand-navy font-bold text-[10px]">
                Full Graduation Degree
              </span>
              <div>
                <span className="font-mono text-xs uppercase font-bold text-brand-primary block mb-1">Year 3 Completion</span>
                <h3 className="title-2 font-bold text-brand-navy">B.Voc Degree</h3>
                <span className="text-xs text-ok font-semibold block mt-0.5">NSQF Level 7</span>
                <p className="body-4 text-slate mt-3">
                  Full UGC recognised Bachelor of Vocation degree qualifying graduates for higher studies and employment.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 12 Specialisations Catalog */}
        <div className="space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-1">
              UGC Degree Catalogue
            </span>
            <h2 className="heading-2 text-brand-navy">Browse all 12 B.Voc Specialisations</h2>
          </div>
          <MiuSpecialisationCatalog specialisations={miuSpecialisations} />
        </div>

        {/* Single Fee Block + Certificate Samples */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 p-8 rounded-2xl bg-surface-subtle border-2 border-brand-primary space-y-3">
            <span className="text-xs uppercase font-bold text-brand-primary block">
              Programme Fee Rule
            </span>
            <h3 className="title-1 font-bold text-brand-navy tabular-nums">
              Programme fee ₹1,80,000 (Total 3 year tuition)
            </h3>
            <p className="body-4 text-slate">
              Listed at ₹1,80,000 for the 3 year (6 semester) B.Voc degree across MIU specialisations. Admissions counsellors confirm exact semester fee schedules and EMI assistance for your intake.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/book-demo" className="btn-sun px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5">
                <span>Book counselling call</span>
                <ArrowRight size={13} weight="bold" />
              </Link>
              <Link href="/advanced-diploma" className="btn-outline px-5 py-2.5 text-xs font-bold inline-flex items-center gap-1.5">
                <span>Prefer 6 to 12 months? View Advanced Diplomas</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-line bg-white">
              <Image src="/img/miu/degree-sample.webp" alt="MIU degree sample" fill className="object-contain p-2" />
            </div>
            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-line bg-white">
              <Image src="/img/miu/sample-miu-certificate.webp" alt="MIU certificate sample" fill className="object-contain p-2" />
            </div>
          </div>
        </div>

        {/* FAQ + Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4 border-t border-line">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <span className="text-xs uppercase font-bold text-brand-primary block mb-1">FAQ</span>
              <h2 className="heading-3 text-brand-navy">B.Voc Questions Answered</h2>
            </div>

            <Accordion className="space-y-2.5">
              {miuFaqs.map((faq, idx) => (
                <AccordionItem
                  key={faq.q}
                  value={`miu-faq-${idx}`}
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

            <Link
              href="/verify"
              className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center gap-1.5 pt-1"
            >
              <ShieldCheck size={15} weight="bold" />
              <span>Certificate verification status</span>
              <ArrowRight size={12} weight="bold" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <ProgramEnquiryForm
              defaultProgramSlug="data-analytics"
              source="counselling"
              heading="Apply for B.Voc counselling"
              subheading="Check eligibility, exit rules and intake schedules with Manipur International University."
            />
          </div>
        </div>
      </section>

      <MobileStickyBar
        title="B.Voc with MIU (12 specialisations)"
        priceLabel="₹1,80,000 (3 years)"
        ctaLabel="Book counselling"
        ctaHref="/book-demo"
      />
      <Footer />
    </main>
  );
}
