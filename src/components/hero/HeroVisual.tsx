"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const GlobeCanvas = dynamic(() => import("@/components/hero/GlobeCanvas"), {
  ssr: false,
  loading: () => null,
});

const orbitChips = [
  { label: "Data and AI", pos: "top-5 left-2 sm:left-4", dot: "#38CFEA" },
  { label: "Cloud", pos: "top-14 right-2 sm:right-6", dot: "#2F6BFF" },
  { label: "Cyber Security", pos: "top-1/2 -translate-y-1/2 left-0 sm:-left-2", dot: "#10B981" },
  { label: "IoT", pos: "bottom-24 right-1 sm:right-4", dot: "#82A6FF" },
  { label: "Full Stack", pos: "bottom-8 left-4 sm:left-10", dot: "#2F6BFF" },
  { label: "UGC recognised with MIU", pos: "bottom-4 right-4 sm:right-8", dot: "#FFDD00" },
];

export default function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [enable3D, setEnable3D] = useState(false);
  const [inView, setInView] = useState(true);
  const [canvasReady, setCanvasReady] = useState(false);

  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const navConn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(navConn?.saveData);

    let hasWebGL = false;
    try {
      const probe = document.createElement("canvas");
      hasWebGL = Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
    } catch {
      hasWebGL = false;
    }

    if (isDesktop && !reduced && !saveData && hasWebGL) {
      setEnable3D(true);
    }
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-square max-w-[460px] mx-auto flex items-center justify-center"
    >
      {/* Subtle Blue Radial Atmosphere behind the Globe */}
      <div
        aria-hidden="true"
        className="absolute inset-8 rounded-full bg-[radial-gradient(circle,rgba(47,107,255,0.22)_0%,rgba(56,207,234,0.08)_45%,transparent_72%)] pointer-events-none"
      />

      {/* Pre-rendered WebP Poster (immediate first paint & fallback on <768px / reduced motion / no WebGL) */}
      <div
        className={`absolute inset-4 transition-opacity duration-500 ${
          enable3D && canvasReady ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <Image
          src="/img/posters/hero-globe-poster.webp"
          alt="Learners Track global network connecting Hyderabad India and Weehawken New Jersey"
          fill
          priority
          sizes="(max-width: 768px) 320px, 440px"
          className="object-contain"
        />
      </div>

      {/* Live WebGL Globe (mounts only while Hero is in view to guarantee <=1 active canvas on page) */}
      {enable3D && inView && (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            canvasReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <GlobeCanvas inView={inView} onReady={() => setCanvasReady(true)} />
        </div>
      )}

      {/* Floating Glass Chips at Depth (crisp HTML layer) */}
      {orbitChips.map((chip) => (
        <div
          key={chip.label}
          className={`absolute ${chip.pos} px-3 py-1.5 rounded-full bg-[#070D24]/80 backdrop-blur-md border border-white/[0.14] shadow-lg inline-flex items-center gap-2 pointer-events-none`}
        >
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: chip.dot }}
          />
          <span className="text-[11px] font-medium text-[#F8FAFC] whitespace-nowrap">
            {chip.label}
          </span>
        </div>
      ))}
    </div>
  );
}
