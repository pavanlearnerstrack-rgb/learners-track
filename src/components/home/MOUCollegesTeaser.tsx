import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Buildings, GraduationCap } from "@phosphor-icons/react/dist/ssr";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/motion/MotionPrimitives";

const mous = [
  {
    name: "VCET Hyderabad",
    city: "Hyderabad, Telangana",
    focus: "Centers of excellence in full stack engineering and generative AI",
    photo: "/uploads/2026-11/vcet-mou-mou18.webp",
    logo: "/uploads/2026-11/vcet-logo-mou18.webp",
  },
  {
    name: "Narayana Engineering College",
    city: "Nellore, Andhra Pradesh",
    focus: "Technical internships and industry skill labs",
    photo: "/uploads/2026-11/narayana-mou-mou18.webp",
    logo: null,
  },
  {
    name: "AIMS Degree College for Women",
    city: "Hyderabad, Telangana",
    focus: "Women in technology career launch and corporate placement",
    photo: "/uploads/2026-11/aims-mou-mou18.webp",
    logo: "/uploads/2026-11/aims-logo-mou18.webp",
  },
  {
    name: "Anaya Degree College",
    city: "Hyderabad Region",
    focus: "B.Voc degree integration and vocational credential stacks",
    photo: "/uploads/2026-11/anaya-mou-mou18.webp",
    logo: "/uploads/2026-11/anaya-logo-mou18.webp",
  },
];

export default function MOUCollegesTeaser() {
  return (
    <section
      aria-label="Institutional academic MOUs"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F6F8FC] border-b border-[#E6EAF1]"
    >
      <div className="max-w-[1200px] mx-auto space-y-10">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <EyebrowTag>Academic Collaborations</EyebrowTag>
            <h2 className="heading-1 text-[#101B35]">
              College Memorandums of Understanding
            </h2>
            <p className="body-3 text-[#596579]">
              Formal partnerships across four regional colleges to deliver live technical workshops and campus vocational tracks.
            </p>
          </div>

          <Link
            href="/collaborations"
            className="btn-secondary min-h-[44px] px-4 py-2 text-xs self-start sm:self-auto inline-flex items-center gap-2"
          >
            <span>Explore collaborations</span>
            <ArrowRight size={14} weight="bold" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mous.map((m) => (
            <article key={m.name} className="editorial-card overflow-hidden">
              <div className="relative h-52 w-full bg-[#EEF2FA] border-b border-[#E6EAF1]">
                <Image
                  src={m.photo}
                  alt={`${m.name} MOU signing ceremony`}
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <h3 className="title-3 text-[#101B35]">{m.name}</h3>
                  <p className="text-xs text-[#2855C5] font-medium flex items-center gap-1.5">
                    <Buildings size={13} weight="bold" />
                    <span>{m.city}</span>
                  </p>
                  <p className="text-xs text-[#596579] leading-relaxed pt-1">{m.focus}</p>
                </div>

                {m.logo ? (
                  <div className="relative w-12 h-12 rounded-lg bg-white border border-[#E6EAF1] p-1 shrink-0">
                    <Image
                      src={m.logo}
                      alt={`${m.name} logo`}
                      fill
                      sizes="48px"
                      className="object-contain p-1"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-[#EEF2FA] border border-[#DCE4F5] flex items-center justify-center text-[#2855C5] shrink-0">
                    <GraduationCap size={20} weight="bold" />
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
