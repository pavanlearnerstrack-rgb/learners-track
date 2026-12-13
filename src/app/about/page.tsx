import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircleIcon, GraduationCapIcon } from "@/components/Icons";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      <section className="bg-[#0A1540] text-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">About</span>
          </nav>
          <span className="caption-3 uppercase font-bold text-[#FFD400] tracking-wider block mb-2">
            Institutional overview
          </span>
          <h1 className="heading-1 hero-text-gradient mb-4">
            About Learners Track
          </h1>
          <p className="body-2 text-[#E6E9F5] max-w-2xl text-pretty">
            Future ready career training institute providing live mentor led education and UGC recognised vocational degree partnerships with Manipur International University.
          </p>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full space-y-16">
        {/* Mission and Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="caption-4 uppercase font-bold text-[#283B8E]">Our mission</span>
            <h2 className="heading-3 text-[#0A1540]">Bridging academic theory with industry requirements</h2>
            <p className="body-3 text-[#555F80] text-pretty">
              Learners Track was founded to solve the employability gap facing students and graduates. We replace passive rote learning with live interactive cohorts, production grade capstone projects, and direct hiring partner connections.
            </p>
            <div className="pt-2 space-y-2 text-sm text-[#0A1540] font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-[#0F7B57]" />
                <span>200+ active hiring company partnerships</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-[#0F7B57]" />
                <span>85% verified career transition success rate</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircleIcon className="w-4 h-4 text-[#0F7B57]" />
                <span>4.9/5 satisfaction rating from 1,000+ students</span>
              </div>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] w-full border border-[#E3E7F1] shadow-xl">
            <Image
              src="/img/site/hero-classroom.webp"
              alt="Learners Track campus classroom"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Both Office Locations */}
        <div>
          <h2 className="heading-3 text-[#0A1540] mb-8">Our corporate offices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1]">
              <span className="caption-4 uppercase font-bold text-[#283B8E] block mb-2">India Headquarters (LT Supercom India Pvt Ltd)</span>
              <h3 className="title-2 font-bold text-[#0A1540] mb-2">Banjara Hills Campus</h3>
              <p className="body-4 text-[#555F80] mb-4">
                Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Road No. 3, VST Colony, Banjara Hills, Hyderabad 500082
              </p>
              <div className="text-xs text-[#0A1540] space-y-1">
                <div><strong>Telephone:</strong> +91 9646362327</div>
                <div><strong>Email:</strong> support@learnerstrack.com</div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1]">
              <span className="caption-4 uppercase font-bold text-[#283B8E] block mb-2">International Presence</span>
              <h3 className="title-2 font-bold text-[#0A1540] mb-2">United States Office</h3>
              <p className="body-4 text-[#555F80] mb-4">
                231 Hackensack Plank Road, Weehawken, New Jersey 07086, USA
              </p>
              <div className="text-xs text-[#0A1540] space-y-1">
                <div><strong>Telephone:</strong> +1 518-416-4622</div>
                <div><strong>Inquiries:</strong> support@learnerstrack.com</div>
                <div><strong>Operating entity:</strong> LT Supercom India Pvt Ltd</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
