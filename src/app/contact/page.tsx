import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { PhoneCall, EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Contact Admissions & Support | Learners Track",
  description:
    "Reach Learners Track Banjara Hills Hyderabad HQ (+91 9646362327), New Jersey US office (+1 518-416-4622), or write to support@learnerstrack.com.",
};

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-7xl mx-auto space-y-4 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#9CB0DE] flex items-center gap-2">
            <Link href="/" className="hover:text-white min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">Contact</span>
          </nav>

          <EyebrowTag>
            <PhoneCall size={14} weight="bold" className="mr-1.5" />
            <span>Admissions &amp; Student Support</span>
          </EyebrowTag>

          <h1 className="heading-1 font-semibold max-w-3xl text-balance">
            Get in touch with <span className="hero-text-gradient">our team</span>
          </h1>

          <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
            Questions about our 22 short programs, 13 MIU Advanced Diplomas, 12 UGC recognised B.Voc degrees, or fee schedules? Reach our academic offices directly.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Direct Channels & Offices */}
        <div className="lg:col-span-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="tel:+919646362327"
              className="glass-card p-5 hover:border-[#38CFEA]/50 transition-colors space-y-1.5"
            >
              <span className="text-[11px] uppercase font-semibold text-[#9CB0DE] block">India Phone</span>
              <p className="text-base font-mono font-semibold text-white tabular-nums">
                +91 9646362327
              </p>
            </a>

            <a
              href="tel:+15184164622"
              className="glass-card p-5 hover:border-[#38CFEA]/50 transition-colors space-y-1.5"
            >
              <span className="text-[11px] uppercase font-semibold text-[#9CB0DE] block">USA Phone</span>
              <p className="text-base font-mono font-semibold text-white tabular-nums">
                +1 518-416-4622
              </p>
            </a>
          </div>

          <a
            href="mailto:support@learnerstrack.com"
            className="glass-card p-5 hover:border-[#38CFEA]/50 transition-colors flex items-center gap-4"
          >
            <div className="w-11 h-11 rounded-xl bg-[#2F6BFF]/20 border border-[#2F6BFF]/35 text-[#38CFEA] flex items-center justify-center shrink-0">
              <EnvelopeSimple size={22} weight="bold" />
            </div>
            <div>
              <span className="text-[11px] uppercase font-semibold text-[#9CB0DE] block">Email Support</span>
              <p className="text-sm font-semibold text-white">support@learnerstrack.com</p>
            </div>
          </a>

          <div className="space-y-4">
            <div className="glass-card p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#38CFEA]">
                <MapPin size={15} weight="bold" />
                <span>India Headquarters (LT Supercom India Pvt Ltd)</span>
              </div>
              <p className="text-sm font-semibold text-white">Banjara Hills, Hyderabad</p>
              <p className="text-xs text-[#C7D4F2] leading-relaxed prose-justify">
                Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Road Number 3, VST Colony, Banjara Hills, Hyderabad, Telangana 500082.
              </p>
            </div>

            <div className="glass-card p-6 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#38CFEA]">
                <MapPin size={15} weight="bold" />
                <span>United States Office</span>
              </div>
              <p className="text-sm font-semibold text-white">Weehawken, New Jersey</p>
              <p className="text-xs text-[#C7D4F2] leading-relaxed">
                231 Hackensack Plank Road, Weehawken, New Jersey 07086, USA · +1 518-416-4622
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-6">
          <ProgramEnquiryForm
            source="contact"
            heading="Send an academic enquiry"
            subheading="Choose any program from our 47 program catalog and open WhatsApp or email directly with our counsellors."
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
