import React from "react";
import ProgramEnquiryForm from "@/components/forms/ProgramEnquiryForm";

export default function FinalCTA() {
  return (
    <section
      aria-label="Admissions enquiry"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-white text-[#101B35]"
    >
      <div className="max-w-[1200px] mx-auto">
        <ProgramEnquiryForm
          source="course-enquiry"
          heading="Start your learning path"
          subheading="Enter your name and WhatsApp number to get batch dates and fee details."
        />
      </div>
    </section>
  );
}
