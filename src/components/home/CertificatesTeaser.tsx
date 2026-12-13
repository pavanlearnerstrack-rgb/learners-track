import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, ArrowRight, CheckCircle } from "@phosphor-icons/react/dist/ssr";

const certificateCards = [
  {
    title: "Industry Skill Certificate",
    issuer: "Learners Track Academic Board",
    type: "Course Completion & Capstone Certification",
    image: "/img/certificates/certificate-of-appreciation-1.webp",
    features: [
      "Unique verification roll number issued on completion",
      "Highlights live capstone project tool stack",
      "Endorsed across corporate hiring drives",
    ],
  },
  {
    title: "UGC Recognised University Degree",
    issuer: "Manipur International University",
    type: "Bachelor of Vocation (B.Voc) Transcript",
    image: "/img/miu/sample-miu-certificate.webp",
    features: [
      "UGC Act 1956 & State Govt. of Manipur accredited",
      "Eligible for Govt. civil service & UPSC exams",
      "National Skills Qualification (NSQF Level 7)",
    ],
  },
  {
    title: "Institutional Certificate of Appreciation",
    issuer: "Partner Engineering Colleges & MOUs",
    type: "Academic Excellence & Placement Recognition",
    image: "/img/certificates/certificate-of-appreciation-2.webp",
    features: [
      "Commendation from partner colleges",
      "Recognises campus technical training workshops",
      "Validates faculty and student development drives",
    ],
  },
];

export default function CertificatesTeaser() {
  return (
    <section
      aria-label="Student certificates and university credentials"
      className="py-14 sm:py-20 px-4 sm:px-6 bg-white border-b border-[#E3E7F1]"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F7B57]/10 border border-[#0F7B57]/20 mb-3 text-[#0F7B57] text-xs font-bold">
              <ShieldCheck size={16} weight="bold" className="text-[#0F7B57]" />
              <span>Academic &amp; Technical Credentials</span>
            </div>
            <h2 className="heading-2 text-[#0A1540] leading-tight">
              Earn recognised certificates and <span className="highlight-word">university degrees</span>
            </h2>
            <p className="body-3 text-[#4A5568] mt-2 leading-relaxed prose-justify">
              Program completion certificates carry a unique credential number employers can verify directly, while B.Voc and Advanced Diploma students graduate with official university documentation from Manipur International University.
            </p>
          </div>

          <Link
            href="/verify"
            className="btn-navy shrink-0 inline-flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl w-full sm:w-auto min-h-[44px]"
          >
            <span>Verify credentials online</span>
            <ArrowRight size={15} weight="bold" className="text-[#FFDD00]" />
          </Link>
        </div>

        {/* 3 Certificate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {certificateCards.map((c) => (
            <div
              key={c.title}
              className="p-6 rounded-2xl bg-[#FAFBFD] border border-[#E3E7F1] shadow-sm hover:border-[#283B8E]/40 transition-colors flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden mb-5 bg-white border border-[#E3E7F1] p-2">
                  <Image
                    src={c.image}
                    alt={`${c.title} sample`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-2"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-[#0F7B57] text-white text-[10px] font-bold">
                    Sample Credential
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span className="text-[11px] uppercase font-bold text-[#283B8E] block">
                    {c.issuer}
                  </span>
                  <h3 className="text-lg font-bold text-[#0A1540] leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-xs text-slate">{c.type}</p>
                </div>

                <ul className="mt-4 pt-4 border-t border-[#E3E7F1] space-y-2">
                  {c.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-[#4A5568]">
                      <CheckCircle size={15} weight="fill" className="text-[#0F7B57] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-5 border-t border-[#E3E7F1]">
                <Link
                  href="/verify"
                  className="text-xs font-bold text-[#283B8E] hover:underline inline-flex items-center gap-1 min-h-[36px]"
                >
                  <span>Check verification page</span>
                  <ArrowRight size={13} weight="bold" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
