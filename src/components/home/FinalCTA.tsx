import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

export default function FinalCTA() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-[#0A1540] text-white border-t border-[#1C2B72]">
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <span className="caption-3 uppercase font-bold text-[#FFD400] tracking-wider block">
          Take the first step
        </span>
        <h2 className="heading-2 hero-text-gradient max-w-xl mx-auto">
          Start your career transition today
        </h2>
        <p className="body-3 text-[#E6E9F5] max-w-lg mx-auto text-pretty">
          Book a free 45 minute live demo class with a mentor. No prior commitment required.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/book-demo"
            className="button-lg btn-sun"
          >
            Book a free demo class
          </Link>
          <Link
            href="/courses"
            className="button-lg bg-transparent hover:bg-white/10 text-white border border-white/20 transition-all font-semibold"
          >
            Explore all programs
          </Link>
        </div>

        <p className="caption-4 text-[#A8B3D6] pt-2">
          Slots available at 11:00, 15:00, 18:00, and 20:00 IST. Immediate confirmation via WhatsApp.
        </p>
      </div>
    </section>
  );
}
