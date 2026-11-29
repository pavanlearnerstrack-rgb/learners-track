"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";

interface ParticleButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function ParticleButton({
  href,
  children,
  className = "",
}: ParticleButtonProps) {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleMouseEnter = () => {
    const newParticles = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 60,
      y: (Math.random() - 0.5) * 30,
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 700);
  };

  return (
    <Link
      href={href}
      onMouseEnter={handleMouseEnter}
      className={`relative inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm tracking-tight text-brand-navy bg-brand-accent hover:bg-[#ffe14d] active:scale-[0.98] transition-all duration-200 shadow-[0_2px_12px_rgba(255,212,0,0.35)] hover:shadow-[0_4px_20px_rgba(255,212,0,0.5)] overflow-hidden group ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
      </span>

      {/* Subtle particle bursts on hover */}
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute w-1.5 h-1.5 rounded-full bg-white pointer-events-none animate-ping opacity-75"
          style={{
            left: `calc(50% + ${p.x}px)`,
            top: `calc(50% + ${p.y}px)`,
          }}
        />
      ))}
    </Link>
  );
}
