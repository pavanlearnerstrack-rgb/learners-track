import React from "react";
import Link from "next/link";
import { PhoneCall, WhatsappLogo, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export default function FinalCTA() {
  return (
    <section
      aria-label="Request full syllabus and fee plan"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-[#040816] border-b border-white/[0.08] overflow-hidden"
    >
      <div aria-hidden="true" className="absolute inset-0 ambient-glow-section pointer-events-none" />

      <div className="max-w-[1200px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-5 space-y-5">
          <EyebrowTag>Begin Your Application</EyebrowTag>
          <h2 className="heading-1 text-white font-semibold leading-tight">
            Ready to build your{" "}
            <span className="hero-text-gradient">career momentum?</span>
          </h2>
          <p className="body-2 text-[#B6C3E0] leading-relaxed prose-justify">
            Connect directly with our Banjara Hills academic admissions team for full program syllabi, exact fees, MIU degree eligibility, and live demo slots at 11:00, 15:00, 18:00, or 20:00 IST.
          </p>

          <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-start gap-3 pt-2">
            <a
              href="tel:+919646362327"
              className="btn-glass min-h-[44px] px-4 text-xs inline-flex items-center gap-2"
            >
              <PhoneCall size={15} weight="bold" className="text-[#38CFEA]" />
              <span className="font-mono">+91 9646362327 (Hyderabad HQ)</span>
            </a>

            <a
              href="https://wa.me/919646362327"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 rounded-xl bg-[#10B981]/15 hover:bg-[#10B981]/25 border border-[#10B981]/40 text-[#6EE7B7] text-xs font-semibold inline-flex items-center gap-2 transition-colors"
            >
              <WhatsappLogo size={16} weight="fill" />
              <span>Chat directly on WhatsApp</span>
            </a>

            <Link
              href="/courses"
              className="text-xs font-semibold text-[#38CFEA] hover:underline inline-flex items-center gap-1 pt-1"
            >
              <span>Browse all 47 programs</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ProgramEnquiryForm
            variant="glass"
            source="syllabus-plan"
            heading="Get the full syllabus and fee plan"
            subheading="Select any short program, Advanced Diploma, or B.Voc degree and open WhatsApp directly with our academic counsellors."
          />
        </div>
      </div>
    </section>
  );
}
