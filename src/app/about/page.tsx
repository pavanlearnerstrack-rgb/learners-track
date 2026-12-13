import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CheckCircle, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "About Learners Track | LT Supercom India Pvt Ltd",
  description:
    "Learn about Learners Track (LT Supercom India Pvt Ltd), our Banjara Hills Hyderabad headquarters, New Jersey US office, and Manipur International University partnership.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-7xl mx-auto space-y-4 relative z-10">
          <nav className="flex items-center gap-2 text-xs text-[#9CB0DE]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">About</span>
          </nav>
          <EyebrowTag>Institutional overview</EyebrowTag>
          <h1 className="heading-1 font-semibold max-w-3xl text-balance">
            About <span className="hero-text-gradient">Learners Track</span>
          </h1>
          <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
            Future ready career training institute providing live mentor led education and UGC recognised vocational degree partnerships with Manipur International University.
          </p>
        </div>
      </header>

      <section className="py-14 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-16">
        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#38CFEA] block">
              Our mission
            </span>
            <h2 className="heading-3 text-white font-semibold">
              Bridging academic theory with industry requirements
            </h2>
            <p className="body-3 text-[#C7D4F2] prose-justify">
              Learners Track was founded to solve the employability gap facing students and graduates. We replace passive rote learning with live interactive cohorts, production grade capstone projects, and direct hiring partner connections.
            </p>
            <div className="pt-2 space-y-2.5 text-sm text-white font-medium">
              <div className="flex items-center gap-2.5">
                <CheckCircle size={18} weight="fill" className="text-[#4AE0AD] shrink-0" />
                <span>200+ active hiring company partnerships</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle size={18} weight="fill" className="text-[#4AE0AD] shrink-0" />
                <span>85% verified career transition success rate</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle size={18} weight="fill" className="text-[#4AE0AD] shrink-0" />
                <span>4.9/5 satisfaction rating from 1,000+ students</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/courses"
                className="btn-electric min-h-[44px] px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2 rounded-xl"
              >
                <span>Explore all 47 programs</span>
                <ArrowRight size={14} weight="bold" />
              </Link>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] w-full border border-white/15 bg-[#070D24] shadow-2xl">
            <Image
              src="/img/site/hero-classroom.webp"
              alt="Learners Track campus classroom"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Both Office Locations */}
        <div>
          <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#38CFEA] block mb-2">
            Global presence
          </span>
          <h2 className="heading-3 text-white font-semibold mb-8">Our corporate offices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-8 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#38CFEA] block">
                India Headquarters (LT Supercom India Pvt Ltd)
              </span>
              <h3 className="title-2 font-semibold text-white">Banjara Hills Campus</h3>
              <p className="body-4 text-[#C7D4F2] prose-justify">
                Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Road No. 3, VST Colony, Banjara Hills, Hyderabad 500082
              </p>
              <div className="text-xs text-[#D9E3FA] space-y-1 pt-2 border-t border-white/10">
                <div>
                  <strong className="text-white">Telephone:</strong>{" "}
                  <a href="tel:+919646362327" className="text-[#38CFEA] hover:underline font-mono">
                    +91 9646362327
                  </a>
                </div>
                <div>
                  <strong className="text-white">Email:</strong>{" "}
                  <a href="mailto:support@learnerstrack.com" className="text-[#38CFEA] hover:underline">
                    support@learnerstrack.com
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-panel p-8 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#38CFEA] block">
                International Presence
              </span>
              <h3 className="title-2 font-semibold text-white">United States Office</h3>
              <p className="body-4 text-[#C7D4F2]">
                231 Hackensack Plank Road, Weehawken, New Jersey 07086, USA
              </p>
              <div className="text-xs text-[#D9E3FA] space-y-1 pt-2 border-t border-white/10">
                <div>
                  <strong className="text-white">Telephone:</strong>{" "}
                  <a href="tel:+15184164622" className="text-[#38CFEA] hover:underline font-mono">
                    +1 518-416-4622
                  </a>
                </div>
                <div>
                  <strong className="text-white">Inquiries:</strong>{" "}
                  <a href="mailto:support@learnerstrack.com" className="text-[#38CFEA] hover:underline">
                    support@learnerstrack.com
                  </a>
                </div>
                <div>
                  <strong className="text-white">Operating entity:</strong> LT Supercom India Pvt Ltd
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
