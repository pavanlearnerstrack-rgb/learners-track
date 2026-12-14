import React from "react";
import CompactFaqAccordion from "@/components/shared/CompactFaqAccordion";

const homeFaqs = [
  {
    q: "Who can join Learners Track programs?",
    a: "Students, fresh graduates, and working professionals can enrol based on program eligibility.",
  },
  {
    q: "What is the difference between Smart and Advance?",
    a: "Smart covers core training and LMS access. Advance adds recorded sessions, notes, and placement interviews.",
  },
  {
    q: "Are B.Voc degrees UGC recognised?",
    a: "Yes. All 12 B.Voc degrees are offered in partnership with UGC recognised Manipur International University.",
  },
  {
    q: "How do I book a free demo class?",
    a: "Use the Book free demo page or send an enquiry on WhatsApp to pick a slot.",
  },
];

export default function HomeFaqSection() {
  return (
    <section
      aria-label="Frequently asked questions"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#F5F7FB] border-y border-[#E5E9F0] text-[#101B35]"
    >
      <div className="max-w-[1200px] mx-auto space-y-8">
        <div className="space-y-1.5">
          <h2 className="heading-2 text-[#101B35]">Common questions</h2>
          <p className="body-4 text-[#687386]">
            Quick answers on admissions, formats, and recognition.
          </p>
        </div>

        <CompactFaqAccordion faqs={homeFaqs} initialCount={4} />
      </div>
    </section>
  );
}
