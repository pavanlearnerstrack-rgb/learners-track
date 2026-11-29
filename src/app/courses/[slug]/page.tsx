import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { programs } from "@/lib/programs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CheckCircleIcon, ArrowRightIcon } from "@/components/Icons";

export function generateStaticParams() {
  return programs.map((p) => ({
    slug: p.slug,
  }));
}

const courseImages: Record<string, string> = {
  "full-stack-web-development": "/img/courses/fullstackdev-course.webp",
  "data-science": "/img/courses/datascience.webp",
  "generative-ai": "/img/courses/generativeai.webp",
  "deep-learning": "/img/courses/deeplearning.webp",
  "machine-learning-and-ai": "/img/courses/machinelearning.webp",
  "power-bi": "/img/courses/powerbi.webp",
  "back-end-web-development": "/img/courses/backenddev.webp",
  "front-end-web-development": "/img/courses/frontenddev.webp",
  "java-programming": "/img/courses/javaprogramming.webp",
  "python": "/img/courses/python.webp",
  "iot": "/img/courses/iot.webp",
  "autocad": "/img/courses/autocad.webp",
  "aws": "/img/courses/aws.webp",
  "embedded-systems": "/img/courses/embeddedsystems.webp",
  "robotics": "/img/courses/robotics.webp",
  "vlsi": "/img/courses/vlsi.webp",
  "cyber-security-and-ethical-hacking": "/img/courses/cybersecurity.webp",
  "digital-marketing": "/img/courses/digitalmarketing.webp",
  "finance": "/img/courses/financialmanagement.webp",
  "human-resource": "/img/courses/humanresource.webp",
  "genetic-engineering": "/img/courses/geneticengineering.webp",
  "nano-technology": "/img/courses/nanotechnology.webp",
};

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);

  if (!program) {
    notFound();
  }

  const courseStructuredData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.name,
    description: program.description,
    provider: {
      "@type": "EducationalOrganization",
      name: "Learners Track",
      url: "https://www.learnerstrack.com",
    },
    offers: [
      {
        "@type": "Offer",
        category: "Smart Learning",
        price: program.smartFeeNumber,
        priceCurrency: "INR",
      },
      {
        "@type": "Offer",
        category: "Advance Learning",
        price: program.advanceFeeNumber,
        priceCurrency: "INR",
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-[#0A1540] flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseStructuredData) }}
      />
      <Navbar />

      {/* Program Header */}
      <section className="bg-[#0A1540] text-white py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-[#A8B3D6] mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link href="/courses" className="hover:text-white">Courses</Link>
            <span>/</span>
            <span className="text-white">{program.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-[#111C4E] text-[#FFD400] font-bold text-xs">
                  {program.track}
                </span>
                {program.popular && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#FFD400] text-[#0A1540] font-bold text-xs">
                    Popular
                  </span>
                )}
              </div>

              <h1 className="heading-1 hero-text-gradient">{program.name}</h1>
              <p className="body-2 text-[#E6E9F5] max-w-2xl text-pretty">
                {program.description}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  href="/book-demo"
                  className="button-lg btn-sun"
                >
                  Book a free demo class
                </Link>
                <Link
                  href="/plans"
                  className="button-lg bg-[#111C4E] hover:bg-[#1C2B72] text-white border border-[#1C2B72] font-semibold"
                >
                  Compare plan formats
                </Link>
              </div>
            </div>

            {/* Course Card Preview Image */}
            <div className="lg:col-span-4">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#1C2B72] shadow-2xl bg-[#111C4E]">
                {courseImages[program.slug] && (
                  <Image
                    src={courseImages[program.slug]}
                    alt={program.name}
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 380px"
                    className="object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Quick Spec Grid */}
      <section className="border-b border-[#E3E7F1] bg-[#FAFBFD] py-6 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <span className="caption-5 uppercase font-bold text-[#555F80] block">Course duration</span>
            <span className="title-3 font-bold text-[#0A1540] font-mono">{program.duration}</span>
          </div>
          <div>
            <span className="caption-5 uppercase font-bold text-[#555F80] block">Instructor live hours</span>
            <span className="title-3 font-bold text-[#283B8E] font-mono">{program.liveHours}</span>
          </div>
          <div>
            <span className="caption-5 uppercase font-bold text-[#555F80] block">Smart Learning fee</span>
            <span className="title-3 font-bold text-[#0A1540] font-mono">{program.smartFee}</span>
          </div>
          <div>
            <span className="caption-5 uppercase font-bold text-[#555F80] block">Advance Learning fee</span>
            <span className="title-3 font-bold text-[#283B8E] font-mono">{program.advanceFee}</span>
          </div>
        </div>
      </section>

      {/* Syllabus & Tools Section */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Tools covered & Curriculum */}
          <div className="lg:col-span-8 space-y-8">
            <div>
              <span className="caption-3 uppercase font-bold text-[#283B8E] tracking-wider block mb-2">
                Industry tool stacks
              </span>
              <h2 className="heading-3 text-[#0A1540] mb-6">
                Tools and technologies covered
              </h2>
              <div className="flex flex-wrap gap-2">
                {program.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-3.5 py-2 rounded-xl bg-[#FAFBFD] border border-[#E3E7F1] text-xs font-mono font-bold text-[#0A1540]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#F4F6FB] border border-[#E3E7F1]">
              <h3 className="title-3 font-bold text-[#0A1540] mb-3">
                Curriculum syllabus overview
              </h3>
              <p className="body-4 text-[#555F80] mb-6 text-pretty">
                Structured into foundational theory, lab practice, code reviews, and {program.projectsCount} industry capstone projects with direct placement readiness support.
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#0A1540]">
                <div className="flex items-center gap-1.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57]" />
                  <span>{program.liveHours} live interactive instruction</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57]" />
                  <span>{program.projectsCount} portfolio capstone projects</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircleIcon className="w-4 h-4 text-[#0F7B57]" />
                  <span>1 year complete LMS revision access</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Plan Comparison Card */}
          <div className="lg:col-span-4">
            <div className="p-6 rounded-2xl bg-white border-2 border-[#283B8E] shadow-xl space-y-5">
              <span className="caption-4 uppercase font-bold text-[#283B8E] block">Enrollment options</span>
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[#FAFBFD] border border-[#E3E7F1]">
                  <span className="caption-4 uppercase font-bold text-[#555F80] block">Smart Learning</span>
                  <span className="title-3 font-bold font-mono text-[#0A1540]">{program.smartFee}</span>
                  <span className="caption-5 text-[#0F7B57] font-semibold block mt-0.5">EMI available</span>
                  <p className="caption-3 text-[#555F80] mt-1.5">
                    Live sessions, 1 year LMS, 3 verified certificates, and mock interviews.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-[#FFF6CC] border border-[#FFD400]">
                  <span className="caption-4 uppercase font-bold text-[#9A5300] block">Advance Learning</span>
                  <span className="title-3 font-bold font-mono text-[#0A1540]">{program.advanceFee}</span>
                  <span className="caption-5 text-[#0F7B57] font-semibold block mt-0.5">EMI available · 3 Guaranteed Interviews</span>
                  <p className="caption-3 text-[#555F80] mt-1.5">
                    Live doubt rooms, class notes, lifetime community, and 3 guaranteed interview opportunities.
                  </p>
                </div>
              </div>

              <Link
                href="/book-demo"
                className="w-full button-md btn-sun text-center block font-bold"
              >
                Book free demo class
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
