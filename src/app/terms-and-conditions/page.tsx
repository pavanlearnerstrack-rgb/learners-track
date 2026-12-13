import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PaperPanel, EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Terms and Conditions | Learners Track",
  description: "Terms and conditions governing use of Learners Track services.",
};

export default function TermsAndConditionsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-4xl mx-auto space-y-4">
          <nav className="flex items-center gap-2 text-xs text-[#596579]" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Terms and conditions</span>
          </nav>
          <EyebrowTag>Legal notice</EyebrowTag>
          <h1 className="heading-1 text-[#101B35]">Terms and conditions</h1>
        </div>
      </header>

      <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto w-full flex-1">
        <PaperPanel className="space-y-6 text-sm text-[#596579] leading-relaxed">
          <h2 className="title-3 text-[#101B35]">Acknowledgment</h2>
          <p>
            These Terms and Conditions govern your use of the Service provided by LEARNERS TRACK and the contractual agreement between you and LEARNERS TRACK. These stipulations delineate the rights and responsibilities of all users concerning the use of the Service.
          </p>
          <p>
            Accessing or using the Service is contingent upon your acceptance of and adherence to these Terms and Conditions. These provisions are applicable to all visitors, users, and others who access or utilize the Service. By accessing or using the Service, you affirm your agreement to abide by these Terms and Conditions.
          </p>

          <h2 className="title-3 text-[#101B35] pt-4">User age qualification</h2>
          <p>
            You assert that you are above the age of 18. LEARNERS TRACK does not authorize individuals under 18 years old to employ the Service without verified guardian consent. Accessing and using the Service also obligates your acceptance and compliance with LEARNERS TRACK Privacy Policy.
          </p>

          <h2 className="title-3 text-[#101B35] pt-4">Governing law</h2>
          <p>
            The laws of India will govern these Terms and your use of the Service. Any disputes arising shall be subject to the exclusive jurisdiction of the competent courts located in Hyderabad, Telangana.
          </p>

          <h2 className="title-3 text-[#101B35] pt-4">Contact us</h2>
          <p>
            For any queries about these Terms and Conditions, please contact us at{" "}
            <a href="mailto:support@learnerstrack.com" className="text-[#2855C5] font-semibold underline">
              support@learnerstrack.com
            </a>{" "}
            or call{" "}
            <a href="tel:+919646362327" className="text-[#2855C5] font-semibold underline">
              +91 9646362327
            </a>
            .
          </p>
        </PaperPanel>
      </section>

      <Footer />
    </main>
  );
}
