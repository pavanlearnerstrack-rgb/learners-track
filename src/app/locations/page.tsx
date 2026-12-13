import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, ArrowRight, Buildings } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { regionalCities } from "@/data/locations";
import { programs } from "@/lib/programs";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Training Offices & Live Cohort Cities (13 Locations) | Learners Track",
  description:
    "Learners Track headquarters in Banjara Hills Hyderabad, Weehawken New Jersey office, Manipur International University hub, and live online cohorts across 13 cities.",
};

export default function LocationsIndexPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-7xl mx-auto space-y-4 relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-[#9CB0DE] flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">Locations</span>
          </nav>

          <EyebrowTag>
            <Buildings size={14} weight="bold" className="mr-1.5" />
            <span>13 Regional Cities &amp; Corporate Offices</span>
          </EyebrowTag>

          <h1 className="heading-1 font-semibold max-w-3xl text-balance">
            Where we teach across <span className="hero-text-gradient">India &amp; the US</span>
          </h1>

          <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
            Headquartered in Banjara Hills, Hyderabad with our US office in Weehawken, New Jersey and live mentor led online cohorts accessible from every city below.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regionalCities.map((city) => (
            <article
              key={city.slug}
              className="glass-card p-6 hover:border-[#38CFEA]/45 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#2F6BFF]/18 text-[#9EC1FF] border border-[#2F6BFF]/35">
                    {city.state}
                  </span>
                  <span className="text-[11px] text-[#9CB0DE] font-semibold">{city.type}</span>
                </div>

                <h2 className="title-2 font-semibold text-white mb-2">
                  <Link href={`/locations/${city.slug}`} className="hover:text-[#38CFEA] transition-colors">
                    {city.name}
                  </Link>
                </h2>

                <p className="text-xs text-[#C7D4F2] mb-3 flex items-start gap-1.5">
                  <MapPin size={15} weight="bold" className="text-[#38CFEA] shrink-0 mt-0.5" />
                  <span>{city.address}</span>
                </p>

                <p className="body-4 text-[#C7D4F2] mb-4 prose-justify">
                  {city.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {city.hubs.map((hub) => (
                    <span
                      key={hub}
                      className="px-2.5 py-0.5 rounded-lg bg-white/[0.06] text-[#D9E3FA] text-[11px] border border-white/12"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-white tabular-nums">
                  {city.phone}
                </span>
                <Link
                  href={`/locations/${city.slug}`}
                  className="text-xs font-semibold text-[#38CFEA] hover:text-white inline-flex items-center gap-1 min-h-[44px]"
                >
                  <span>View details</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* 22 Hyderabad Course Pages Directory */}
        <div className="glass-panel p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38CFEA] block mb-1">
                Hyderabad HQ Program Guides
              </span>
              <h2 className="heading-3 text-white font-semibold">
                22 courses available in Hyderabad
              </h2>
            </div>
            <Link href="/locations/hyderabad" className="text-xs font-semibold text-[#38CFEA] hover:text-white min-h-[44px] inline-flex items-center">
              Explore Hyderabad HQ details →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {programs.map((p) => (
              <Link
                key={p.slug}
                href={`/locations/hyderabad/${p.slug}`}
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-[#2F6BFF]/20 border border-white/12 text-xs font-semibold text-white flex items-center justify-between gap-2 transition-colors"
              >
                <span className="truncate">{p.name}</span>
                <ArrowRight size={12} weight="bold" className="text-[#38CFEA] shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
