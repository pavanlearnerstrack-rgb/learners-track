"use client";

import React, { useState } from "react";
import { programsData } from "@/data/programs";
import { CheckCircleIcon, SparkleIcon } from "./Icons";

const qualificationOptions = [
  "B.Tech / B.E. Graduate",
  "B.Tech / B.E. Final Year",
  "Degree (B.Sc, B.Com, B.A)",
  "Diploma Graduate",
  "Working Professional",
  "Postgraduate (M.Tech, MCA, MBA)",
  "Other Qualification",
];

const cityOptions = [
  "Hyderabad",
  "Secunderabad",
  "Warangal",
  "Vijayawada",
  "Visakhapatnam",
  "Bengaluru",
  "Chennai",
  "Pune",
  "Mumbai",
  "Other City",
];

const startTimingOptions = [
  "Immediately",
  "Within 2 weeks",
  "Next month",
  "Exploring options",
];

export default function CounsellingForm() {
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    program: "full-stack-web-development",
    qualification: "B.Tech / B.E. Graduate",
    city: "Hyderabad",
    startTiming: "Immediately",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Full name is required";
    if (!formData.mobile.trim()) {
      errs.mobile = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile.replace(/\D/g, ""))) {
      errs.mobile = "Please provide a valid 10 digit Indian mobile number";
    }
    if (!formData.email.trim()) {
      errs.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = "Please provide a valid email address";
    }
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  return (
    <section id="counselling" aria-label="Book a free demo and counselling session" className="py-24 px-4 sm:px-6 bg-[#131209] border-t border-[#272727]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-[#272727] mb-4">
            <SparkleIcon className="w-3.5 h-3.5 text-brand-cyan" />
            <span className="caption-3 uppercase tracking-wider text-neutral-300 font-medium">
              Start your career transition
            </span>
          </div>
          <h2 className="heading-2 text-white">
            Book a free demo class
          </h2>
          <p className="body-3 text-neutral-400 mt-2 text-pretty">
            Speak directly with an academic counsellor and secure your seat for upcoming live batches. We call within one working day.
          </p>
        </div>

        <div className="rounded-3xl bg-[#181818] border border-[#272727] p-8 sm:p-12 shadow-2xl">
          {isSubmitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircleIcon className="w-10 h-10" />
              </div>
              <h3 className="title-2 text-white">Counselling request submitted</h3>
              <p className="body-3 text-neutral-300 max-w-md mx-auto">
                Thank you, <strong className="text-white">{formData.name}</strong>. Our senior academic counsellor will call you on <strong className="text-white">{formData.mobile}</strong> within one working day to confirm your free demo session.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="button-sm bg-[#272727] hover:bg-[#313131] text-white rounded-xl mt-4"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="name" className="caption-2 uppercase text-neutral-300 font-medium block mb-2">
                    Full name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className={`w-full bg-[#1F1F1F] border rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                      errors.name ? "border-rose-500 ring-1 ring-rose-500" : "border-[#272727] focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                    }`}
                  />
                  {errors.name && <p className="caption-4 text-rose-400 mt-1.5">{errors.name}</p>}
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="mobile" className="caption-2 uppercase text-neutral-300 font-medium block mb-2">
                    Mobile number *
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                    placeholder="10 digit mobile number"
                    className={`w-full bg-[#1F1F1F] border rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 font-mono focus:outline-none transition-colors ${
                      errors.mobile ? "border-rose-500 ring-1 ring-rose-500" : "border-[#272727] focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                    }`}
                  />
                  {errors.mobile && <p className="caption-4 text-rose-400 mt-1.5">{errors.mobile}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="caption-2 uppercase text-neutral-300 font-medium block mb-2">
                    Email address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className={`w-full bg-[#1F1F1F] border rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none transition-colors ${
                      errors.email ? "border-rose-500 ring-1 ring-rose-500" : "border-[#272727] focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                    }`}
                  />
                  {errors.email && <p className="caption-4 text-rose-400 mt-1.5">{errors.email}</p>}
                </div>

                {/* Program Choice */}
                <div>
                  <label htmlFor="program" className="caption-2 uppercase text-neutral-300 font-medium block mb-2">
                    Preferred program *
                  </label>
                  <select
                    id="program"
                    value={formData.program}
                    onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                    className="w-full bg-[#1F1F1F] border border-[#272727] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent"
                  >
                    {programsData.map((p) => (
                      <option key={p.slug} value={p.slug} className="bg-[#181818]">
                        {p.name} ({p.track})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Highest Qualification */}
                <div>
                  <label htmlFor="qualification" className="caption-2 uppercase text-neutral-300 font-medium block mb-2">
                    Highest qualification
                  </label>
                  <select
                    id="qualification"
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    className="w-full bg-[#1F1F1F] border border-[#272727] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-accent"
                  >
                    {qualificationOptions.map((q) => (
                      <option key={q} value={q} className="bg-[#181818]">
                        {q}
                      </option>
                    ))}
                  </select>
                </div>

                {/* City */}
                <div>
                  <label htmlFor="city" className="caption-2 uppercase text-neutral-300 font-medium block mb-2">
                    Current city
                  </label>
                  <select
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-[#1F1F1F] border border-[#272727] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-accent"
                  >
                    {cityOptions.map((c) => (
                      <option key={c} value={c} className="bg-[#181818]">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Start Timing */}
                <div>
                  <label htmlFor="startTiming" className="caption-2 uppercase text-neutral-300 font-medium block mb-2">
                    When can you start?
                  </label>
                  <select
                    id="startTiming"
                    value={formData.startTiming}
                    onChange={(e) => setFormData({ ...formData, startTiming: e.target.value })}
                    className="w-full bg-[#1F1F1F] border border-[#272727] rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-accent"
                  >
                    {startTimingOptions.map((t) => (
                      <option key={t} value={t} className="bg-[#181818]">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full button-lg bg-brand-accent hover:bg-brand-accentHover text-white rounded-xl shadow-xl font-medium transition-all focus:outline-none focus:ring-2 focus:ring-brand-accent"
                >
                  {isSubmitting ? "Submitting request..." : "Book a free demo class"}
                </button>
                <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 mt-4 gap-2">
                  <span>We call within one working day</span>
                  <span>Direct phone: +91 9646362327</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
