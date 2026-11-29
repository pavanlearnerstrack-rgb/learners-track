import React from "react";
import { StarIcon } from "@/components/Icons";

export default function TestimonialSlot() {
  return (
    <section aria-label="Student experience" className="py-18 px-4 sm:px-6 bg-white border-t border-[#E3E7F1]">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-1 mb-4" aria-label="5 stars rating">
          {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className="w-5 h-5 text-[#FFD400] fill-[#FFD400]" />
          ))}
        </div>

        <blockquote className="title-2 sm:title-1 text-[#0A1540] font-bold max-w-2xl mx-auto mb-6 text-balance leading-snug">
          &ldquo;{"{{testimonial}}"}&rdquo;
        </blockquote>

        <div className="flex flex-col items-center justify-center">
          <span className="title-5 text-[#0A1540] font-bold">
            {"{{student_name}}"}
          </span>
          <span className="caption-3 text-[#555F80]">
            {"{{placement_stat}}"} · Verified Alumni
          </span>
        </div>
      </div>
    </section>
  );
}
