import React from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "@phosphor-icons/react/dist/ssr";
import { blogArticles } from "@/data/blog";
import { EyebrowTag } from "@/components/ui/GlassPanel";
import { Reveal } from "@/components/motion/MotionPrimitives";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "How do I join a free live demo class?",
    a: "Choose any upcoming date and IST slot (11:00, 15:00, 18:00, or 20:00 IST) on our demo booking page to attend a 45 minute practical session with a senior instructor.",
  },
  {
    q: "What is the difference between Smart Learning and Advance Learning?",
    a: "Both formats include live mentor led classes, 1 year of LMS access, 3 industry verified certificates, and mock technical interviews. Advance adds interactive live doubt rooms, session archives, study material, and 3 guaranteed interviews.",
  },
  {
    q: "Are Manipur International University B.Voc degrees UGC recognised?",
    a: "Yes. Manipur International University was established under Manipur Act No. 8 of 2018 and is recognised under Section 2(f) of the UGC Act, 1956, with NSQF Level 4 to 7 exit pathways.",
  },
  {
    q: "What is Learners Track's refund policy?",
    a: "Because our courses involve digital content and live cohort services, purchases are non refundable once enrolled. Review our full refund policy for complete details.",
    href: "/refund-policy",
    linkLabel: "Read refund policy",
  },
];

export default function HomeBlogAndFAQSection() {
  const latestPosts = blogArticles.slice(0, 3);

  return (
    <section
      aria-label="Career guides and frequently asked questions"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-[#E6EAF1]"
    >
      <div className="max-w-[1200px] mx-auto space-y-20">
        {/* 3 Latest Blog Guides */}
        <div className="space-y-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <EyebrowTag>Career Library · 31 Guides</EyebrowTag>
              <h2 className="heading-1 text-[#101B35]">
                Practical roadmaps and degree explainers
              </h2>
            </div>

            <Link
              href="/blog"
              className="btn-secondary min-h-[44px] px-4 py-2 text-xs self-start sm:self-auto inline-flex items-center gap-2"
            >
              <span>View all 31 articles</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestPosts.map((post) => (
              <article key={post.slug} className="editorial-card p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#2855C5]">{post.category}</span>
                    <span className="inline-flex items-center gap-1 text-[#596579]">
                      <Clock size={12} weight="bold" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>
                  <h3 className="title-3 text-[#101B35] hover:text-[#2855C5] transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-xs text-[#596579] line-clamp-3 leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1 pt-2 border-t border-[#E6EAF1]"
                >
                  <span>Read guide</span>
                  <ArrowRight size={12} weight="bold" />
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* Accessible FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-8 border-t border-[#E6EAF1]">
          <div className="lg:col-span-4 space-y-3">
            <EyebrowTag>Frequently Asked Questions</EyebrowTag>
            <h2 className="heading-2 text-[#101B35]">Clear answers before you enrol</h2>
            <p className="body-4 text-[#596579]">
              Need deeper program comparisons? Open our guided career pathway FAQ.
            </p>
            <Link
              href="/career-advisor"
              className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1.5 pt-1"
            >
              <span>Open Track Advisor FAQ</span>
              <ArrowRight size={13} weight="bold" />
            </Link>
          </div>

          <div className="lg:col-span-8 rounded-2xl border border-[#E6EAF1] bg-[#F6F8FC] px-6 py-2">
            <Accordion className="divide-y divide-[#E6EAF1]">
              {faqs.map((item, idx) => (
                <AccordionItem key={item.q} value={`faq-${idx}`} className="border-none py-1">
                  <AccordionTrigger className="py-4 text-sm font-semibold text-[#101B35] hover:text-[#2855C5] hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-xs sm:text-sm text-[#596579] leading-relaxed">
                    <p>{item.a}</p>
                    {item.href && (
                      <Link
                        href={item.href}
                        className="text-xs font-semibold text-[#2855C5] hover:underline inline-flex items-center gap-1 mt-2"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowRight size={12} weight="bold" />
                      </Link>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
