"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const rawText = "We do not just train. We place. We do not just teach. We build careers.";
const words = rawText.split(" ");

function Word({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: any;
}) {
  const opacity = useTransform(progress, range, [0.3, 1]);
  const isKeyPlacementWord =
    word === "place." || word === "careers." || word === "train." || word === "teach.";

  return (
    <span className="inline-block mr-3 sm:mr-4 my-1">
      <motion.span
        style={{ opacity }}
        className={`inline-block font-bold tracking-tight transition-colors ${
          isKeyPlacementWord ? "text-white" : "text-neutral-300"
        }`}
      >
        {word}
      </motion.span>
    </span>
  );
}

export default function TaglineReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.4"],
  });

  return (
    <section
      ref={containerRef}
      aria-label="Learners Track commitment"
      className="py-24 sm:py-32 px-4 sm:px-6 bg-[#000000] border-b border-[#272727] relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] mb-8">
          <span className="w-2 h-2 rounded-full bg-brand-cyan" />
          <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium">
            Institutional conviction
          </span>
        </div>

        {/* Word by word scroll progressive lighting headline */}
        <h2 className="heading-2 sm:heading-1 max-w-[820px] leading-tight sm:leading-snug text-balance">
          {words.map((word, index) => {
            const start = index / words.length;
            const end = start + 1 / words.length;
            return (
              <Word
                key={`${word}-${index}`}
                word={word}
                range={[start, end]}
                progress={scrollYProgress}
              />
            );
          })}
        </h2>

        {/* Supporting context */}
        <p className="body-3 text-neutral-400 max-w-[620px] mt-8 text-pretty">
          Every curriculum hour is calibrated for hiring requirements in Hyderabad, across India, and with international partners.
        </p>
      </div>
    </section>
  );
}
