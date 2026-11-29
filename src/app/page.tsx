import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProofStrip from "@/components/ProofStrip";
import TaglineReveal from "@/components/TaglineReveal";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-[#000000] text-neutral-100 flex flex-col selection:bg-brand-accent selection:text-white">
      {/* 1. Slim Dismissible MIU Announcement Bar */}
      <AnnouncementBar />

      {/* 1. Floating Centred Translucent Nav */}
      <Navbar />

      {/* 2. Hero Section */}
      <Hero />

      {/* 3. Proof Strip: Alumni Logo Marquee */}
      <ProofStrip />

      {/* 4. Tagline Reveal: Progressive Word Lighting */}
      <TaglineReveal />
    </main>
  );
}
