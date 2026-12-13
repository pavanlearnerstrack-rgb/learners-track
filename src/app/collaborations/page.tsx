import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MOUCollaborations from "@/components/MOUCollaborations";

export const metadata = {
  title: "Academic Institutional Collaborations | Learners Track",
  description:
    "Institutional memorandums of understanding with engineering colleges and universities across India for live tech skill training and B.Voc programs.",
};

export default function CollaborationsPage() {
  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white py-12 sm:py-16 px-4 sm:px-6 border-b border-surface-dark-border">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent">Academic collaborations</span>
          </nav>
          <h1 className="heading-1 max-w-3xl">
            Institutional academic partnerships and MOUs
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            Partnering with premier universities, autonomous institutes, and engineering colleges to deliver industry certified curriculum on campus.
          </p>
        </div>
      </header>

      <div className="flex-1 bg-surface-light">
        <MOUCollaborations />
      </div>

      <Footer />
    </main>
  );
}
