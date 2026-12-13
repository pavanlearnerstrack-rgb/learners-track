import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ThreePathsSection from "@/components/home/ThreePathsSection";
import ProgramsTeaser from "@/components/home/ProgramsTeaser";
import TaglineReveal from "@/components/TaglineReveal";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import PlansTeaser from "@/components/home/PlansTeaser";
import BVocTeaser from "@/components/home/BVocTeaser";
import JourneyTeaser from "@/components/home/JourneyTeaser";
import CertificatesTeaser from "@/components/home/CertificatesTeaser";
import MOUCollegesTeaser from "@/components/home/MOUCollegesTeaser";
import BenefitsAndStatsSection from "@/components/home/BenefitsAndStatsSection";
import HomeBlogAndFAQSection from "@/components/home/HomeBlogAndFAQSection";
import FinalCTA from "@/components/home/FinalCTA";
import Footer from "@/components/Footer";
import FloatingHelpers from "@/components/FloatingHelpers";

export default function Home() {
  return (
    <main
      id="main-content"
      className="min-h-screen bg-white text-brand-navy flex flex-col selection:bg-brand-accent selection:text-brand-navy"
    >
      <AnnouncementBar />
      <Navbar />
      <Hero />
      <ThreePathsSection />
      <ProgramsTeaser />
      <TaglineReveal />
      <WhyChooseSection />
      <PlansTeaser />
      <BVocTeaser />
      <JourneyTeaser />
      <CertificatesTeaser />
      <MOUCollegesTeaser />
      <BenefitsAndStatsSection />
      <HomeBlogAndFAQSection />
      <FinalCTA />
      <Footer />
      <FloatingHelpers />
    </main>
  );
}
