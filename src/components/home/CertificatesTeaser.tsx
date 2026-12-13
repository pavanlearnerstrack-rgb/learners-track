import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, CheckCircle } from "@phosphor-icons/react/dist/ssr";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/motion/MotionPrimitives";

const certificateCards = [
  {
    title: "Industry Skill Certificate",
    issuer: "Learners Track Academic Board",
    image: "/img/certificates/certificate-of-appreciation-1.webp",
    bullets: [
      "Unique completion roll identifier per graduate",
      "Highlights live capstone project tools mastered",
    ],
  },
  {
    title: "UGC Recognised B.Voc Degree",
    issuer: "Manipur International University",
    image: "/img/miu/sample-miu-certificate.webp",
    bullets: [
      "UGC Act 1956 & State Legislature Act No. 8 of 2018",
      "NSQF Level 7 vocational undergraduate credential",
    ],
  },
  {
    title: "Partner College Appreciation",
    issuer: "MOU Partner Engineering Institutions",
    image: "/img/certificates/certificate-of-appreciation-2.webp",
    bullets: [
      "Commends campus workshops & technical excellence",
      "Recognises joint academic training initiatives",
    ],
  },
];

export default function CertificatesTeaser() {
  return (
    <section
      aria-label="Credentials and verifiable certificates"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#070D24] border-b border-white/[0.08]"
    >
      <div className="max-w-[1200px] mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <Reveal className="max-w-2xl space-y-3">
            <EyebrowTag>
              <ShieldCheck size={14} weight="bold" />
              <span>Recognised Credentials</span>
            </EyebrowTag>
            <h2 className="heading-2 text-white">
              Certificates and degrees{" "}
              <span className="hero-text-gradient">built for employers</span>
            </h2>
            <p className="body-3 text-[#B6C3E0] prose-justify">
              Graduates earn verified program completion credentials alongside official university transcripts where enrolled in MIU degrees and diplomas.
            </p>
          </Reveal>

          <Link
            href="/verify"
            className="btn-glass min-h-[44px] px-5 text-xs inline-flex items-center gap-2 self-start md:self-auto"
          >
            <span>Open verification portal</span>
            <ArrowRight size={14} weight="bold" className="text-[#38CFEA]" />
          </Link>
        </div>

        {/* Layered Glass Certificate Frames */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certificateCards.map((c, idx) => (
            <div
              key={c.title}
              className={`glass-card p-5 sm:p-6 flex flex-col justify-between gap-5 ${
                idx === 1 ? "md:-translate-y-3 border-[#38CFEA]/30" : ""
              }`}
            >
              <div>
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-white/[0.04] border border-white/[0.1] mb-5 p-2">
                  <Image
                    src={c.image}
                    alt={`${c.title} sample`}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-contain p-2"
                  />
                </div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#38CFEA] block">
                  {c.issuer}
                </span>
                <h3 className="title-3 text-white mt-1">{c.title}</h3>
                <ul className="mt-3 pt-3 border-t border-white/[0.08] space-y-2">
                  {c.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-xs text-[#B6C3E0]">
                      <CheckCircle size={15} weight="fill" className="text-[#10B981] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
