import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/motion/MotionPrimitives";

const samples = [
  {
    title: "Industry Skill Certificate",
    issuer: "Learners Track Academic Board",
    image: "/img/certificates/certificate-of-appreciation-1.webp",
  },
  {
    title: "UGC Recognised B.Voc Degree",
    issuer: "Manipur International University",
    image: "/img/miu/sample-miu-certificate.webp",
  },
  {
    title: "Academic Partner Appreciation",
    issuer: "Partner Engineering Colleges",
    image: "/img/certificates/certificate-of-appreciation-2.webp",
  },
];

export default function CertificatesTeaser() {
  return (
    <section
      aria-label="Credentials and verification"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-[#E6EAF1]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <EyebrowTag>
              <ShieldCheck size={14} weight="bold" />
              <span>Credentials &amp; Verification</span>
            </EyebrowTag>
            <h2 className="heading-1 text-[#101B35]">
              Industry verified completion records
            </h2>
            <p className="body-3 text-[#596579]">
              Every short program includes 3 industry verified certificates, and university tracks issue official Manipur International University transcripts.
            </p>
          </div>

          <Link
            href="/verify"
            className="btn-secondary min-h-[44px] px-4 py-2 text-xs self-start sm:self-auto inline-flex items-center gap-2"
          >
            <span>Open verification portal</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {samples.map((item) => (
            <div key={item.title} className="editorial-card p-5 space-y-4">
              <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#F6F8FC] border border-[#E6EAF1]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 360px"
                  className="object-contain p-2"
                />
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#2855C5] block">
                  {item.issuer}
                </span>
                <h3 className="title-4 text-[#101B35] mt-1">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
