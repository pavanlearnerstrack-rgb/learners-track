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
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-7xl mx-auto space-y-4 relative z-10">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-[#C7D4F2] hover:text-white text-xs font-semibold min-h-[44px]"
          >
            <ArrowLeft size={14} weight="bold" />
            <span>All 13 locations</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#2F6BFF]/20 text-[#38CFEA] border border-[#2F6BFF]/35">
              {data.state}
            </span>
            <span className="text-xs text-[#9CB0DE] font-medium">{data.type}</span>
          </div>

          <h1 className="heading-1 font-semibold max-w-3xl text-white text-balance">
            Learners Track programs in <span className="hero-text-gradient">{data.name}</span>
          </h1>

          <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
            {data.description}
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-8">
            <div className="glass-panel p-6 sm:p-8 space-y-5">
              <h2 className="heading-3 text-white font-semibold">How students in {data.name} learn with us</h2>
              <p className="body-3 text-[#C7D4F2] prose-justify">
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
                  <div key={item} className="glass-card flex items-start gap-2.5 p-3.5 text-xs text-[#D9E3FA]">
                    <CheckCircle size={16} weight="fill" className="text-[#4AE0AD] shrink-0 mt-0.5" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Sample Track Cards / Hyderabad Course Links */}
            <div className="glass-panel p-6 sm:p-8 space-y-4">
              <h3 className="heading-3 text-white font-semibold">
                {data.slug === "hyderabad" ? "All 22 short courses in Hyderabad" : `Popular programs for ${data.name} learners`}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(data.slug === "hyderabad" ? programs : programs.slice(0, 6)).map((p) => (
                  <Link
                    key={p.slug}
                    href={data.slug === "hyderabad" ? `/locations/hyderabad/${p.slug}` : `/courses/${p.slug}`}
                    className="p-3.5 rounded-xl border border-white/12 bg-white/[0.04] hover:border-[#38CFEA]/45 flex items-center justify-between gap-2 transition-colors min-h-[52px]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">{p.name}</p>
                      <p className="text-[11px] text-[#9CB0DE] tabular-nums">
                        {p.duration} · Smart {p.smartFee}
                      </p>
                    </div>
                    <ArrowRight size={14} weight="bold" className="text-[#38CFEA] shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="glass-panel p-6 space-y-5">
              <h2 className="text-[11px] uppercase text-[#38CFEA] font-semibold tracking-[0.14em]">
                Office &amp; support contact
              </h2>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin size={18} weight="bold" className="text-[#38CFEA] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-[#9CB0DE] uppercase font-semibold block">Location</span>
                    <p className="text-white font-medium leading-relaxed mt-0.5">{data.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <PhoneCall size={18} weight="bold" className="text-[#38CFEA] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-[#9CB0DE] uppercase font-semibold block">Phone</span>
                    <a
                      href={`tel:${data.phone.replace(/[^\d+]/g, "")}`}
                      className="text-white font-mono font-semibold hover:text-[#38CFEA] mt-0.5 block tabular-nums"
                    >
                      {data.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <EnvelopeSimple size={18} weight="bold" className="text-[#38CFEA] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] text-[#9CB0DE] uppercase font-semibold block">Email</span>
                    <a href="mailto:support@learnerstrack.com" className="text-white font-semibold hover:text-[#38CFEA] mt-0.5 block">
                      support@learnerstrack.com
                    </a>
                  </div>
                </div>
              </div>

              <Link
                href="/book-demo"
                className="btn-electric min-h-[48px] w-full text-center font-semibold text-xs inline-flex items-center justify-center gap-2 rounded-xl"
              >
                <span>Book a free demo class</span>
                <ArrowRight size={14} weight="bold" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
