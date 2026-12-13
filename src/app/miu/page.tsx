import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { GraduationCap, ArrowRight, ShieldCheck, CheckCircle } from "@phosphor-icons/react/dist/ssr";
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

export const metadata: Metadata = {
  title: "Manipur International University Partnership Hub | Learners Track",
  description:
    "Official academic collaboration with Manipur International University (UGC recognised, Manipur Act No. 8 of 2018). Learn how NSQF L4–L7, 60/40 training, and multiple exits work, and choose your academic pathway.",
};

const partnershipFaqs = [
  {
    q: "Is Manipur International University recognised by the UGC?",
    a: "Yes. Manipur International University is established under Manipur Act No. 8 of 2018 and recognised by the University Grants Commission (UGC) under Section 2(f) of the UGC Act, 1956.",
  },
  {
    q: "How do the two academic pathways with MIU differ?",
    a: "Learners Track delivers two distinct MIU credential tracks: 13 career focused Advanced Diplomas (6 to 12 months, ₹47,000 to ₹80,000) for rapid domain mastery, and 12 full undergraduate B.Voc Degrees (3 years, 6 semesters, NSQF Levels 4 to 7) with 60% skills and 40% general education.",
  },
  {
    q: "How does multiple entry and exit work under NSQF?",
    a: "B.Voc students earn structured milestones each year: a Diploma after Year 1 (NSQF Level 4/5), an Advanced Diploma after Year 2 (NSQF Level 6), and the complete Bachelor of Vocation Degree after Year 3 (NSQF Level 7).",
  },
  {
    q: "How can employers or universities verify MIU credentials?",
    a: "Graduates receive official university transcripts and statements of marks. Employers can check verification status on our Verify page or contact support@learnerstrack.com.",
  },
];

export default function MiuPartnershipHubPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white text-[#101B35] flex flex-col justify-between">
      <Navbar />

      {/* Deep Navy Prestigious University Header */}
      <section className="bg-[#101B35] text-white py-14 sm:py-20 px-4 sm:px-6 border-b border-[#1D2B50]">
        <div className="max-w-[1200px] mx-auto space-y-6">
          <nav className="flex items-center gap-2 text-xs text-[#B8C5DF]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white font-semibold">MIU Partnership</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <EyebrowTag dark>
                <ShieldCheck size={14} weight="fill" />
                <span>UGC Recognised University Partnership</span>
              </EyebrowTag>

              <h1 className="heading-1 text-white">
                Manipur International University Partnership
              </h1>

              <p className="body-2 text-[#D8E1F0] max-w-xl">
                Learners Track partners with Manipur International University (established under Manipur Act No. 8 of 2018 &amp; UGC Act 1956) to deliver nationally aligned vocational education combining practical workplace skills with accredited university credentials.
              </p>

              <div className="p-4 rounded-xl bg-white text-[#101B35] flex items-center gap-4 max-w-md">
                <Image
                  src="/brand/miu-seal.png"
                  alt="Manipur International University official seal"
                  width={44}
                  height={44}
                  className="w-11 h-11 object-contain shrink-0"
                />
                <div className="text-xs">
                  <strong className="block font-semibold">
                    In academic partnership with MIU
                  </strong>
                  <span className="text-[#596579] block mt-0.5">
                    100+ Expert Faculty · 50+ Academic Programs · 10+ Research Centres
                  </span>
                </div>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row gap-3">
                <Link
                  href="#choose-path"
                  className="btn-primary min-h-[48px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Choose your MIU path</span>
                  <ArrowRight size={16} weight="bold" />
                </Link>
                <Link
                  href="/book-demo"
                  className="btn-outline-light min-h-[48px] px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
                >
                  <span>Book free academic counselling</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#162344]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/img/miu/campus.webp"
                    alt="Manipur International University campus academic block"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
                <div className="px-4 py-3 flex items-center justify-between text-xs text-[#D8E1F0] border-t border-white/10">
                  <span>MIU Academic Campus</span>
                  <span className="font-semibold text-[#9EB7F5]">UGC Section 2(f)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Choose Your Path: Two Distinct Doors */}
      <section id="choose-path" className="py-16 sm:py-24 px-4 sm:px-6 max-w-[1200px] mx-auto w-full space-y-10">
        <div className="max-w-2xl space-y-3">
          <EyebrowTag>Choose your path</EyebrowTag>
          <h2 className="heading-2 text-[#101B35]">
            Two distinct university credential tracks
          </h2>
          <p className="body-3 text-[#596579]">
            We separate short university diplomas from full three year undergraduate degrees so learners pick the exact time commitment and credential depth they need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="editorial-card p-7 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3 py-1 rounded-md bg-[#EEF2FA] border border-[#DCE4F5] text-[#2855C5] text-xs font-semibold">
                  13 Specialised Diplomas
                </span>
                <span className="text-xs font-semibold text-[#596579] tabular-nums">
                  6 to 12 months
                </span>
              </div>

              <h3 className="heading-3 text-[#101B35]">Advanced diplomas with MIU</h3>

              <p className="body-4 text-[#596579]">
                Career intensive university diplomas and master certifications built for graduates and professionals looking for focused job readiness across analytics, full stack MERN engineering, AI, cloud DevOps, robotics, and HRMS.
              </p>

              <div className="p-4 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] space-y-2 tabular-nums">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#596579]">Fee Structure</span>
                  <strong className="text-[#101B35]">Single programme fee</strong>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#596579]">Tuition Range</span>
                  <strong className="text-[#2855C5]">₹47,000 to ₹80,000</strong>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-[#101B35]">
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#2855C5] shrink-0" />
                  <span>13 specialised technical &amp; management diplomas</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#2855C5] shrink-0" />
                  <span>Live classes + 1 year LMS access &amp; capstones</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[#E6EAF1]">
              <Link
                href="/advanced-diploma"
                className="btn-primary min-h-[46px] w-full text-sm inline-flex items-center justify-center gap-2"
              >
                <span>Open 13 Advanced Diplomas</span>
                <ArrowRight size={15} weight="bold" />
              </Link>
            </div>
          </div>

          <div className="editorial-card p-7 border-[#101B35]/25 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <span className="px-3 py-1 rounded-md bg-[#101B35] text-white text-xs font-semibold">
                  12 B.Voc Specialisations
                </span>
                <span className="text-xs font-semibold text-[#596579] tabular-nums">
                  3 years · 6 semesters
                </span>
              </div>

              <h3 className="heading-3 text-[#101B35]">B.Voc degrees with MIU</h3>

              <p className="body-4 text-[#596579]">
                Full UGC recognised Bachelor of Vocation undergraduate degrees designed after 10+2, combining 60% hands on practical training with 40% general education across allied health, IT, data analytics, and robotics.
              </p>

              <div className="p-4 rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] space-y-2 tabular-nums">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#596579]">Skills Framework</span>
                  <strong className="text-[#2855C5]">NSQF Levels L4 to L7</strong>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#596579]">Total Degree Fee</span>
                  <strong className="text-[#101B35]">₹1,80,000 (3 years)</strong>
                </div>
              </div>

              <ul className="space-y-2 text-xs text-[#101B35]">
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#0F6E4E] shrink-0" />
                  <span>Multiple exits: Diploma (Yr 1), Adv. Diploma (Yr 2), B.Voc (Yr 3)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={15} weight="fill" className="text-[#0F6E4E] shrink-0" />
                  <span>60% practical labs &amp; industry training / 40% general education</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[#E6EAF1]">
              <Link
                href="/bvoc"
                className="btn-navy min-h-[46px] w-full text-sm inline-flex items-center justify-center gap-2"
              >
                <GraduationCap size={16} weight="bold" />
                <span>Open 12 B.Voc Degrees</span>
                <ArrowRight size={15} weight="bold" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NSQF Framework & Multiple Entry/Exit */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F6F8FC] border-y border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <EyebrowTag>NSQF Architecture</EyebrowTag>
              <h2 className="heading-2 text-[#101B35]">
                How NSQF levels &amp; the exit ladder work
              </h2>
              <p className="body-3 text-[#596579]">
                Under the National Skills Qualifications Framework (Levels 4 through 7), academic progress on our B.Voc degrees awards standalone recognised milestones every year so students never lose time if career commitments shift.
              </p>
            </div>

            <div className="lg:col-span-6 editorial-card p-6 space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-[#2855C5]">60% Practical Skills &amp; Labs</span>
                <span className="text-[#101B35]">40% General Education</span>
              </div>
              <div className="h-3.5 w-full rounded-full bg-[#E6EAF1] overflow-hidden flex">
                <div className="h-full bg-[#2855C5] w-[60%]" />
                <div className="h-full bg-[#101B35] w-[40%]" />
              </div>
              <p className="text-xs text-[#596579]">
                Every B.Voc specialisation maintains this 60/40 workplace skill to academic theory balance across six semesters.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="editorial-card p-6 space-y-2">
              <span className="text-xs font-semibold text-[#2855C5]">
                EXIT LEVEL 01 · YEAR 1 (SEMESTERS 1–2)
              </span>
              <h3 className="title-2 text-[#101B35]">Diploma Credential</h3>
              <p className="text-xs text-[#596579] font-semibold">NSQF Level 4 &amp; Level 5</p>
              <p className="body-4 text-[#596579] pt-1">
                Foundational domain skills and core industry tools validated upon completing the first academic year.
              </p>
            </div>

            <div className="editorial-card p-6 space-y-2">
              <span className="text-xs font-semibold text-[#2855C5]">
                EXIT LEVEL 02 · YEAR 2 (SEMESTERS 3–4)
              </span>
              <h3 className="title-2 text-[#101B35]">Advanced Diploma Exit</h3>
              <p className="text-xs text-[#596579] font-semibold">NSQF Level 6</p>
              <p className="body-4 text-[#596579] pt-1">
                Intermediate system skills and practical project execution. Looking for standalone diplomas?{" "}
                <Link href="/advanced-diploma" className="text-[#2855C5] underline">
                  Browse 13 Advanced Diplomas
                </Link>
                .
              </p>
            </div>

            <div className="editorial-card p-6 border-[#2855C5]/35 space-y-2">
              <span className="text-xs font-semibold text-[#2855C5]">
                FINAL DEGREE · YEAR 3 (SEMESTERS 5–6)
              </span>
              <h3 className="title-2 text-[#101B35]">Full B.Voc Degree</h3>
              <p className="text-xs text-[#0F6E4E] font-semibold">NSQF Level 7 · UGC Recognised</p>
              <p className="body-4 text-[#596579] pt-1">
                Full undergraduate Bachelor of Vocation degree conferred by Manipur International University.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership FAQ + Enquiry */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 max-w-[1200px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <EyebrowTag>University Governance</EyebrowTag>
            <h2 className="heading-3 text-[#101B35] mt-3">Frequently asked questions</h2>
          </div>

          <Accordion defaultValue={[0]} className="space-y-3">
            {partnershipFaqs.map((f, idx) => (
              <AccordionItem
                key={f.q}
                value={idx}
                className="rounded-xl bg-[#F6F8FC] border border-[#E6EAF1] px-5"
              >
                <AccordionTrigger className="py-4 text-sm font-semibold text-[#101B35] hover:text-[#2855C5] hover:no-underline text-left">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-4 pt-1 text-xs sm:text-sm text-[#596579] border-t border-[#E6EAF1] leading-relaxed">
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
            heading="Speak with the MIU Admissions Desk"
            subheading="Compare Advanced Diplomas and B.Voc degrees or request eligibility guidance on WhatsApp."
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
