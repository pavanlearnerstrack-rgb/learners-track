import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ShieldCheckIcon, ArrowRightIcon, CheckCircleIcon } from "@/components/Icons";

const certificateCards = [
  {
    title: "Industry Skill Certificate",
    issuer: "Learners Track Academic Board",
    type: "Course Completion & Capstone Certification",
    image: "/img/certificates/certificate-of-appreciation-1.webp",
    features: [
      "Tamper-proof verifiable online roll number",
      "Highlights live capstone project tool stack",
      "Endorsed by corporate hiring network",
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
      "Commendation from autonomous colleges",
      "Recognizes campus centers of excellence",
      "Validates faculty development programs",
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
              <ShieldCheckIcon className="w-4 h-4 text-[#0F7B57]" />
              <span>Verifiable Academic & Technical Credentials</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0A1540] leading-tight">
              Earn recognized certificates and official university degrees
            </h2>
            <p className="text-xs sm:text-base text-[#4A5568] mt-2 leading-relaxed">
              Every graduate receives dual credentials: tamper-proof micro-credentials from Learners Track verifiable by recruiters, plus formal UGC-recognized degree transcripts from partner universities.
            </p>
          </div>

          <Link
            href="/verify"
            className="btn-navy shrink-0 inline-flex items-center justify-center gap-2 font-bold px-5 py-3 rounded-xl w-full sm:w-auto text-center self-start md:self-auto"
          >
            <span>Verify credentials online</span>
            <ArrowRightIcon className="w-4 h-4 text-[#FFDD00]" />
          </Link>
        </div>

        {/* 3 Certificate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {certificateCards.map((c) => (
            <div
              key={c.title}
              className="p-6 rounded-3xl bg-[#FAFBFD] border border-[#E3E7F1] shadow-sm hover:shadow-md hover:border-[#283B8E]/40 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Certificate Sample Image */}
                <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden mb-5 bg-white border border-[#E3E7F1] p-2 flex items-center justify-center shadow-inner">
                  <Image
                    src={c.image}
                    alt={`${c.title} sample`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-2 group-hover:scale-102 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-[#0F7B57] text-white text-[10px] font-bold shadow">
                    Verified Sample
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="caption-5 uppercase font-bold text-[#283B8E] block">
                    {c.issuer}
                  </span>
                  <h3 className="text-lg font-bold text-[#0A1540] group-hover:text-[#283B8E] transition-colors leading-snug">
                    {c.title}
                  </h3>
                  <p className="text-xs text-[#718096]">
                    {c.type}
                  </p>
                </div>

                <ul className="mt-4 pt-4 border-t border-[#E3E7F1] space-y-2">
                  {c.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-[#4A5568]">
                      <CheckCircleIcon className="w-3.5 h-3.5 text-[#0F7B57] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 mt-5 border-t border-[#E3E7F1]">
                <Link
                  href="/verify"
                  className="text-xs font-bold text-[#283B8E] group-hover:underline flex items-center gap-1"
                >
                  <span>Check verification portal</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
