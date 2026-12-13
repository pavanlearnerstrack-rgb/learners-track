import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ShieldCheck, EnvelopeSimple, WhatsappLogo, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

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
    <main id="main-content" className="min-h-screen bg-surface-subtle text-brand-navy flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-4xl mx-auto space-y-4 text-center">
          <nav aria-label="Breadcrumb" className="text-xs text-[#CAD2E8] flex items-center justify-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">Credential verification</span>
          </nav>

          <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center text-brand-accent mx-auto">
            <ShieldCheck size={28} weight="bold" />
          </div>

          <h1 className="heading-1 hero-text-gradient font-bold">
            Credential verification
          </h1>

          <p className="body-2 text-[#E6EAF5] max-w-xl mx-auto prose-justify">
            Self service online certificate lookup is currently being set up. Employers and institutions can request immediate manual verification directly through our academic registrar team.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-5xl mx-auto w-full space-y-12">
        <div className="p-6 sm:p-10 rounded-2xl bg-white border border-line shadow-xs max-w-3xl mx-auto space-y-5">
          <span className="px-3 py-1 rounded-full bg-brand-tint border border-brand-primary/20 text-brand-primary text-xs font-bold inline-block">
            Verification is being set up
          </span>
          <h2 className="heading-3 text-brand-navy">
            Request employer or academic verification
          </h2>
          <p className="body-3 text-slate prose-justify">
            Share the student full name, program title, and certificate roll number shown on the physical or digital credential. Our registrar team verifies completion records directly with the issuing academic board and responds within one business day.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <a
              href="mailto:support@learnerstrack.com?subject=Certificate%20Verification%20Request"
              className="btn-navy min-h-[48px] px-5 py-3 text-xs font-bold inline-flex items-center justify-center gap-2"
            >
              <EnvelopeSimple size={16} weight="bold" className="text-brand-accent" />
              <span>Email support@learnerstrack.com</span>
            </a>

            <a
              href="https://wa.me/919646362327?text=Hello%20Learners%20Track,%20I%20would%20like%20to%20verify%20a%20certificate%20number."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sun min-h-[48px] px-5 py-3 text-xs font-bold inline-flex items-center justify-center gap-2"
            >
              <WhatsappLogo size={16} weight="fill" className="text-brand-navy" />
              <span>Verify via WhatsApp (+91 9646362327)</span>
            </a>
          </div>
        </div>

        {/* Authentic Certificate Sample Gallery */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-1">
                Credential formats
              </span>
              <h2 className="heading-3 text-brand-navy">Sample certificates &amp; university transcripts</h2>
            </div>
            <Link href="/miu" className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center gap-1">
              <span>Inspect MIU B.Voc partnership</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {samples.map((s) => (
              <div key={s.title} className="p-5 rounded-2xl bg-white border border-line space-y-3">
                <div className="relative aspect-[4/3] w-full rounded-xl bg-surface-subtle border border-line overflow-hidden">
                  <Image
                    src={s.image}
                    alt={`${s.title} sample`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-2"
                  />
                </div>
                <div>
                  <span className="text-[11px] uppercase font-bold text-brand-primary block">
                    {s.issuer}
                  </span>
                  <h3 className="title-4 font-bold text-brand-navy mt-0.5">{s.title}</h3>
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
