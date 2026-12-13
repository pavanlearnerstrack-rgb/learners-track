import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { programs } from "@/lib/programs";
import { getCourseDetailBySlug } from "@/content/programs";
import { safeJsonLd } from "@/lib/safeJsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CourseDetailView from "@/components/course/CourseDetailView";

export function generateStaticParams() {
  return programs.map((p) => ({
    slug: p.slug,
  }));
}

const courseImages: Record<string, string> = {
  "full-stack-web-development": "/img/courses/fullstackdev-course.webp",
  "back-end-web-development": "/img/courses/backenddev.webp",
  "front-end-web-development": "/img/courses/frontenddev.webp",
  "java-programming": "/img/courses/javaprogramming.webp",
  "python": "/img/courses/python.webp",
  "data-science": "/img/courses/datascience.webp",
  "generative-ai": "/img/courses/generativeai.webp",
  "deep-learning": "/img/courses/deeplearning.webp",
  "machine-learning-and-ai": "/img/courses/machinelearning.webp",
  "power-bi": "/img/courses/powerbi.webp",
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

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  const detail = getCourseDetailBySlug(slug);

  if (!program || !detail) {
    return { title: "Course Not Found | Learners Track" };
  }

  return {
    title: `${program.name} Training Course in Hyderabad | Learners Track`,
    description: detail.oneSentenceOutcome,
    openGraph: {
      title: `${program.name} Course | Learners Track`,
      description: detail.oneSentenceOutcome,
      images: [courseImages[slug] || "/brand/logo.png"],
    },
  };
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const program = programs.find((p) => p.slug === slug);
  const detail = getCourseDetailBySlug(slug);

  if (!program || !detail) {
    notFound();
  }

  // Related programs in the same track or complementary tracks
  const relatedPrograms = programs
    .filter((p) => p.slug !== slug && (p.track === program.track || p.popular))
    .slice(0, 3);

  // Structured Data Schema
  const courseStructuredData = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: program.name,
    description: detail.oneSentenceOutcome,
    provider: {
      "@type": "EducationalOrganization",
      name: "Learners Track",
      sameAs: "https://www.learnerstrack.com",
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

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: detail.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(courseStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(faqStructuredData) }}
      />

      <Navbar />

      <CourseDetailView
        program={program}
        detail={detail}
        relatedPrograms={relatedPrograms}
        courseImage={courseImages[slug] || "/brand/logo.png"}
      />

      <Footer />
    </main>
  );
}
