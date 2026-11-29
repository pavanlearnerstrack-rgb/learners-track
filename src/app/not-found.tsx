import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#000000] text-neutral-100 flex flex-col justify-between">
      <Navbar />
      <div className="max-w-md mx-auto py-28 px-4 text-center">
        <span className="text-6xl font-bold font-mono text-brand-cyan block mb-4">404</span>
        <h1 className="heading-3 text-white mb-3">Page not found</h1>
        <p className="body-4 text-neutral-400 mb-8">
          The requested curriculum path or resource is unavailable or has been relocated.
        </p>
        <Link
          href="/"
          className="button-md bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl shadow-lg font-medium inline-block"
        >
          Return to home page
        </Link>
      </div>
      <Footer />
    </main>
  );
}
