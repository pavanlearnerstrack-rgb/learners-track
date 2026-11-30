import React from "react";

export default function TaglineReveal() {
  return (
    <section
      aria-label="Learners Track institutional commitment"
      className="py-20 sm:py-24 px-4 sm:px-6 bg-[#0A1540] border-y border-[#1C2B72] text-white text-center"
    >
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111C4E] border border-[#1C2B72] mb-6">
          <span className="w-2 h-2 rounded-full bg-[#FFD400]" />
          <span className="caption-3 uppercase tracking-wider text-[#FFD400] font-bold">
            Institutional conviction
          </span>
        </div>

        {/* Static full colour headline */}
        <h2 className="heading-2 sm:heading-1 max-w-[840px] leading-tight sm:leading-snug text-balance">
          We do not just train. <span className="text-[#FFD400]">We place.</span> We do not just teach. <span className="text-[#FFD400]">We build careers.</span>
        </h2>

        {/* Supporting context without hyphens */}
        <p className="body-3 text-[#A8B3D6] max-w-[620px] mt-6 leading-relaxed">
          Every curriculum hour is calibrated for real workplace hiring requirements in Hyderabad, across India, and with international partners.
        </p>
      </div>
    </section>
  );
}
