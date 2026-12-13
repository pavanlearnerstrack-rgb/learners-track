"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Quotes } from "@phosphor-icons/react";
import { realTestimonials } from "@/data/testimonials";
import { EyebrowTag } from "@/components/ui/GlassPanel";

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (realTestimonials.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % realTestimonials.length);
    }, 6500);
    return () => clearInterval(id);
  }, []);

  // Architectural requirement: render ZERO DOM nodes when no consented real quotes exist
  if (!realTestimonials || realTestimonials.length === 0) {
    return null;
  }

  const current = realTestimonials[activeIndex];

  return (
    <section
      aria-label="Learner stories"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#070D24] border-b border-white/[0.08]"
    >
      <div className="max-w-4xl mx-auto text-center space-y-6">
        <EyebrowTag>
          <Quotes size={14} weight="fill" />
          <span>Learner Reflections</span>
        </EyebrowTag>

        <blockquote className="heading-2 text-white leading-snug">
          &ldquo;{current.quote}&rdquo;
        </blockquote>

        <div className="flex items-center justify-center gap-3 pt-2">
          {current.photoSrc && (
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-white/[0.2]">
              <Image
                src={current.photoSrc}
                alt={current.studentName}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="text-left">
            <strong className="text-sm font-semibold text-white block">
              {current.studentName}
            </strong>
            <span className="text-xs text-[#94A3C4]">{current.programName}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
