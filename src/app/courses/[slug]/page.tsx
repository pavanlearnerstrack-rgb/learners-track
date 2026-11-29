import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { programsData } from "@/data/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircleIcon, SparkleIcon, ArrowRightIcon } from "@/components/Icons";

export function generateStaticParams() {
  return programsData.map((prog) => ({
    slug: prog.slug,
  }));
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = programsData.find((p) => p.slug === slug);

  if (!program) {
    notFound();
  }

  const courseStructuredData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.name,
    description: program.description,
    provider: {
      "@type": "Organization",
      name: "Learners Track",
      sameAs: "https://www.learnerstrack.com",
    },
  };

  return (
    <main className="min-h-screen bg-[#000000] text-neutral-100 flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseStructuredData) }}
      />
      <Navbar />

      <div className="max-w-5xl mx-auto py-16 px-4 sm:px-6 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-neutral-400 mb-8">
          <Link href="/" className="hover:text-white">Home</Link>
          <span>/</span>
          <Link href="/#programs" className="hover:text-white">Programs</Link>
          <span>/</span>
          <span className="text-white">{program.name}</span>
        </div>

        {/* Hero Card */}
        <div className="rounded-3xl bg-[#181818] border border-[#272727] p-8 sm:p-12 mb-12 shadow-2xl">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="caption-3 px-3 py-1 rounded-md bg-[#272727] text-neutral-300 font-medium">
              {program.track}
            </span>
            {program.popular && (
              <span className="caption-4 px-2.5 py-1 rounded-full bg-brand-deep text-brand-cyan border border-brand-accent/30 font-medium">
                Popular Track
              </span>
            )}
          </div>

          <h1 className="heading-1 text-white mb-4 leading-tight">{program.name}</h1>
          <p className="body-2 text-neutral-300 max-w-2xl mb-8 text-pretty">
            {program.description}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 rounded-2xl bg-[#1F1F1F] border border-[#272727] mb-8">
            <div>
              <span className="caption-5 text-neutral-400 block">Duration</span>
              <span className="title-4 text-white font-mono">{program.duration}</span>
            </div>
            <div>
              <span className="caption-5 text-neutral-400 block">Live hours</span>
              <span className="title-4 text-emerald-400 font-mono">{program.liveHours}</span>
            </div>
            <div>
              <span className="caption-5 text-neutral-400 block">Starting fee</span>
              <span className="title-4 text-white font-mono">{program.fee}</span>
            </div>
            <div>
              <span className="caption-5 text-neutral-400 block">EMI options</span>
              <span className="title-4 text-brand-cyan font-mono">Available</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/#demo-class"
              className="button-lg bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl shadow-xl font-medium"
            >
              Book a free demo class
            </Link>
            <Link
              href="/#comparison"
              className="button-lg bg-[#272727] hover:bg-[#313131] text-neutral-200 rounded-xl border border-[#313131]"
            >
              Compare Smart vs Advance
            </Link>
          </div>
        </div>

        {/* Tools and Technologies */}
        <div className="rounded-2xl bg-[#181818] border border-[#272727] p-8 mb-12">
          <span className="caption-4 font-mono uppercase text-brand-cyan block mb-2">Curriculum syllabus</span>
          <h2 className="title-2 text-white mb-6">Tools and platforms covered</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {program.tools.map((t) => (
              <div
                key={t}
                className="p-3.5 rounded-xl bg-[#1F1F1F] border border-[#272727] flex items-center gap-2"
              >
                <CheckCircleIcon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-sm font-mono text-neutral-200">{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
