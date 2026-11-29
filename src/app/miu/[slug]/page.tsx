import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { miuSpecialisations } from "@/data/miu";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircleIcon, ArrowRightIcon, GraduationCapIcon } from "@/components/Icons";

export function generateStaticParams() {
  return miuSpecialisations.map((spec) => ({
    slug: spec.slug,
  }));
}

export default async function MiuSpecialisationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const spec = miuSpecialisations.find((s) => s.slug === slug);

  if (!spec) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      {/* Header */}
      <section className="bg-[#0A1540] text-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/miu" className="hover:text-white">MIU Degrees</Link>
            <span>/</span>
            <span className="text-white">{spec.name}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-md bg-[#111C4E] text-[#FFD400] font-bold text-xs">
                {spec.degree} Degree
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs">
                UGC Recognised
              </span>
            </div>

            <h1 className="heading-1 hero-text-gradient">{spec.name}</h1>
            <p className="body-2 text-[#E6E9F5] text-pretty">
              {spec.description}
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link href="/book-demo" className="button-lg btn-sun">
                Apply for counselling
              </Link>
              <Link href="/miu" className="button-lg bg-[#111C4E] hover:bg-[#1C2B72] text-white border border-[#1C2B72]">
                View all specialisations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Program Details */}
      <section className="py-14 px-4 sm:px-6 max-w-5xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1] mb-12">
          <div>
            <span className="caption-5 uppercase font-bold text-[#555F80] block">Program duration</span>
            <span className="title-4 font-bold text-[#0A1540]">{spec.duration}</span>
          </div>
          <div>
            <span className="caption-5 uppercase font-bold text-[#555F80] block">Course fee</span>
            <span className="title-4 font-bold text-[#283B8E]">{spec.fee}</span>
          </div>
          <div>
            <span className="caption-5 uppercase font-bold text-[#555F80] block">Curriculum weightage</span>
            <span className="title-5 font-bold text-[#0F7B57]">{spec.ratio}</span>
          </div>
        </div>

        {/* Exit Levels */}
        <div className="space-y-6">
          <h2 className="heading-3 text-[#0A1540]">Accredited graduation levels</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-xl bg-white border border-[#E3E7F1]">
              <span className="caption-4 font-bold text-[#283B8E] block mb-1">Year 1 Completion</span>
              <h3 className="title-4 font-bold text-[#0A1540]">Diploma (NSQF Level 4/5)</h3>
              <p className="caption-3 text-[#555F80] mt-2">60 credits earned in laboratory and core foundational modules.</p>
            </div>
            <div className="p-5 rounded-xl bg-white border border-[#E3E7F1]">
              <span className="caption-4 font-bold text-[#283B8E] block mb-1">Year 2 Completion</span>
              <h3 className="title-4 font-bold text-[#0A1540]">Advanced Diploma (NSQF 6)</h3>
              <p className="caption-3 text-[#555F80] mt-2">120 credits earned including live industrial internship.</p>
            </div>
            <div className="p-5 rounded-xl bg-white border border-[#E3E7F1]">
              <span className="caption-4 font-bold text-[#283B8E] block mb-1">Year 3 Completion</span>
              <h3 className="title-4 font-bold text-[#0A1540]">Full B.Voc Degree (NSQF 7)</h3>
              <p className="caption-3 text-[#555F80] mt-2">180 credits earned with complete capstone thesis and placement drives.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
