import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main id="main-content" className="min-h-screen bg-[#000000] text-neutral-100 flex flex-col selection:bg-brand-accent selection:text-white">
      {/* Slim Dismissible MIU Announcement Bar */}
      <AnnouncementBar />

      {/* Floating Centred Translucent Nav */}
      <Navbar />

      {/* Hero Section */}
      <Hero />
    </main>
  );
}
