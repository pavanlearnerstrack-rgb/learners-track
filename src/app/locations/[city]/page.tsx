import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MapPin, PhoneCall, EnvelopeSimple, CheckCircle, ArrowRight, ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { regionalCities } from "@/data/locations";
import { programs } from "@/lib/programs";

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return regionalCities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const data = regionalCities.find((c) => c.slug === city);
  if (!data) return { title: "Location Not Found | Learners Track" };
  return {
    title: `Training Programs & Career Support in ${data.name} | Learners Track`,
    description: `${data.name} cohorts: ${data.description}`,
  };
}

export default async function CityLocationPage({ params }: Props) {
  const { city } = await params;
  const data = regionalCities.find((c) => c.slug === city);
  if (!data) notFound();

  const isPhysicalOffice = data.slug === "hyderabad" || data.slug === "new-jersey";

  return (
    <main id="main-content" className="min-h-screen bg-surface-subtle text-brand-navy flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto space-y-4">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-[#CAD2E8] hover:text-white text-xs font-semibold min-h-[36px]"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>All 13 locations</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-brand-accent border border-white/20">
              {data.state}
            </span>
            <span className="text-xs text-[#CAD2E8] font-medium">{data.type}</span>
          </div>

          <h1 className="heading-1 font-bold max-w-3xl text-white">
            Learners Track programs in {data.name}
          </h1>

          <p className="body-2 text-[#E6EAF5] max-w-2xl prose-justify">
            {data.description}
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-line shadow-xs space-y-5">
              <h2 className="heading-3 text-brand-navy">How students in {data.name} learn with us</h2>
              <p className="body-3 text-slate prose-justify">
                {isPhysicalOffice
                  ? `Students near ${data.name} can connect directly with our office team or join live interactive mentor led batches online with full 1 year LMS access and capstone guidance.`
                  : `Students in ${data.name} join our live interactive mentor led cohorts online, supported directly by our Banjara Hills, Hyderabad academic counselling and placement cell.`}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Live mentor led online sessions (IST schedule)",
                  "1 year complete LMS video & project access",
                  "3 industry verified completion certificates",
                  "ATS resume prep, LinkedIn strategy & mock interviews",
                  "Access to 22 short courses, 13 diplomas & 12 B.Voc degrees",
                  "Free 45 minute live demo class before enrolment",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 p-3.5 rounded-xl bg-surface-subtle border border-line text-xs text-brand-navy">
                    <CheckCircle size={16} weight="fill" className="text-[#0F7B57] shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Track Cards / Hyderabad Course Links */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-line shadow-xs space-y-4">
              <h3 className="heading-3 text-brand-navy">
                {data.slug === "hyderabad" ? "All 22 short courses in Hyderabad" : `Popular programs for ${data.name} learners`}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(data.slug === "hyderabad" ? programs : programs.slice(0, 6)).map((p) => (
                  <Link
                    key={p.slug}
                    href={data.slug === "hyderabad" ? `/locations/hyderabad/${p.slug}` : `/courses/${p.slug}`}
                    className="p-3.5 rounded-xl border border-line bg-surface-subtle hover:bg-brand-tint flex items-center justify-between gap-2 transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-brand-navy truncate">{p.name}</p>
                      <p className="text-[11px] text-slate tabular-nums">
                        {p.duration} · Smart {p.smartFee}
                      </p>
                    </div>
                    <ArrowRight size={14} weight="bold" className="text-brand-primary shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-line shadow-xs space-y-5">
              <h2 className="text-xs uppercase text-slate font-bold tracking-wider">
                Office &amp; support contact
              </h2>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin size={18} weight="bold" className="text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-slate uppercase font-bold block">Location</span>
                    <p className="text-brand-navy font-medium leading-relaxed mt-0.5">{data.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneCall size={18} weight="bold" className="text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-slate uppercase font-bold block">Phone</span>
                    <a
                      href={`tel:${data.phone.replace(/[^\d+]/g, "")}`}
                      className="text-brand-navy font-mono font-bold hover:text-brand-primary mt-0.5 block tabular-nums"
                    >
                      {data.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <EnvelopeSimple size={18} weight="bold" className="text-brand-primary shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-slate uppercase font-bold block">Email</span>
                    <a href="mailto:support@learnerstrack.com" className="text-brand-navy font-bold hover:text-brand-primary mt-0.5 block">
                      support@learnerstrack.com
                    </a>
                  </div>
                </div>
              </div>

              <Link
                href="/book-demo"
                className="btn-sun min-h-[44px] w-full text-center font-bold text-xs inline-flex items-center justify-center gap-2"
              >
                <span>Book a free demo class</span>
                <ArrowRight size={14} weight="bold" className="text-brand-navy" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
