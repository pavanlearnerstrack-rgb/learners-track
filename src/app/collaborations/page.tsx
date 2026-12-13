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
    <main id="main-content" className="min-h-screen bg-[#040816] text-white flex flex-col justify-between">
      <Navbar />

      <header className="relative overflow-hidden pt-28 sm:pt-32 pb-14 px-4 sm:px-6 border-b border-white/10">
        <div className="ambient-glow-hero" aria-hidden="true" />
        <div className="max-w-7xl mx-auto space-y-4 relative z-10">
          <nav aria-label="Breadcrumb" className="caption-2 text-[#9CB0DE] flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors min-h-[44px] inline-flex items-center">
              Home
            </Link>
            <span>/</span>
            <span className="text-[#38CFEA] font-semibold">Academic collaborations</span>
          </nav>
          <EyebrowTag>University &amp; College Network</EyebrowTag>
          <h1 className="heading-1 font-semibold max-w-3xl text-balance">
            Institutional academic <span className="hero-text-gradient">partnerships and MOUs</span>
          </h1>
          <p className="body-2 text-[#C7D4F2] max-w-2xl prose-justify">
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
