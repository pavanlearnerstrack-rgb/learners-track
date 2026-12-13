import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ShieldCheck, EnvelopeSimple, WhatsappLogo, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Credential Verification | Learners Track",
  description:
    "Certificate verification status and employer verification requests for Learners Track short courses and Manipur International University credentials.",
};

const samples = [
  {
    title: "Industry Skill Certificate",
    issuer: "Learners Track Academic Board",
    image: "/img/certificates/certificate-of-appreciation-1.webp",
  },
  {
    title: "UGC Recognised B.Voc Degree",
    issuer: "Manipur International University",
    image: "/img/miu/sample-miu-certificate.webp",
  },
  {
    title: "Academic Partner Appreciation",
    issuer: "Partner Engineering Colleges",
    image: "/img/certificates/certificate-of-appreciation-2.webp",
  },
];

export default function VerifyPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-4xl mx-auto space-y-4 text-center relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#9CB0DE] flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-white min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">Credential verification</span>
          </nav>

          <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-[#38CFEA] mx-auto">
            <ShieldCheck size={28} weight="bold" />
          </div>

          <h1 className="heading-1 font-semibold">
            Credential <span className="hero-text-gradient">verification</span>
          </h1>

          <p className="body-2 text-[#C7D4F2] max-w-xl mx-auto prose-justify">
            Self service online certificate lookup is currently being set up. Employers and institutions can request immediate manual verification directly through our academic registrar team.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full space-y-12">
        <div className="glass-panel p-6 sm:p-10 max-w-3xl mx-auto space-y-5">
          <EyebrowTag>Verification is being set up</EyebrowTag>
          <h2 className="heading-3 text-white font-semibold">
            Request employer or academic verification
          </h2>
          <p className="body-3 text-[#C7D4F2] prose-justify">
            Share the student full name, program title, and certificate roll number shown on the physical or digital credential. Our registrar team verifies completion records directly with the issuing academic board and responds within one business day.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href="mailto:support@learnerstrack.com?subject=Certificate%20Verification%20Request"
              className="btn-glass min-h-[48px] px-5 py-3 text-xs font-semibold inline-flex items-center justify-center gap-2 rounded-xl"
            >
              <EnvelopeSimple size={16} weight="bold" className="text-[#38CFEA]" />
              <span>Email support@learnerstrack.com</span>
            </a>

            <a
              href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20would%20like%20to%20verify%20a%20certificate%20number."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-electric min-h-[48px] px-5 py-3 text-xs font-semibold inline-flex items-center justify-center gap-2 rounded-xl"
            >
              <WhatsappLogo size={16} weight="fill" />
              <span>Verify via WhatsApp (+91 9646362327)</span>
            </a>
          </div>
        </div>

        {/* Authentic Certificate Sample Gallery */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38CFEA] block mb-1">
                Credential formats
              </span>
              <h2 className="heading-3 text-white font-semibold">Sample certificates &amp; university transcripts</h2>
            </div>
            <Link href="/miu" className="text-xs font-semibold text-[#38CFEA] hover:text-white inline-flex items-center gap-1 min-h-[44px]">
              <span>Inspect MIU B.Voc partnership</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {samples.map((s) => (
              <div key={s.title} className="glass-card p-5 space-y-3">
                <div className="relative aspect-[4/3] w-full rounded-xl bg-white border border-white/15 overflow-hidden">
                  <Image
                    src={s.image}
                    alt={`${s.title} sample`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-2"
                  />
                </div>
                <div>
                  <span className="text-[11px] uppercase font-semibold text-[#38CFEA] block">
                    {s.issuer}
                  </span>
                  <h3 className="title-4 font-semibold text-white mt-0.5">{s.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
