import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ThreePathsSection from "@/components/home/ThreePathsSection";
import TrackShowcaseSection from "@/components/home/TrackShowcaseSection";
import FeaturedProgramsSection from "@/components/home/FeaturedProgramsSection";
import StatsBandSection from "@/components/home/StatsBandSection";
import UniversityPartnershipSection from "@/components/home/UniversityPartnershipSection";
import JourneyTeaser from "@/components/home/JourneyTeaser";
import PlansTeaser from "@/components/home/PlansTeaser";
import CertificatesTeaser from "@/components/home/CertificatesTeaser";
import MOUCollegesTeaser from "@/components/home/MOUCollegesTeaser";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import HomeBlogAndFAQSection from "@/components/home/HomeBlogAndFAQSection";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/Footer";
import FloatingHelpers from "@/components/FloatingHelpers";

export default function Home() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-[#040816] text-white flex flex-col selection:bg-[#2F6BFF] selection:text-white"
    >
      <Navbar />
      <Hero />
      <ThreePathsSection />
      <TrackShowcaseSection />
      <FeaturedProgramsSection />
      <StatsBandSection />
      <UniversityPartnershipSection />
      <JourneyTeaser />
      <PlansTeaser />
      <CertificatesTeaser />
      <MOUCollegesTeaser />
      <TestimonialsSection />
      <HomeBlogAndFAQSection />
      <FinalCTA />
      <Footer />
      <FloatingHelpers />
    </main>
  );
}
