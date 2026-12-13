import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main id="main-content" className="min-h-screen bg-[#F6F8FC] text-[#101B35] flex flex-col justify-between">
      <Navbar />
      <section className="max-w-lg mx-auto py-24 px-4 text-center space-y-5">
        <span className="text-6xl font-bold text-[#2855C5] block tabular-nums">
          404
        </span>
        <h1 className="heading-2 text-[#101B35]">Page not found</h1>
        <p className="body-3 text-[#596579]">
          The requested program or resource has moved or is unavailable. Browse all 47 programs or return to the home page.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link href="/" className="btn-secondary min-h-[44px] px-5 py-3 text-xs font-semibold inline-flex items-center">
            Return to home page
          </Link>
          <Link href="/courses" className="btn-primary min-h-[44px] px-5 py-3 text-xs font-semibold inline-flex items-center">
            Browse all 47 programs
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
