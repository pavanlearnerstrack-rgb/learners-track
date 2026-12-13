import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Briefcase, CheckCircle, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Careers, Hiring Partners & Placement Support | Learners Track",
  description:
    "Explore Learners Track placement methodology, 200+ hiring partner network, our alumni companies, and corporate partners we work with.",
};

const alumniLogos = [
  { name: "Google", logo: "/img/logos/google-logo.webp" },
  { name: "Amazon", logo: "/img/logos/amazon-logo.webp" },
  { name: "Meta", logo: "/img/logos/meta-logo.webp" },
  { name: "IBM", logo: "/img/logos/ibm-logo.webp" },
  { name: "Cisco", logo: "/img/logos/cisco-logo.webp" },
  { name: "TCS", logo: "/img/logos/tcs-logo.webp" },
  { name: "Infosys", logo: "/img/logos/infosys-logo.webp" },
  { name: "Wipro", logo: "/img/logos/wipro-logo.webp" },
];

const partnersWeWorkWith = [
  { name: "LT Supercom", logo: "/img/logos/lt-supercom.webp" },
  { name: "Dream Space", logo: "/img/logos/dream-space.webp" },
  { name: "Fest Go", logo: "/img/logos/fest-go.webp" },
  { name: "HM", logo: "/img/logos/hm.webp" },
  { name: "Oodkind", logo: "/img/logos/oodkind.webp" },
  { name: "Sofzenix", logo: "/img/logos/sofzenix.webp" },
  { name: "Vastu Neenv", logo: "/img/logos/vastu-neenv.webp" },
  { name: "Vault Sphere", logo: "/img/logos/vault-sphere.webp" },
  { name: "Konis", logo: "/img/logos/konis.webp" },
  { name: "MBCC", logo: "/img/logos/mbcc.webp" },
  { name: "Richwaves", logo: "/img/logos/richwaves.webp" },
  { name: "Seeko Biotics", logo: "/img/logos/seeko-biotics.webp" },
  { name: "Technopoints", logo: "/img/logos/technopoints.webp" },
  { name: "Worldwide", logo: "/img/logos/worldwide.webp" },
];

const placementStages = [
  {
    step: "01",
    title: "ATS friendly resume overhaul",
    desc: "Restructure your project portfolio and resume around skill keywords tested in corporate screening pipelines.",
  },
  {
    step: "02",
    title: "Mock technical interviews",
    desc: "Practise problem solving, architecture walkthroughs, and behavioural interviews with mentors.",
  },
  {
    step: "03",
    title: "Portfolio and GitHub review",
    desc: "Refine capstone documentation and live code demonstrations prior to recruiter referrals.",
  },
  {
    step: "04",
    title: "Placement coordination",
    desc: "Advance plan includes dedicated interview scheduling across our 200+ hiring partners.",
  },
];

export default function JobsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-surface-subtle text-brand-navy flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs text-[#CAD2E8] flex items-center gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">Jobs &amp; Hiring Network</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-accent text-xs font-bold">
            <Briefcase size={15} weight="bold" />
            <span>Career Advancement &amp; Placements</span>
          </div>

          <h1 className="heading-1 hero-text-gradient font-bold max-w-3xl">
            Bridging training with corporate hiring
          </h1>

          <p className="body-2 text-[#E6EAF5] max-w-2xl prose-justify">
            Our career support team works across 200+ hiring partner organizations with ATS resume tuning, mock technical interviews, and placement coordination.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-2xl tabular-nums">
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-brand-accent">200+</p>
              <p className="text-xs text-[#CAD2E8] mt-0.5">Hiring partners</p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-white">85%</p>
              <p className="text-xs text-[#CAD2E8] mt-0.5">Success rate</p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-bold text-white">4.9 / 5</p>
              <p className="text-xs text-[#CAD2E8] mt-0.5">From 1,000+ students</p>
            </div>
          </div>
        </div>
      </header>

      {/* Partners We Work With (Static 14-logo grid per spec) */}
      <section aria-label="Partners we work with" className="py-14 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-14">
        <div className="space-y-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase text-brand-primary font-bold tracking-wider block mb-1">
              Partner Organisations
            </span>
            <h2 className="heading-2 text-brand-navy">Partners we work with</h2>
            <p className="body-3 text-slate mt-2 prose-justify">
              Corporate organizations and technology partners collaborating with Learners Track across training, internships, and placement support.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-4">
            {partnersWeWorkWith.map((partner) => (
              <div
                key={partner.name}
                className="p-4 rounded-2xl bg-white border border-line flex flex-col items-center justify-center gap-2.5 min-h-[104px]"
              >
                <div className="relative w-24 h-10">
                  <Image
                    src={partner.logo}
                    alt={`${partner.name} logo`}
                    fill
                    sizes="96px"
                    className="object-contain"
                  />
                </div>
                <span className="text-[11px] font-semibold text-slate text-center">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Alumni Companies Static Grid */}
        <div className="pt-8 border-t border-line space-y-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase text-brand-primary font-bold tracking-wider block mb-1">
              Alumni Network
            </span>
            <h2 className="heading-3 text-brand-navy">Where our alumni work</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {alumniLogos.map((item) => (
              <div
                key={item.name}
                className="p-4 rounded-2xl bg-white border border-line flex flex-col items-center justify-center gap-2 min-h-[96px]"
              >
                <div className="relative w-20 h-9">
                  <Image
                    src={item.logo}
                    alt={`${item.name} logo`}
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
                <span className="text-[11px] font-semibold text-brand-navy">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Stage Placement Process */}
      <section className="py-14 bg-white border-y border-line px-4 sm:px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="max-w-2xl">
            <span className="text-xs uppercase text-brand-primary font-bold tracking-wider block mb-1">
              Placement methodology
            </span>
            <h2 className="heading-2 text-brand-navy">How career support works</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {placementStages.map((stage) => (
              <div
                key={stage.step}
                className="p-6 rounded-2xl bg-surface-subtle border border-line flex flex-col justify-between gap-4"
              >
                <div>
                  <span className="font-mono text-2xl font-bold text-brand-primary block mb-2 tabular-nums">
                    {stage.step}
                  </span>
                  <h3 className="title-4 font-bold text-brand-navy mb-2">{stage.title}</h3>
                  <p className="body-4 text-slate prose-justify">{stage.desc}</p>
                </div>
                <div className="pt-3 border-t border-line flex items-center gap-1.5 text-xs text-[#0F7B57] font-semibold">
                  <CheckCircle size={15} weight="fill" />
                  <span>Included in training</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 bg-brand-navy text-white px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h2 className="heading-2 text-white">Ready to start your career roadmap?</h2>
          <p className="body-3 text-[#E6EAF5]">
            Speak with an academic advisor about Smart vs Advance placement support and upcoming demo slots.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/book-demo" className="btn-sun min-h-[44px] px-6 py-3 text-xs font-bold inline-flex items-center gap-2">
              <span>Book a free demo class</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
            <Link
              href="/courses"
              className="min-h-[44px] px-5 py-3 rounded-xl border border-white/20 text-white text-xs font-semibold hover:bg-white/10 inline-flex items-center"
            >
              Browse all 47 programs
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
