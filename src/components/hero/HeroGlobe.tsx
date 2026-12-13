"use client";

import React, { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";
import { useReducedMotion } from "motion/react";

const chips = [
  { label: "Data & AI", className: "top-6 left-2 sm:left-4" },
  { label: "Full Stack", className: "top-16 right-0 sm:right-2" },
  { label: "Cloud & AWS", className: "bottom-20 left-0 sm:left-2" },
  { label: "Cyber Security", className: "bottom-8 right-2 sm:right-6" },
];

export default function HeroGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let phi = 1.25;
    let width = container.offsetWidth || 460;
    let isVisible = true;
    let rafId = 0;
    let globe: ReturnType<typeof createGlobe> | null = null;

    const onResize = () => {
      if (containerRef.current) {
        width = containerRef.current.offsetWidth || 460;
      }
    };
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 1.5),
        width: width * 2,
        height: width * 2,
        phi: 1.25,
        theta: 0.24,
        dark: 1,
        diffuse: 1.35,
        mapSamples: 14000,
        mapBrightness: 5.5,
        baseColor: [0.07, 0.14, 0.34],
        markerColor: [0.22, 0.81, 0.92],
        glowColor: [0.16, 0.36, 0.88],
        markers: [
          { location: [17.385, 78.4867], size: 0.08 },
          { location: [40.769, -74.020], size: 0.06 },
        ],
        arcs: [
          {
            from: [17.385, 78.4867],
            to: [40.769, -74.020],
            color: [0.22, 0.81, 0.92],
          },
        ],
        arcWidth: 0.8,
        arcHeight: 0.35,
      });

      const animate = () => {
        if (!prefersReducedMotion && isVisible && globe) {
          phi += 0.0028;
          globe.update({ phi, width: width * 2, height: width * 2 });
        }
        rafId = requestAnimationFrame(animate);
      };
      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    } catch {
      setWebglFailed(true);
    }

    return () => {
      cancelAnimationFrame(rafId);
      globe?.destroy();
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[480px] aspect-square mx-auto flex items-center justify-center"
    >
      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(47,107,255,0.28),rgba(56,207,234,0.08)_48%,transparent_72%)] pointer-events-none"
      />

      {!webglFailed ? (
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D global technology network connecting Hyderabad and New Jersey"
          className="w-full h-full relative z-10"
          style={{ contain: "layout paint size" }}
        />
      ) : (
        <div className="w-64 h-64 rounded-full border border-[#2F6BFF]/30 bg-[radial-gradient(circle_at_35%_35%,#172D6B,#070D24)] shadow-[0_0_80px_rgba(47,107,255,0.25)] relative z-10" />
      )}

      {/* Subtle Floating Technology Chips */}
      {chips.map((chip) => (
        <div
          key={chip.label}
          className={`hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0B1535]/85 backdrop-blur-md border border-white/15 text-[11px] font-medium text-[#E5ECF9] shadow-[0_8px_24px_rgba(4,8,22,0.45)] absolute z-20 ${chip.className}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#38CFEA]" />
          <span>{chip.label}</span>
        </div>
      ))}
    </div>
  );
}
