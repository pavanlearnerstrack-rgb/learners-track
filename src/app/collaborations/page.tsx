import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MOUCollaborations from "@/components/MOUCollaborations";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export const metadata: Metadata = {
  title: "Academic Institutional Collaborations | Learners Track",
  description:
    "Institutional memorandums of understanding with engineering colleges and universities across India for live tech skill training and B.Voc programs.",
};

export default function CollaborationsPage() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />

      <header className="bg-white py-12 sm:py-16 px-4 sm:px-6 border-b border-[#E6EAF1]">
        <div className="max-w-[1200px] mx-auto space-y-4">
          <nav aria-label="Breadcrumb" className="caption-2 text-[#596579] flex items-center gap-2">
            <Link href="/" className="hover:text-[#101B35]">Home</Link>
            <span>/</span>
            <span className="text-[#2855C5] font-semibold">Academic collaborations</span>
          </nav>
          <EyebrowTag>University &amp; College Network</EyebrowTag>
          <h1 className="heading-1 text-[#101B35] max-w-3xl">
            Institutional academic partnerships and MOUs
          </h1>
          <p className="body-2 text-[#596579] max-w-2xl">
            Partnering with premier universities, autonomous institutes, and engineering colleges to deliver industry certified curriculum on campus.
          </p>
        </div>
      </header>

      <div className="flex-1">
        <MOUCollaborations />
      </div>

      <Footer />
    </main>
  );
}
