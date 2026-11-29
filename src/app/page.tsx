import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProofStrip from "@/components/ProofStrip";
import TaglineReveal from "@/components/TaglineReveal";
import ProgramsTeaser from "@/components/home/ProgramsTeaser";
import JourneyTeaser from "@/components/home/JourneyTeaser";
import BVocTeaser from "@/components/home/BVocTeaser";
import PlansTeaser from "@/components/home/PlansTeaser";
import TestimonialSlot from "@/components/home/TestimonialSlot";
import FAQTop4 from "@/components/home/FAQTop4";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/Footer";
import FloatingHelpers from "@/components/FloatingHelpers";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-white text-[#0A1540] flex flex-col selection:bg-[#FFD400] selection:text-[#0A1540]">
      {/* 1. Slim Dismissible MIU Announcement Bar */}
      <AnnouncementBar />

      {/* 1. Translucent Shared Navigation */}
      <Navbar />

      {/* 2. Hero Section on Deep Navy */}
      <Hero />

      {/* 3. Proof Strip: Double Marquee in Opposite Directions */}
      <ProofStrip />

      {/* 4. Tagline Reveal: Progressive Word Lighting on Navy Block */}
      <TaglineReveal />

      {/* 5. Four Card Programs Teaser */}
      <ProgramsTeaser />

      {/* 6. One Screen Learning Journey Teaser */}
      <JourneyTeaser />

      {/* 7. B.Voc Degree Story Teaser */}
      <BVocTeaser />

      {/* 8. Smart vs Advance Plans Teaser */}
      <PlansTeaser />

      {/* 9. Testimonial Slot */}
      <TestimonialSlot />

      {/* 10. Top 4 Frequently Asked Questions */}
      <FAQTop4 />

      {/* 11. Final Call to Action */}
      <FinalCTA />

      {/* 12. Comprehensive Footer */}
      <Footer />

      {/* Floating Helpers */}
      <FloatingHelpers />
    </main>
  );
}
