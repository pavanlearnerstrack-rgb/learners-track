import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MapPin, Clock, CheckCircle, ArrowRight, PhoneCall } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";
import MobileStickyBar from "@/components/MobileStickyBar";
import { programs, shortCourseImages } from "@/lib/programs";
import { getCourseDetailBySlug } from "@/content/programs";
import { safeJsonLd } from "@/lib/safeJsonLd";
import { EyebrowTag } from "@/components/ui/GlassPanel";

interface Props {
  params: Promise<{ course: string }>;
}

export function generateStaticParams() {
  return programs.map((p) => ({ course: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course } = await params;
  const program = programs.find((p) => p.slug === course);
  if (!program) return { title: "Course Not Found | Learners Track Hyderabad" };
  return {
    title: `${program.name} Training in Hyderabad (${program.duration}) | Learners Track`,
    description: `Learn ${program.name} in Hyderabad with live mentor led classes, Banjara Hills counselling, 1 year LMS access, and placement support. Smart ${program.smartFee} / Advance ${program.advanceFee}.`,
  };
}

export default async function HyderabadCoursePage({ params }: Props) {
  const { course } = await params;
  const program = programs.find((p) => p.slug === course);
  if (!program) notFound();

  const detail = getCourseDetailBySlug(program.slug);
  const courseImage = shortCourseImages[program.slug] || "/img/courses/fullstackdev-course.webp";
  const otherCourses = programs.filter((p) => p.slug !== program.slug && p.track === program.track).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${program.name} in Hyderabad`,
    description: detail?.oneSentenceOutcome || program.description,
    provider: {
      "@type": "EducationalOrganization",
      name: "Learners Track",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Rd Number 3, VST Colony, Banjara Hills",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        postalCode: "500082",
        addressCountry: "IN",
      },
    },
  };

  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between pb-20 md:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(jsonLd) }}
      />

      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-5">
            <nav aria-label="Breadcrumb" className="text-xs text-[#9CB0DE] flex flex-wrap items-center gap-2">
              <Link href="/" className="hover:text-white min-h-[44px] inline-flex items-center">
                Home
              </Link>
              <span>/</span>
              <Link href="/locations" className="hover:text-white min-h-[44px] inline-flex items-center">
                Locations
              </Link>
              <span>/</span>
              <Link href="/locations/hyderabad" className="hover:text-white min-h-[44px] inline-flex items-center">
                Hyderabad
              </Link>
              <span>/</span>
              <span className="text-[#38CFEA] font-semibold">{program.name}</span>
            </nav>

            <EyebrowTag>
              <MapPin size={14} weight="bold" className="mr-1.5" />
              <span>Banjara Hills, Hyderabad · {program.track} Track</span>
            </EyebrowTag>

            <h1 className="heading-1 font-semibold text-balance">
              {program.name} <span className="hero-text-gradient">course in Hyderabad</span>
            </h1>

            <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
              {detail?.oneSentenceOutcome || program.description} Supported directly from our Hyderabad headquarters in Banjara Hills with live interactive mentor cohorts, 1 year LMS access, and placement assistance.
            </p>

            <div className="flex flex-wrap gap-3 text-xs text-white tabular-nums">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-card">
                <Clock size={14} weight="bold" className="text-[#38CFEA]" />
                <span>{program.duration} · {program.liveHours}</span>
              </span>
              <span className="px-3.5 py-2 rounded-xl glass-card font-mono font-semibold text-[#38CFEA]">
                Smart {program.smartFee} · Advance {program.advanceFee}
              </span>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/book-demo?course=${encodeURIComponent(program.slug)}`}
                className="btn-electric min-h-[48px] px-5 py-3 text-xs font-semibold inline-flex items-center gap-2 rounded-xl"
              >
                <span>Book free Hyderabad demo</span>
                <ArrowRight size={14} weight="bold" />
              </Link>
              <Link
                href={`/courses/${program.slug}`}
                className="btn-glass min-h-[48px] px-5 py-3 text-xs font-semibold inline-flex items-center gap-2 rounded-xl"
              >
                <span>View full curriculum ({detail?.curriculum.length || 6} modules)</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 bg-[#070D24] shadow-2xl">
              <Image
                src={courseImage}
                alt={`${program.name} in Hyderabad`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <div className="glass-panel p-6 sm:p-8 space-y-4">
            <h2 className="heading-3 text-white font-semibold">What Hyderabad learners master in {program.name}</h2>
            <p className="body-3 text-[#C7D4F2] prose-justify">
              Designed for students, fresh graduates, and working professionals across Hyderabad (Banjara Hills, Hitech City, Madhapur, Gachibowli, and Secunderabad) who want live mentor led instruction rather than passive pre recorded playlists.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {program.tools.map((t) => (
                <span key={t} className="px-3 py-1 rounded-lg bg-white/[0.06] border border-white/12 text-xs font-mono font-semibold text-[#D9E3FA]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="title-3 font-semibold text-white">Key career outcomes</h3>
            <ul className="space-y-2.5">
              {(detail?.outcomes || []).slice(0, 5).map((o, idx) => (
                <li key={idx} className="glass-card flex items-start gap-2.5 p-4 text-xs sm:text-sm text-[#D9E3FA]">
                  <CheckCircle size={17} weight="fill" className="text-[#4AE0AD] shrink-0 mt-0.5" />
                  <span className="prose-justify">{o}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-panel p-6 space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38CFEA] block">
              Hyderabad Academic Office
            </span>
            <p className="text-sm font-semibold text-white">
              Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Rd Number 3, VST Colony, Banjara Hills, Hyderabad 500082
            </p>
            <a href="tel:+919646362327" className="text-xs font-mono font-semibold text-[#38CFEA] hover:text-white inline-flex items-center gap-1.5 pt-1 min-h-[44px]">
              <PhoneCall size={14} weight="bold" />
              <span>+91 9646362327</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <ProgramEnquiryForm
            defaultProgramSlug={program.slug}
            source="course-enquiry"
            heading={`Enquire for ${program.name} in Hyderabad`}
            subheading="Confirm demo slots (11:00, 15:00, 18:00, 20:00 IST) or request Smart & Advance fee guidance."
          />

          {otherCourses.length > 0 && (
            <div className="glass-panel p-5 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38CFEA]">
                Other {program.track} courses in Hyderabad
              </h3>
              <div className="space-y-2">
                {otherCourses.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/locations/hyderabad/${c.slug}`}
                    className="flex items-center justify-between p-3 rounded-xl bg-white/[0.04] border border-white/12 hover:border-[#38CFEA]/45 text-xs font-semibold text-white min-h-[44px]"
                  >
                    <span>{c.name}</span>
                    <span className="font-mono text-[#38CFEA] tabular-nums">{c.smartFee}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <MobileStickyBar
        title={`${program.name} (Hyderabad)`}
        priceLabel={`Smart ${program.smartFee} · Advance ${program.advanceFee}`}
        ctaLabel="Book free demo"
        ctaHref={`/book-demo?course=${encodeURIComponent(program.slug)}`}
      />

      <Footer />
    </main>
  );
}
