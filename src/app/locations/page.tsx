import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPinIcon, ArrowRightIcon, BuildingIcon } from "@/components/Icons";
import { regionalCities } from "@/data/locations";

export const metadata = {
  title: "Training Center Hubs and Regional Study Support | Learners Track",
  description:
    "Explore Learners Track regional learning hubs, live hybrid cohort centers, and corporate training facilities across major Indian cities.",
};

export default function LocationsIndexPage() {
  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent">Training centers</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-4 text-brand-accent text-xs font-semibold">
            <BuildingIcon className="w-4 h-4" />
            <span>9 Regional Training Hubs Across India</span>
          </div>
          <h1 className="heading-1 max-w-3xl">
            Regional learning centers and corporate placement hubs
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            Whether you study online or attend in person weekend cohorts, Learners Track provides dedicated facilities and placement support across 9 major cities.
          </p>
        </div>
      </header>

      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regionalCities.map((city) => (
            <article
              key={city.slug}
              className="rounded-2xl bg-surface-light border border-line p-8 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-tint text-brand-navy border border-brand-navy/10">
                    {city.state}
                  </span>
                  <span className="caption-3 text-neutral-500 font-medium">{city.type}</span>
                </div>

                <h2 className="heading-2 text-brand-navy mb-2">
                  <Link href={`/locations/${city.slug}`} className="hover:text-brand-primary transition-colors">
                    {city.name}
                  </Link>
                </h2>

                <p className="caption-2 text-neutral-500 mb-4 flex items-start gap-1.5">
                  <MapPinIcon className="w-4 h-4 text-brand-primary flex-shrink-0 mt-0.5" />
                  <span>{city.address}</span>
                </p>

                <p className="body-3 text-neutral-600 mb-6">
                  {city.description}
                </p>

                <div className="space-y-1.5 mb-6">
                  <span className="caption-3 uppercase text-neutral-500 font-bold tracking-wider block">
                    Available study hubs
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {city.hubs.map((hub) => (
                      <span key={hub} className="px-2 py-1 rounded bg-surface-subtle text-neutral-700 text-xs border border-line">
                        {hub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-line flex items-center justify-between">
                <span className="caption-3 font-semibold text-brand-primary">Live cohorts enrolling</span>
                <Link
                  href={`/locations/${city.slug}`}
                  className="text-xs font-semibold text-brand-primary hover:underline flex items-center gap-1"
                >
                  <span>View city hub</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
