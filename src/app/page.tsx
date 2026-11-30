import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import PartnersMarquee from "@/components/home/PartnersMarquee";
import TaglineReveal from "@/components/TaglineReveal";
import ProgramsTeaser from "@/components/home/ProgramsTeaser";
import JourneyTeaser from "@/components/home/JourneyTeaser";
import MOUCollegesTeaser from "@/components/home/MOUCollegesTeaser";
import CertificatesTeaser from "@/components/home/CertificatesTeaser";
import BVocTeaser from "@/components/home/BVocTeaser";
import PlansTeaser from "@/components/home/PlansTeaser";
import FAQTop4 from "@/components/home/FAQTop4";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/Footer";
import FloatingHelpers from "@/components/FloatingHelpers";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-white text-[#0A1540] flex flex-col selection:bg-[#FFD400] selection:text-[#0A1540]">
      {/* 1. Slim Dismissible MIU Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Main Navigation Shell */}
      <Navbar />

      {/* 3. Hero Section on Deep Navy */}
      <Hero />

      {/* 4. Partners We Work With - Smooth Right to Left Scrolling Ticker with Small Icons */}
      <PartnersMarquee />

      {/* 5. Tagline: Static Full Colour Commitment Text */}
      <TaglineReveal />

      {/* 6. Four Card Programs Teaser */}
      <ProgramsTeaser />

      {/* 7. Four Step Learning Journey */}
      <JourneyTeaser />

      {/* 8. Institutional College MOUs & Engineering Alliances with Real Photos */}
      <MOUCollegesTeaser />

      {/* 9. Verified Certificates, Degrees & Industry Recognition */}
      <CertificatesTeaser />

      {/* 10. B.Voc Degree Story Teaser */}
      <BVocTeaser />

      {/* 11. Smart vs Advance Plans Teaser */}
      <PlansTeaser />

      {/* 12. Top 4 Frequently Asked Questions */}
      <FAQTop4 />

      {/* 13. Final Call to Action */}
      <FinalCTA />

      {/* 14. Comprehensive Footer */}
      <Footer />

      {/* Floating Action Helpers */}
      <FloatingHelpers />
    </main>
  );
}
