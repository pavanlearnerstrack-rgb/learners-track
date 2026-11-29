"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const rawText = "We do not just train. We place. We do not just teach. We build careers.";
const wordsList = rawText.split(" ");

function WordItem({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: any;
}) {
  const opacity = useTransform(progress, range, [0.28, 1]);
  const isKeyWord =
    word === "place." || word === "careers." || word === "train." || word === "teach.";

  return (
    <span className="inline-block my-1 mr-3 sm:mr-4">
      <motion.span
        style={{ opacity }}
        className={`inline font-bold tracking-tight transition-colors ${
          isKeyWord ? "text-[#FFD400]" : "text-white"
        }`}
      >
        {word}
      </motion.span>
      {/* Explicit space between words */}
      {" "}
    </span>
  );
}

export default function TaglineReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  return (
    <section
      ref={containerRef}
      aria-label="Learners Track institutional commitment"
      className="py-24 sm:py-32 px-4 sm:px-6 bg-[#0A1540] border-y border-[#1C2B72] text-white relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Category Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#111C4E] border border-[#1C2B72] mb-8">
          <span className="w-2 h-2 rounded-full bg-[#FFD400]" />
          <span className="caption-3 uppercase tracking-wider text-[#FFD400] font-bold">
            Institutional conviction
          </span>
        </div>

        {/* Word by word scroll progressive lighting headline */}
        <h2 className="heading-2 sm:heading-1 max-w-[840px] leading-tight sm:leading-snug text-balance">
          {wordsList.map((word, index) => {
            const start = index / wordsList.length;
            const end = start + 1 / wordsList.length;
            return (
              <WordItem
                key={`${word}-${index}`}
                word={word}
                range={[start, end]}
                progress={scrollYProgress}
              />
            );
          })}
        </h2>

        {/* Supporting context without hyphens */}
        <p className="body-3 text-[#A8B3D6] max-w-[620px] mt-8 text-pretty">
          Every curriculum hour is calibrated for real workplace hiring requirements in Hyderabad, across India, and with international partners.
        </p>
      </div>
    </section>
  );
}
