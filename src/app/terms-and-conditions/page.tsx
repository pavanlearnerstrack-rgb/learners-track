import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsAndConditionsPage() {
  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      <section className="bg-[#0A1540] text-white py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Terms and conditions</span>
          </nav>
          <h1 className="heading-2 hero-text-gradient">Terms and conditions</h1>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-4xl mx-auto w-full space-y-6 text-sm text-[#555F80] leading-relaxed">
        <h2 className="title-3 font-bold text-[#0A1540]">Acknowledgment</h2>
        <p>
          These Terms and Conditions govern your use of the Service provided by LEARNERS TRACK and the contractual agreement between you and LEARNERS TRACK. These stipulations delineate the rights and responsibilities of all users concerning the use of the Service.
        </p>
        <p>
          Accessing or using the Service is contingent upon your acceptance of and adherence to these Terms and Conditions. These provisions are applicable to all visitors, users, and others who access or utilize the Service. By accessing or using the Service, you affirm your agreement to abide by these Terms and Conditions.
        </p>

        <h2 className="title-3 font-bold text-[#0A1540] pt-4">User age qualification</h2>
        <p>
          You assert that you are above the age of 18. LEARNERS TRACK does not authorize individuals under 18 years old to employ the Service without verified guardian consent. Accessing and using the Service also obligates your acceptance and compliance with LEARNERS TRACK Privacy Policy.
        </p>

        <h2 className="title-3 font-bold text-[#0A1540] pt-4">Governing law</h2>
        <p>
          The laws of India will govern these Terms and your use of the Service. Any disputes arising shall be subject to the exclusive jurisdiction of the competent courts located in Hyderabad, Telangana.
        </p>

        <h2 className="title-3 font-bold text-[#0A1540] pt-4">Contact us</h2>
        <p>
          For any queries about these Terms and Conditions, please contact us at <a href="mailto:support@learnerstrack.com" className="text-[#283B8E] font-semibold underline">support@learnerstrack.com</a> or call +91 9646362327.
        </p>
      </section>

      <Footer />
    </main>
  );
}
