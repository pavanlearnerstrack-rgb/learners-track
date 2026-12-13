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
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto space-y-4">
          <nav className="flex items-center gap-2 text-xs text-[#596579]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">About</span>
          </nav>
          <EyebrowTag>Institutional overview</EyebrowTag>
          <h1 className="heading-1 text-[#101B35] max-w-3xl">
            About Learners Track
          </h1>
          <p className="body-2 text-[#596579] max-w-2xl">
            Future ready career training institute providing live mentor led education and UGC recognised vocational degree partnerships with Manipur International University.
          </p>
        </div>
      </header>

      <section className="py-14 sm:py-16 px-4 sm:px-6 max-w-[1200px] mx-auto w-full space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5] block">
              Our mission
            </span>
            <h2 className="heading-3 text-[#101B35]">
              Bridging academic theory with industry requirements
            </h2>
            <p className="body-3 text-[#596579]">
              Learners Track was founded to solve the employability gap facing students and graduates. We replace passive rote learning with live interactive cohorts, production grade capstone projects, and direct hiring partner connections.
            </p>
            <div className="pt-2 space-y-2.5 text-sm text-[#101B35] font-medium">
              <div className="flex items-center gap-2.5">
                <CheckCircle size={18} weight="fill" className="text-[#0F6E4E] shrink-0" />
                <span>200+ active hiring company partnerships</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle size={18} weight="fill" className="text-[#0F6E4E] shrink-0" />
                <span>85% career transition success</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle size={18} weight="fill" className="text-[#0F6E4E] shrink-0" />
                <span>4.9/5 satisfaction rating from 1,000+ students</span>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/courses"
                className="btn-primary min-h-[44px] px-5 py-2.5 text-xs font-semibold inline-flex items-center gap-2"
              >
                <span>Explore all 47 programs</span>
                <ArrowRight size={14} weight="bold" />
              </Link>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] w-full border border-[#E6EAF1] bg-white shadow-sm">
            <Image
              src="/img/site/hero-classroom.webp"
              alt="Learners Track campus classroom"
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5] block mb-2">
            Global presence
          </span>
          <h2 className="heading-3 text-[#101B35] mb-8">Our corporate offices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="editorial-card p-8 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5] block">
                India Headquarters (LT Supercom India Pvt Ltd)
              </span>
              <h3 className="title-2 text-[#101B35]">Banjara Hills Campus</h3>
              <p className="body-4 text-[#596579]">
                Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Road No. 3, VST Colony, Banjara Hills, Hyderabad 500082
              </p>
              <div className="text-xs text-[#101B35] space-y-1 pt-3 border-t border-[#E6EAF1]">
                <div>
                  <strong>Telephone:</strong>{" "}
                  <a href="tel:+919646362327" className="text-[#2855C5] hover:underline tabular-nums">
                    +91 9646362327
                  </a>
                </div>
                <div>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:support@learnerstrack.com" className="text-[#2855C5] hover:underline">
                    support@learnerstrack.com
                  </a>
                </div>
              </div>
            </div>

            <div className="editorial-card p-8 space-y-3">
              <span className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#2855C5] block">
                International Presence
              </span>
              <h3 className="title-2 text-[#101B35]">United States Office</h3>
              <p className="body-4 text-[#596579]">
                231 Hackensack Plank Road, Weehawken, New Jersey 07086, USA
              </p>
              <div className="text-xs text-[#101B35] space-y-1 pt-3 border-t border-[#E6EAF1]">
                <div>
                  <strong>Telephone:</strong>{" "}
                  <a href="tel:+15184164622" className="text-[#2855C5] hover:underline tabular-nums">
                    +1 518-416-4622
                  </a>
                </div>
                <div>
                  <strong>Inquiries:</strong>{" "}
                  <a href="mailto:support@learnerstrack.com" className="text-[#2855C5] hover:underline">
                    support@learnerstrack.com
                  </a>
                </div>
                <div>
                  <strong>Operating entity:</strong> LT Supercom India Pvt Ltd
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
