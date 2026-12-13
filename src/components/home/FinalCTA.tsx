import React from "react";
import Link from "next/link";
import { PhoneCall, WhatsappLogo, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";

export default function FinalCTA() {
  return (
    <section
      aria-label="Request full syllabus and fee plan"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-brand-navy text-white border-t border-surface-dark-border"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="text-xs uppercase font-bold text-brand-accent tracking-wider block">
            Begin your journey
          </span>
          <h2 className="heading-1 text-white font-bold leading-tight">
            Ready to transform your <span className="text-brand-accent">future?</span>
          </h2>
          <p className="body-2 text-[#E6EAF5] leading-relaxed max-w-xl prose-justify">
            Take the first step towards a rewarding career. Join our community of learners, get hands on mentorship from industry experts, and attend a 45 minute free demo class at 11:00, 15:00, 18:00, or 20:00 IST.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="tel:+919646362327"
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold inline-flex items-center gap-2"
            >
              <PhoneCall size={16} weight="bold" className="text-brand-accent" />
              <span>Prefer to talk? +91 9646362327</span>
            </a>
            <a
              href="https://wa.me/919646362327"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0F7B57] hover:bg-[#0d694a] text-white text-xs font-bold inline-flex items-center gap-2"
            >
              <WhatsappLogo size={16} weight="fill" />
              <span>WhatsApp admissions</span>
            </a>
            <Link
              href="/courses"
              className="text-xs font-bold text-brand-accent hover:underline inline-flex items-center gap-1 min-h-[44px]"
            >
              <span>Browse all 47 programs</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ProgramEnquiryForm
            source="syllabus-plan"
            heading="Get the full syllabus and fee plan"
            subheading="Select any of our 47 short courses, MIU Advanced Diplomas, or B.Voc degrees to request the syllabus and counselling call directly via WhatsApp."
          />
        </div>
      </div>
    </section>
  );
}
