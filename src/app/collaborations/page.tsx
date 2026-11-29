import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MOUCollaborations from "@/components/MOUCollaborations";

export default function CollaborationsPage() {
  return (
    <main className="min-h-screen bg-[#000000] text-neutral-100 flex flex-col justify-between">
      <Navbar />
      <div className="pt-8">
        <MOUCollaborations />
      </div>
      <Footer />
    </main>
  );
}
