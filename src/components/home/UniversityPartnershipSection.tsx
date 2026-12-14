import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";

const exitSteps = [
  { year: "Year 1", label: "Diploma" },
  { year: "Year 2", label: "Advanced Diploma" },
  { year: "Year 3", label: "B.Voc" },
];

export default function UniversityPartnershipSection() {
  return (
    <section
      aria-label="Manipur International University partnership"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#101B35] text-white"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-white text-[#101B35]">
            <Image
              src="/brand/miu-seal.png"
              alt="Manipur International University official seal"
              width={26}
              height={26}
              className="w-6 h-6 object-contain"
            />
            <span className="text-xs font-semibold">Manipur International University</span>
          </div>

          <h2 className="heading-2 text-white">MIU academic partnership</h2>

          <p className="body-3 text-[#C8D4EC] max-w-lg">
            UGC recognised degree and diploma pathways with Manipur International University.
          </p>

          {/* Compact 3-step entry and exit timeline */}
          <div className="grid grid-cols-3 gap-3 pt-1">
            {exitSteps.map((step) => (
              <div
                key={step.year}
                className="rounded-xl bg-white/6 border border-white/14 p-3.5 space-y-0.5"
              >
                <span className="text-[11px] font-semibold text-[#93B8FF] block">
                  {step.year}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-white block">
                  {step.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href="/advanced-diploma"
              className="btn-primary min-h-[44px] px-5 py-2.5 text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
            >
              <span>Advanced diplomas</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
            <Link
              href="/bvoc"
              className="btn-outline-light min-h-[44px] px-5 py-2.5 text-xs sm:text-sm inline-flex items-center justify-center gap-1.5"
            >
              <span>B.Voc degrees</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/15 bg-[#0A1540]">
            <Image
              src="/img/miu/campus.webp"
              alt="Manipur International University campus"
              fill
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
