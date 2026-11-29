import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <Navbar />

      <section className="bg-[#0A1540] text-white py-14 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Refund policy</span>
          </nav>
          <h1 className="heading-2 hero-text-gradient">Refund policy</h1>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 max-w-4xl mx-auto w-full prose prose-navy">
        <h2 className="title-2 font-bold text-[#0A1540] mb-4">Our refund policy for the program</h2>
        <div className="space-y-4 text-sm text-[#555F80] leading-relaxed">
          <p>
            Thank you for choosing LEARNERS TRACK for your online learning journey. Please be aware that our courses are non refundable as they involve digital content and services. Once enrolled, all purchases are considered final.
          </p>
          <p>
            We strongly advise reviewing course details thoroughly to ensure they align with your needs before making a commitment. If you have any questions or concerns about our no refund policy, please reach out to us at <a href="mailto:support@learnerstrack.com" className="text-[#283B8E] font-semibold underline">support@learnerstrack.com</a>.
          </p>
          <p>
            Our dedicated team is ready to help with any queries you may have.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
