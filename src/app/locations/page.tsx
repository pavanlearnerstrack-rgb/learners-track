import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { MapPin, ArrowRight, Buildings } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { regionalCities } from "@/data/locations";
import { programs } from "@/lib/programs";

export const metadata: Metadata = {
  title: "Training Offices & Live Cohort Cities (13 Locations) | Learners Track",
  description:
    "Learners Track headquarters in Banjara Hills Hyderabad, Weehawken New Jersey office, Manipur International University hub, and live online cohorts across 13 cities.",
};

export default function LocationsIndexPage() {
  return (
    <main id="main-content" className="min-h-screen bg-surface-subtle text-brand-navy flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#CAD2E8] flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent font-semibold">Locations</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-brand-accent text-xs font-bold">
            <Buildings size={15} weight="bold" />
            <span>13 Regional Cities &amp; Corporate Offices</span>
          </div>

          <h1 className="heading-1 hero-text-gradient font-bold max-w-3xl">
            Where we teach across India &amp; the US
          </h1>

          <p className="body-2 text-[#E6EAF5] max-w-2xl prose-justify">
            Headquartered in Banjara Hills, Hyderabad with our US office in Weehawken, New Jersey and live mentor led online cohorts accessible from every city below.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regionalCities.map((city) => (
            <article
              key={city.slug}
              className="rounded-2xl bg-white border border-line p-6 shadow-xs hover:border-brand-primary/40 transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-brand-tint text-brand-navy border border-brand-primary/15">
                    {city.state}
                  </span>
                  <span className="text-[11px] text-slate font-semibold">{city.type}</span>
                </div>

                <h2 className="title-2 font-bold text-brand-navy mb-2">
                  <Link href={`/locations/${city.slug}`} className="hover:text-brand-primary transition-colors">
                    {city.name}
                  </Link>
                </h2>

                <p className="text-xs text-slate mb-3 flex items-start gap-1.5">
                  <MapPin size={15} weight="bold" className="text-brand-primary shrink-0 mt-0.5" />
                  <span>{city.address}</span>
                </p>

                <p className="body-4 text-slate mb-4 prose-justify">
                  {city.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {city.hubs.map((hub) => (
                    <span
                      key={hub}
                      className="px-2 py-0.5 rounded bg-surface-subtle text-brand-navy text-[11px] border border-line"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-brand-navy tabular-nums">
                  {city.phone}
                </span>
                <Link
                  href={`/locations/${city.slug}`}
                  className="text-xs font-bold text-brand-primary hover:underline inline-flex items-center gap-1 min-h-[36px]"
                >
                  <span>View details</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* 22 Hyderabad Course Pages Directory */}
        <div className="p-6 sm:p-8 rounded-2xl bg-white border border-line space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-primary block mb-1">
                Hyderabad HQ Program Guides
              </span>
              <h2 className="heading-3 text-brand-navy">
                22 courses available in Hyderabad
              </h2>
            </div>
            <Link href="/locations/hyderabad" className="text-xs font-bold text-brand-primary hover:underline">
              Explore Hyderabad HQ details →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {programs.map((p) => (
              <Link
                key={p.slug}
                href={`/locations/hyderabad/${p.slug}`}
                className="min-h-[42px] px-3 py-2 rounded-xl bg-surface-subtle hover:bg-brand-tint border border-line text-xs font-semibold text-brand-navy flex items-center justify-between gap-2 transition-colors"
              >
                <span className="truncate">{p.name}</span>
                <ArrowRight size={12} weight="bold" className="text-brand-primary shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
