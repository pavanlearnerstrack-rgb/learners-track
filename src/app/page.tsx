import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TaglineReveal from "@/components/TaglineReveal";
import ProgramsTeaser from "@/components/home/ProgramsTeaser";
import JourneyTeaser from "@/components/home/JourneyTeaser";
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

      {/* 3. Hero Section on Deep Navy - Single Column Centered */}
      <Hero />

      {/* 4. Tagline: Static Full Colour Commitment Text */}
      <TaglineReveal />

      {/* 5. Four Card Programs Teaser */}
      <ProgramsTeaser />

      {/* 6. Four Step Learning Journey */}
      <JourneyTeaser />

      {/* 7. B.Voc Degree Story Teaser */}
      <BVocTeaser />

      {/* 8. Smart vs Advance Plans Teaser */}
      <PlansTeaser />

      {/* 9. Top 4 Frequently Asked Questions */}
      <FAQTop4 />

      {/* 10. Final Call to Action */}
      <FinalCTA />

      {/* 11. Comprehensive Footer */}
      <Footer />

      {/* Floating Action Helpers */}
      <FloatingHelpers />
    </main>
  );
}
