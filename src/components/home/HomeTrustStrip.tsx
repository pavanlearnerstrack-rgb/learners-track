import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { shortPrograms, diplomaCatalog, bvocCatalog } from "@/lib/programs";

const certificates = [
  { src: "/img/miu/sample-miu-certificate.webp", alt: "MIU degree certificate sample" },
  { src: "/img/certificates/certificate-of-appreciation-1.webp", alt: "Partner college appreciation 1" },
  { src: "/img/certificates/certificate-of-appreciation-2.webp", alt: "Partner college appreciation 2" },
];

const mouColleges = [
  "Visvesvaraya College of Engineering",
  "Narayana Engineering College",
  "AIMS Degree College",
  "Anaya Degree College",
];

export default function HomeTrustStrip() {
  return (
    <section
      aria-label="Verified numbers, credentials and academic partners"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-white text-[#101B35]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        {/* 4 Numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#E5E9F0] bg-[#F5F7FB] p-5">
            <div className="text-2xl font-bold text-[#101B35] tabular-nums">{shortPrograms.length}</div>
            <div className="text-xs text-[#687386] mt-1">Short technical programs</div>
          </div>
          <div className="rounded-xl border border-[#E5E9F0] bg-[#F5F7FB] p-5">
            <div className="text-2xl font-bold text-[#101B35] tabular-nums">{diplomaCatalog.length}</div>
            <div className="text-xs text-[#687386] mt-1">MIU advanced diplomas</div>
          </div>
          <div className="rounded-xl border border-[#E5E9F0] bg-[#F5F7FB] p-5">
            <div className="text-2xl font-bold text-[#101B35] tabular-nums">{bvocCatalog.length}</div>
            <div className="text-xs text-[#687386] mt-1">MIU B.Voc degrees</div>
          </div>
          <div className="rounded-xl border border-[#E5E9F0] bg-[#F5F7FB] p-5">
            <div className="text-2xl font-bold text-[#2855C5] tabular-nums">4.9/5 · 85%</div>
            <div className="text-xs text-[#687386] mt-1">200+ hiring partners</div>
          </div>
        </div>

        {/* Certificates + MOUs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 rounded-xl border border-[#E5E9F0] bg-white p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="title-4 text-[#101B35]">Verified credentials</h3>
              <Link
                href="/verify"
                className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1"
              >
                <span>Verify</span>
                <ArrowRight size={12} weight="bold" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {certificates.map((c) => (
                <div
                  key={c.src}
                  className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#E5E9F0] bg-[#F5F7FB]"
                >
                  <Image
                    src={c.src}
                    alt={c.alt}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-[#E5E9F0] bg-white p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="title-4 text-[#101B35]">College MOUs</h3>
              <Link
                href="/collaborations"
                className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1"
              >
                <span>View MOUs</span>
                <ArrowRight size={12} weight="bold" />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {mouColleges.map((name) => (
                <div
                  key={name}
                  className="px-3 py-2.5 rounded-lg bg-[#F5F7FB] border border-[#E5E9F0] text-xs font-medium text-[#101B35]"
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
