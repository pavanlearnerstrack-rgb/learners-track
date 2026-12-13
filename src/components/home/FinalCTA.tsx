import React from "react";
import Link from "next/link";
import { Phone, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function FinalCTA() {
  return (
    <section
      aria-label="Speak with an academic advisor"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F6F8FC]"
    >
      <Reveal className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <EyebrowTag>Admissions &amp; Counselling</EyebrowTag>
            <h2 className="heading-1 text-[#101B35]">
              Start your program enquiry today
            </h2>
            <p className="body-3 text-[#596579]">
              Request the complete syllabus, fee schedule, or demo session link directly on WhatsApp or email with our Banjara Hills counselling desk.
            </p>
          </div>

          <div className="editorial-card p-5 space-y-3 text-xs text-[#596579]">
            <div className="flex items-start gap-2.5">
              <MapPin size={16} weight="bold" className="text-[#2855C5] shrink-0 mt-0.5" />
              <span>
                Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, Banjara Hills, Hyderabad 500082
              </span>
            </div>
            <div className="flex items-center gap-4 pt-2 border-t border-[#E6EAF1]">
              <a
                href="tel:+919646362327"
                className="font-semibold text-[#101B35] hover:text-[#2855C5] inline-flex items-center gap-1.5 tabular-nums"
              >
                <Phone size={14} weight="bold" className="text-[#2855C5]" />
                <span>+91 9646362327</span>
              </a>
              <Link
                href="mailto:support@learnerstrack.com"
                className="font-semibold text-[#101B35] hover:text-[#2855C5] inline-flex items-center gap-1.5"
              >
                <EnvelopeSimple size={14} weight="bold" className="text-[#2855C5]" />
                <span>support@learnerstrack.com</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ProgramEnquiryForm
            variant="paper"
            source="counselling"
            heading="Get the syllabus and fee plan"
            subheading="Select any of our 47 programs and continue on WhatsApp or email."
          />
        </div>
      </Reveal>
    </section>
  );
}
