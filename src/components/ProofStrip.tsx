"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

const alumniLogos = [
  { name: "Meta", src: "/img/logos/meta-logo.webp" },
  { name: "Google", src: "/img/logos/google-logo.webp" },
  { name: "TCS", src: "/img/logos/tcs-logo.webp" },
  { name: "Infosys", src: "/img/logos/infosys-logo.webp" },
  { name: "IBM", src: "/img/logos/ibm-logo.webp" },
  { name: "Amazon", src: "/img/logos/amazon-logo.webp" },
  { name: "Wipro", src: "/img/logos/wipro-logo.webp" },
  { name: "Cisco", src: "/img/logos/cisco-logo.webp" },
];

const hiringPartners = [
  "Dream Space",
  "Fest Go",
  "HM",
  "LT Supercom",
  "Oodkind",
  "Sofzenix",
  "Vastu Neenv",
  "Vault Sphere",
  "Konis",
  "MBCC",
  "Richwaves",
  "Seeko Biotics",
  "Technopoints",
  "Worldwide",
];

export default function ProofStrip() {
  const [velocityMultiplier, setVelocityMultiplier] = useState(1);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const currentTime = Date.now();
      const deltaY = Math.abs(currentScrollY - lastScrollY.current);
      const deltaTime = Math.max(1, currentTime - lastTime.current);
      const velocity = deltaY / deltaTime; // pixels per ms

      const boost = Math.min(3.5, 1 + velocity * 1.8);
      setVelocityMultiplier(boost);

      lastScrollY.current = currentScrollY;
      lastTime.current = currentTime;

      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setVelocityMultiplier(1);
      }, 150);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  const dupAlumni = [...alumniLogos, ...alumniLogos, ...alumniLogos];
  const dupPartners = [...hiringPartners, ...hiringPartners, ...hiringPartners];

  const durationRow1 = `${32 / velocityMultiplier}s`;
  const durationRow2 = `${38 / velocityMultiplier}s`;

  return (
    <section
      aria-label="Alumni employment companies"
      className="py-14 bg-surface-subtle border-b border-line overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 text-center">
        <p className="caption-2 uppercase tracking-widest text-neutral-500 font-bold">
          Our alumni work at leading technology and enterprise organisations
        </p>
      </div>

      {/* Row 1: Alumni Logos Moving Left */}
      <div className="relative w-full overflow-hidden marquee-container mb-6">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-surface-subtle to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-surface-subtle to-transparent" />

        <div
          className="animate-marquee flex items-center gap-12 sm:gap-16"
          style={{ animationDuration: durationRow1 }}
        >
          {dupAlumni.map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex items-center justify-center opacity-85 hover:opacity-100 transition-opacity duration-200 shrink-0 h-10 w-28 filter grayscale hover:grayscale-0"
            >
              <Image
                src={logo.src}
                alt={`${logo.name} alumni employer logo`}
                width={110}
                height={32}
                className="max-h-7 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: 14 Hiring Partner Pills Moving Right */}
      <div className="relative w-full overflow-hidden marquee-container">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-r from-surface-subtle to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-24 z-10 bg-gradient-to-l from-surface-subtle to-transparent" />

        <div
          className="animate-marquee-reverse flex items-center gap-4 sm:gap-6"
          style={{ animationDuration: durationRow2 }}
        >
          {dupPartners.map((partner, index) => (
            <span
              key={`${partner}-${index}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-light border border-line text-xs font-semibold text-neutral-700 shadow-sm shrink-0 hover:border-brand-primary/40 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
              <span>{partner}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
