import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      <section className="bg-[#0A1540] text-white py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Privacy policy</span>
          </nav>
          <h1 className="heading-2 hero-text-gradient">Privacy policy</h1>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-4xl mx-auto w-full space-y-6 text-sm text-[#555F80] leading-relaxed">
        <p>
          Welcome, and thank you for your interest in LEARNERS TRACK Privacy Policy by LT SUPERCOM INDIA PVT LTD (referred to as LEARNERS TRACK, Company, we, us or our in this privacy policy). This privacy notice explains how we collect and use your personal information when you visit our company website, interact with us for various services, or provide your personal information to contact us or access our services where personal information is processed.
        </p>

        <h2 className="title-3 font-bold text-[#0A1540] pt-4">Objective of privacy notice</h2>
        <p>
          This Notice applies to personal data collected through your use of any websites managed by LEARNERS TRACK and any services provided by us, as well as through interactions with our activities on social platforms. It also covers all communications between you and the company, whether written or oral, such as email or phone.
        </p>

        <h2 className="title-3 font-bold text-[#0A1540] pt-4">Data controller</h2>
        <p>
          LEARNERS TRACK LT SUPERCOM INDIA PVT LTD is the data controller responsible for your personal data concerning the Service. For questions about this privacy Notice or to exercise your legal rights, please contact us at:
        </p>
        <p className="font-mono font-semibold text-[#0A1540]">
          Email: support@learnerstrack.com
        </p>
        <p>
          Requests or concerns will be addressed and responded to within 30 days after verifying the authenticity of the request.
        </p>
      </section>

      <Footer />
    </main>
  );
}
