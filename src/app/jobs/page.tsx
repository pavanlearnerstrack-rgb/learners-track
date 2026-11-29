import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  BriefcaseIcon,
  CheckCircleIcon,
  UsersIcon,
  SparkleIcon,
  ArrowRightIcon,
  ClockIcon,
} from "@/components/Icons";

export const metadata = {
  title: "Career Placement Cell and Hiring Network | Learners Track",
  description:
    "Explore career placement assistance, mock technical interviews, ATS friendly resume preparation, and corporate hiring partnerships across 200+ companies.",
};

const hiringPartners = [
  { name: "Google", logo: "/img/logos/google-logo.webp" },
  { name: "Meta", logo: "/img/logos/meta-logo.webp" },
  { name: "Amazon", logo: "/img/logos/amazon-logo.webp" },
  { name: "Microsoft", logo: "/brand/logo.png" },
  { name: "IBM", logo: "/img/logos/ibm-logo.webp" },
  { name: "Cisco", logo: "/img/logos/cisco-logo.webp" },
  { name: "TCS", logo: "/img/logos/tcs-logo.webp" },
  { name: "Infosys", logo: "/img/logos/infosys-logo.webp" },
  { name: "Wipro", logo: "/img/logos/wipro-logo.webp" },
];

const placementStages = [
  {
    step: "01",
    title: "ATS friendly resume overhaul",
    desc: "Transform your academic profile into an industry aligned resume optimized for recruiter screening filters and keyword matching systems.",
  },
  {
    step: "02",
    title: "One on one mock technical interviews",
    desc: "Rigorous practice sessions with senior engineering leaders replicating actual coding tests, system design questions, and behavioural rounds.",
  },
  {
    step: "03",
    title: "Portfolio and GitHub review",
    desc: "Validate production code quality, pull requests, project documentation, and live deployed demonstrations before recruiter submissions.",
  },
  {
    step: "04",
    title: "Guaranteed recruiter interview drives",
    desc: "Direct interview scheduling with hiring partners actively recruiting for entry and associate level technical roles.",
  },
];

export default function JobsPage() {
  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent">Career placement</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-4 text-brand-accent text-xs font-semibold">
            <BriefcaseIcon className="w-4 h-4" />
            <span>Dedicated career advancement cell</span>
          </div>
          <h1 className="heading-1 max-w-3xl">
            Bridging technical education and corporate hiring
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            Our placement cell works directly with over 200 hiring organizations across India to connect qualified candidates with live career openings.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/10 max-w-4xl">
            <div>
              <p className="font-mono text-3xl font-bold text-brand-accent">200+</p>
              <p className="caption-2 text-neutral-300 mt-1">Hiring partner companies</p>
            </div>
            <div>
              <p className="font-mono text-3xl font-bold text-white">85%</p>
              <p className="caption-2 text-neutral-300 mt-1">Placement success rate</p>
            </div>
            <div>
              <p className="font-mono text-3xl font-bold text-white">4.9 / 5</p>
              <p className="caption-2 text-neutral-300 mt-1">Alumni satisfaction score</p>
            </div>
            <div>
              <p className="font-mono text-3xl font-bold text-brand-accent">3</p>
              <p className="caption-2 text-neutral-300 mt-1">Guaranteed interviews on Advance plan</p>
            </div>
          </div>
        </div>
      </header>

      {/* Hiring Network */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="caption-2 uppercase text-brand-primary font-bold tracking-wider">
            Enterprise recruitment network
          </span>
          <h2 className="heading-2 text-brand-navy mt-2">
            Where our alumni build careers
          </h2>
          <p className="body-2 text-neutral-600 mt-3">
            Leading multinational technology enterprises, product companies, and fast growing software teams hire graduates from Learners Track programs.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {hiringPartners.map((item) => (
            <div
              key={item.name}
              className="p-6 rounded-2xl bg-surface-light border border-line flex flex-col items-center justify-center gap-3 hover:border-brand-primary/40 transition-colors shadow-sm"
            >
              <div className="relative w-28 h-10">
                <Image
                  src={item.logo}
                  alt={`${item.name} hiring partner`}
                  fill
                  className="object-contain filter grayscale hover:grayscale-0 transition-all"
                />
              </div>
              <span className="caption-2 font-semibold text-neutral-700">{item.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 4 Stage Placement Process */}
      <section className="py-20 bg-surface-light border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-14">
            <span className="caption-2 uppercase text-brand-primary font-bold tracking-wider">
              Step by step career trajectory
            </span>
            <h2 className="heading-2 text-brand-navy mt-2">
              Comprehensive placement methodology
            </h2>
            <p className="body-2 text-neutral-600 mt-2">
              Technical capability alone is not enough. We pair rigorous coding practice with communication coaching and portfolio architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {placementStages.map((stage) => (
              <div
                key={stage.step}
                className="p-6 rounded-2xl bg-surface-subtle border border-line flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-2xl font-bold text-brand-primary/60 block mb-3">
                    {stage.step}
                  </span>
                  <h3 className="heading-3 text-brand-navy mb-2">{stage.title}</h3>
                  <p className="body-3 text-neutral-600">{stage.desc}</p>
                </div>
                <div className="mt-6 pt-4 border-t border-line/60 flex items-center gap-1.5 text-xs text-brand-primary font-semibold">
                  <CheckCircleIcon className="w-4 h-4" />
                  <span>Integrated in curriculum</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="py-20 bg-brand-navy text-white px-4 sm:px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="heading-2">Ready to accelerate your technical career?</h2>
          <p className="body-2 text-neutral-300 mt-3 mb-8">
            Speak with an academic counselor to explore course prerequisites, batch timings, and placement eligibility.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/book-demo" className="btn-sun w-full sm:w-auto">
              Book a free demo class
            </Link>
            <Link
              href="/courses"
              className="px-6 py-3 rounded-xl border border-white/20 text-white font-medium hover:bg-white/10 transition-colors w-full sm:w-auto"
            >
              Browse all 22 courses
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
