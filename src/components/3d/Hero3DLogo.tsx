"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { StarIcon, CheckCircleIcon, GraduationCapIcon } from "../Icons";

export default function Hero3DLogo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setRotate({
        x: -y * 24, // Tilt up/down
        y: x * 28,  // Turn left/right
      });
    };

    const handleMouseLeave = () => {
      setRotate({ x: 0, y: 0 });
      setIsHovered(false);
    };

    const handleMouseEnter = () => {
      setIsHovered(true);
    };

    const el = containerRef.current;
    if (el) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (el) {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[460px] aspect-square mx-auto flex items-center justify-center select-none"
      style={{ perspective: "1200px" }}
    >
      {/* 1. Deep Ambient Radial Aura in Brand Gold & Royal Blue */}
      <div
        aria-hidden="true"
        className="absolute inset-4 rounded-full bg-radial from-[#FFDD00]/30 via-[#283B8E]/30 to-transparent blur-3xl pointer-events-none"
      />

      {/* 2. Interactive 3D Coin & Seal Group */}
      <div
        className="relative z-10 w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] flex items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        }}
      >
        {/* Outer 3D Gold Extrusion Rim Layer 1 (Depth shadow) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-gradient-to-br from-[#FFDD00] via-[#D49800] to-[#1C2B72] shadow-[0_24px_50px_rgba(0,0,0,0.6),0_0_40px_rgba(255,221,0,0.35)]"
          style={{ transform: "translateZ(-16px)" }}
        />

        {/* Outer 3D Gold Extrusion Rim Layer 2 (Bevel rim) */}
        <div
          aria-hidden="true"
          className="absolute inset-1.5 rounded-full bg-gradient-to-tr from-[#997000] via-[#FFE855] to-[#B8860B] border-2 border-[#FFDD00]/80"
          style={{ transform: "translateZ(-8px)" }}
        />

        {/* 3D Coin Core Surface with Polished Radial Background */}
        <div
          className="relative w-[276px] h-[276px] sm:w-[324px] sm:h-[324px] rounded-full p-3 flex items-center justify-center bg-gradient-to-b from-[#FFFDF0] via-[#FFDD00] to-[#E6B800] border-4 border-[#FFF9D6] shadow-[inset_0_4px_12px_rgba(255,255,255,0.9),inset_0_-8px_16px_rgba(150,100,0,0.5)] overflow-hidden"
          style={{ transform: "translateZ(8px)" }}
        >
          {/* Subtle Specular Sheen Reflection sweep */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-transparent pointer-events-none transform -translate-x-full hover:translate-x-full transition-transform duration-1000"
          />

          {/* Official Learners Track Emblem (Seal with Royal Blue Mortarboard) */}
          <div className="relative w-full h-full rounded-full flex items-center justify-center filter drop-shadow-[0_8px_16px_rgba(10,21,64,0.35)]">
            <Image
              src="/brand/logo.png"
              alt="Learners Track 3D Official Emblem"
              fill
              priority
              sizes="(max-width: 640px) 280px, 340px"
              className="object-contain p-2"
            />
          </div>
        </div>

        {/* Orbiting Golden Halos */}
        <div
          aria-hidden="true"
          className="absolute -inset-4 rounded-full border border-[#FFDD00]/30 pointer-events-none animate-pulse"
          style={{ transform: "translateZ(2px)" }}
        />
        <div
          aria-hidden="true"
          className="absolute -inset-8 rounded-full border border-[#283B8E]/40 pointer-events-none"
          style={{ transform: "translateZ(-4px)" }}
        />
      </div>

      {/* 3. Floating Credential Chip 1: 4.9/5 Rating (Top Right) */}
      <div
        className="absolute -top-2 right-0 sm:right-2 z-20 px-4 py-2.5 rounded-2xl bg-[#0A1540]/95 border-2 border-[#FFDD00]/40 backdrop-blur-md shadow-[0_12px_24px_rgba(0,0,0,0.5)] flex items-center gap-3 transform hover:scale-105 transition-transform duration-150"
      >
        <div className="w-8 h-8 rounded-xl bg-[#FFDD00] flex items-center justify-center text-[#0A1540] shadow-sm">
          <StarIcon className="w-4 h-4 fill-[#0A1540]" />
        </div>
        <div>
          <p className="text-xs font-black text-white leading-tight">4.9 / 5 Rating</p>
          <p className="text-[11px] font-semibold text-[#FFDD00]">1,000+ Students</p>
        </div>
      </div>

      {/* 4. Floating Credential Chip 2: UGC Recognized Partner (Bottom Left) */}
      <div
        className="absolute -bottom-3 -left-2 sm:left-0 z-20 px-4 py-2.5 rounded-2xl bg-[#0A1540]/95 border-2 border-[#283B8E] backdrop-blur-md shadow-[0_12px_24px_rgba(0,0,0,0.5)] flex items-center gap-3 transform hover:scale-105 transition-transform duration-150"
      >
        <div className="w-8 h-8 rounded-xl bg-[#283B8E] flex items-center justify-center text-white shadow-sm">
          <GraduationCapIcon className="w-4 h-4 text-[#FFDD00]" />
        </div>
        <div>
          <p className="text-xs font-black text-white leading-tight">UGC Recognised</p>
          <p className="text-[11px] font-semibold text-[#CAD2E8]">B.Voc Degree with MIU</p>
        </div>
      </div>

      {/* 5. Floating Credential Chip 3: Career Placements (Bottom Right) */}
      <div
        className="absolute -bottom-4 right-4 sm:right-8 z-20 px-3.5 py-2 rounded-2xl bg-[#0A1540]/95 border border-white/25 backdrop-blur-md shadow-[0_12px_24px_rgba(0,0,0,0.5)] hidden sm:flex items-center gap-2 transform hover:scale-105 transition-transform duration-150"
      >
        <CheckCircleIcon className="w-4 h-4 text-[#FFDD00]" />
        <span className="text-[11px] font-black text-white">200+ Hiring Partners</span>
      </div>
    </div>
  );
}
