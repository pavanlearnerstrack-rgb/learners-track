import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProofStrip from "@/components/ProofStrip";
import TaglineReveal from "@/components/TaglineReveal";
import ProgramExplorer from "@/components/ProgramExplorer";
import LearningJourney from "@/components/LearningJourney";
import ComparisonMatrix from "@/components/ComparisonMatrix";
import BVocStory from "@/components/BVocStory";
import BenefitsBento from "@/components/BenefitsBento";
import CertificatesTrust from "@/components/CertificatesTrust";
import MOUCollaborations from "@/components/MOUCollaborations";
import AICareerAdvisorPreview from "@/components/AICareerAdvisorPreview";
import EmployerMarquee from "@/components/EmployerMarquee";
import EditorialBlog from "@/components/EditorialBlog";
import FAQAccordion from "@/components/FAQAccordion";
import CounsellingForm from "@/components/CounsellingForm";
import Footer from "@/components/Footer";
import FloatingHelpers from "@/components/FloatingHelpers";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-[#000000] text-neutral-100 flex flex-col selection:bg-brand-accent selection:text-white">
      {/* 1. Slim Dismissible MIU Announcement Bar */}
      <AnnouncementBar />

      {/* 1. Floating Centred Translucent Navigation */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Proof Strip: Alumni Logo Marquee */}
      <ProofStrip />

      {/* 4. Tagline Reveal: Progressive Word Lighting */}
      <TaglineReveal />

      {/* 5. Program Explorer: Tracks and Search Filter */}
      <ProgramExplorer />

      {/* 6. Pinned Learning Journey and Slot Picker */}
      <LearningJourney />

      {/* 7. Smart versus Advance Comparison Matrix */}
      <ComparisonMatrix />

      {/* 8. B.Voc Degree Story with Manipur International University */}
      <BVocStory />

      {/* 9. Benefits Bento Grid and Student Guarantees */}
      <BenefitsBento />

      {/* 10. Certificates, Trust, and Verification */}
      <CertificatesTrust />

      {/* 11. Institutional MOU Collaborations */}
      <MOUCollaborations />

      {/* 12. AI Career Advisor Preview Widget */}
      <AICareerAdvisorPreview />

      {/* 13. Employer Partner Logo Marquee (Reverse Flow) */}
      <EmployerMarquee />

      {/* 14. Editorial Insights and Blog */}
      <EditorialBlog />

      {/* 15. Frequently Asked Questions */}
      <FAQAccordion />

      {/* 16. Final Call to Action and Counselling Form */}
      <CounsellingForm />

      {/* 17. Comprehensive Site Footer */}
      <Footer />

      {/* Floating Helpers: Top Progress Bar & Bottom Right Launchers */}
      <FloatingHelpers />
    </main>
  );
}
