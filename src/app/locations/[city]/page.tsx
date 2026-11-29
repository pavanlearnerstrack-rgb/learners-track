import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { regionalCities } from "@/data/locations";
import {
  MapPinIcon,
  PhoneIcon,
  MailIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  ClockIcon,
} from "@/components/Icons";

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return regionalCities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { city } = await params;
  const data = regionalCities.find((c) => c.slug === city);
  if (!data) return { title: "Location Not Found | Learners Track" };
  return {
    title: `Technical Training Institute & Placement Center in ${data.name} | Learners Track`,
    description: `Join mentor led coding bootcamps, B.Voc degrees, and data science cohorts in ${data.name}. In person campus study facilities and corporate placement cell.`,
  };
}

export default async function CityLocationPage({ params }: Props) {
  const { city } = await params;
  const data = regionalCities.find((c) => c.slug === city);
  if (!data) notFound();

  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/locations"
            className="inline-flex items-center gap-2 text-neutral-300 hover:text-white text-xs font-semibold mb-6 transition-colors"
          >
            <ArrowLeftIcon className="w-3.5 h-3.5" />
            <span>All training centers</span>
          </Link>

          <div className="flex items-center gap-2 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-brand-accent border border-white/20">
              {data.state}
            </span>
            <span className="text-neutral-400 text-xs">•</span>
            <span className="text-neutral-300 text-xs">{data.type}</span>
          </div>

          <h1 className="heading-1 max-w-3xl">
            Learners Track training and placement center in {data.name}
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            {data.description}
          </p>
        </div>
      </header>

      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-10">
            <div className="p-8 rounded-2xl bg-surface-light border border-line shadow-sm">
              <h2 className="heading-2 text-brand-navy mb-4">Center facility highlights</h2>
              <p className="body-2 text-neutral-600 mb-6">
                Enrolled students in {data.name} receive full access to high speed lab terminals, private study pods, physical mentor code reviews, and mock interview rooms.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  "Dedicated high speed developer labs",
                  "One on one offline doubt clearing desks",
                  "Weekend live masterclass screening rooms",
                  "Campus recruitment and interview suites",
                  "Physical library of technical reference books",
                  "Uninterrupted backup power and high speed WiFi",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-surface-subtle border border-line text-sm text-neutral-800">
                    <CheckCircleIcon className="w-4 h-4 text-brand-primary flex-shrink-0" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Local Study Hubs */}
            <div className="p-8 rounded-2xl bg-surface-light border border-line shadow-sm">
              <h3 className="heading-3 text-brand-navy mb-4">Study hubs and branch facilities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.hubs.map((hub) => (
                  <div key={hub} className="p-4 rounded-xl bg-brand-tint border border-brand-navy/10">
                    <div className="flex items-center gap-2 text-brand-navy font-bold text-sm mb-1">
                      <MapPinIcon className="w-4 h-4 text-brand-primary" />
                      <span>{hub}</span>
                    </div>
                    <p className="caption-2 text-neutral-600">
                      Open daily 8:00 AM to 9:00 PM for enrolled learners and alumni.
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Available Tracks */}
            <div className="p-8 rounded-2xl bg-surface-light border border-line shadow-sm">
              <h3 className="heading-3 text-brand-navy mb-2">Programs offered at this center</h3>
              <p className="body-3 text-neutral-600 mb-6">
                All 22 short programs and Manipur International University B.Voc degree tracks are available via hybrid or online cohorts in {data.name}.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-line bg-surface-subtle">
                  <span className="caption-3 uppercase text-brand-primary font-bold">Development</span>
                  <p className="body-2 font-bold text-brand-navy mt-1">Full Stack Web Dev</p>
                  <p className="caption-2 text-neutral-500 mt-1">6 months • From ₹7,999</p>
                </div>
                <div className="p-4 rounded-xl border border-line bg-surface-subtle">
                  <span className="caption-3 uppercase text-brand-primary font-bold">Data & AI</span>
                  <p className="body-2 font-bold text-brand-navy mt-1">Data Science</p>
                  <p className="caption-2 text-neutral-500 mt-1">4 months • From ₹6,999</p>
                </div>
                <div className="p-4 rounded-xl border border-line bg-surface-subtle">
                  <span className="caption-3 uppercase text-brand-primary font-bold">Degree</span>
                  <p className="body-2 font-bold text-brand-navy mt-1">B.Voc Degree (MIU)</p>
                  <p className="caption-2 text-neutral-500 mt-1">3 years • UGC Recognised</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Location Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm">
              <h4 className="caption-2 uppercase text-neutral-500 font-bold tracking-wider mb-4">
                Center contact details
              </h4>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="caption-3 text-neutral-500 uppercase font-semibold">Address</span>
                    <p className="body-3 text-neutral-800 font-medium leading-relaxed mt-0.5">
                      {data.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <PhoneIcon className="w-5 h-5 text-brand-primary flex-shrink-0" />
                  <div>
                    <span className="caption-3 text-neutral-500 uppercase font-semibold">Phone support</span>
                    <p className="body-3 text-neutral-800 font-semibold mt-0.5">+91 9646362327</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MailIcon className="w-5 h-5 text-brand-primary flex-shrink-0" />
                  <div>
                    <span className="caption-3 text-neutral-500 uppercase font-semibold">Email</span>
                    <p className="body-3 text-neutral-800 font-semibold mt-0.5">support@learnerstrack.com</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-line">
                <Link
                  href="/book-demo"
                  className="btn-sun w-full py-3.5 text-center font-bold text-sm block"
                >
                  Book a free demo class
                </Link>
                <p className="caption-3 text-neutral-500 text-center mt-2">
                  Attend in person in {data.name} or join online.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
