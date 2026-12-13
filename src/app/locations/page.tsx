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
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-[#596579] flex items-center gap-2">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Locations</span>
          </nav>

          <EyebrowTag>
            <Buildings size={14} weight="bold" />
            <span>13 Regional Cities &amp; Corporate Offices</span>
          </EyebrowTag>

          <h1 className="heading-1 text-[#101B35] max-w-3xl">
            Where we teach across India &amp; the US
          </h1>

          <p className="body-2 text-[#596579] max-w-2xl">
            Headquartered in Banjara Hills, Hyderabad with our US office in Weehawken, New Jersey and live mentor led online cohorts accessible from every city below.
          </p>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-[1200px] mx-auto w-full space-y-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regionalCities.map((city) => (
            <article
              key={city.slug}
              className="editorial-card p-6 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#EEF2FA] text-[#2855C5]">
                    {city.state}
                  </span>
                  <span className="text-[11px] text-[#596579] font-semibold">{city.type}</span>
                </div>

                <h2 className="title-2 text-[#101B35] mb-2">
                  <Link href={`/locations/${city.slug}`} className="hover:text-[#2855C5] transition-colors">
                    {city.name}
                  </Link>
                </h2>

                <p className="text-xs text-[#596579] mb-3 flex items-start gap-1.5">
                  <MapPin size={15} weight="bold" className="text-[#2855C5] shrink-0 mt-0.5" />
                  <span>{city.address}</span>
                </p>

                <p className="body-4 text-[#596579] mb-4">{city.description}</p>

                <div className="flex flex-wrap gap-1.5">
                  {city.hubs.map((hub) => (
                    <span
                      key={hub}
                      className="px-2.5 py-0.5 rounded-md bg-[#F6F8FC] text-[#101B35] text-[11px] border border-[#E6EAF1]"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6EAF1] flex items-center justify-between">
                <span className="text-xs font-semibold text-[#101B35] tabular-nums">
                  {city.phone}
                </span>
                <Link
                  href={`/locations/${city.slug}`}
                  className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1 min-h-[36px]"
                >
                  <span>View details</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="editorial-card p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2855C5] block mb-1">
                Hyderabad HQ Program Guides
              </span>
              <h2 className="heading-3 text-[#101B35]">
                22 courses available in Hyderabad
              </h2>
            </div>
            <Link href="/locations/hyderabad" className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center">
              Explore Hyderabad HQ details →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {programs.map((p) => (
              <Link
                key={p.slug}
                href={`/locations/hyderabad/${p.slug}`}
                className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-[#F6F8FC] hover:bg-[#EEF2FA] border border-[#E6EAF1] text-xs font-semibold text-[#101B35] flex items-center justify-between gap-2 transition-colors"
              >
                <span className="truncate">{p.name}</span>
                <ArrowRight size={12} weight="bold" className="text-[#2855C5] shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
