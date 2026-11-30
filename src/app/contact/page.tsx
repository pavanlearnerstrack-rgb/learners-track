"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  ClockIcon,
} from "@/components/Icons";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "Full Stack Web Development",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-surface-subtle text-text-on-light flex flex-col justify-between">
      <Navbar />

      <header className="bg-brand-navy text-white pt-32 pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="caption-2 text-neutral-300 mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-accent">Contact us</span>
          </nav>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-4 text-brand-accent text-xs font-semibold">
            <PhoneIcon className="w-4 h-4" />
            <span>Admissions and student support</span>
          </div>
          <h1 className="heading-1 max-w-3xl">
            Get in touch with our academic team
          </h1>
          <p className="body-1 text-neutral-300 mt-4 max-w-2xl">
            Have questions regarding upcoming batches, B.Voc university enrollment, or tuition fees? Our admissions advisors in Hyderabad are here to help.
          </p>
        </div>
      </header>

      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Addresses */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="caption-2 uppercase text-brand-primary font-bold tracking-wider">
                Direct channels
              </span>
              <h2 className="heading-2 text-brand-navy mt-1 mb-4">
                Speak directly with our team
              </h2>
              <p className="body-2 text-neutral-600 mb-6">
                Our support counselors are available Monday through Saturday from 9:00 AM to 7:00 PM IST.
              </p>

              <div className="space-y-4">
                <a
                  href="tel:+919646362327"
                  className="p-5 rounded-2xl bg-surface-light border border-line flex items-center gap-4 hover:border-brand-primary/40 transition-colors shadow-sm block"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-navy/5 text-brand-primary flex items-center justify-center flex-shrink-0">
                    <PhoneIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="caption-3 text-neutral-500 uppercase font-medium">Telephone inquiry</span>
                    <p className="body-1 font-bold text-brand-navy">+91 9646362327</p>
                  </div>
                </a>

                <a
                  href="mailto:support@learnerstrack.com"
                  className="p-5 rounded-2xl bg-surface-light border border-line flex items-center gap-4 hover:border-brand-primary/40 transition-colors shadow-sm block"
                >
                  <div className="w-12 h-12 rounded-xl bg-brand-navy/5 text-brand-primary flex items-center justify-center flex-shrink-0">
                    <MailIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="caption-3 text-neutral-500 uppercase font-medium">Email support</span>
                    <p className="body-1 font-bold text-brand-navy">support@learnerstrack.com</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Physical Headquarters */}
            <div className="pt-6 border-t border-line space-y-6">
              <span className="caption-2 uppercase text-brand-primary font-bold tracking-wider">
                Physical corporate offices
              </span>

              <div className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm">
                <div className="flex items-center gap-2 text-brand-navy font-bold text-base mb-2">
                  <MapPinIcon className="w-5 h-5 text-brand-primary" />
                  <span>Hyderabad Campus & Corporate Office (LT Supercom India Pvt Ltd)</span>
                </div>
                <p className="body-3 text-neutral-600 leading-relaxed">
                  Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Road No. 3, VST Colony, Banjara Hills, Hyderabad 500082, India.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-surface-light border border-line shadow-sm">
                <div className="flex items-center gap-2 text-brand-navy font-bold text-base mb-2">
                  <MapPinIcon className="w-5 h-5 text-brand-primary" />
                  <span>United States Academic Outreach</span>
                </div>
                <p className="body-3 text-neutral-600 leading-relaxed">
                  231 Hackensack Plank Road, Weehawken, New Jersey 07086, United States.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-surface-light border border-line shadow-sm">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                    <CheckCircleIcon className="w-8 h-8" />
                  </div>
                  <h3 className="heading-2 text-brand-navy">Inquiry received</h3>
                  <p className="body-2 text-neutral-600 mt-2 max-w-md mx-auto">
                    Thank you, {formData.name}. Our senior academic counselor will call you at {formData.phone} shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm font-semibold text-brand-primary hover:underline cursor-pointer"
                  >
                    Send another query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h2 className="heading-3 text-brand-navy">Send an admissions inquiry</h2>
                    <p className="caption-2 text-neutral-500 mt-1">
                      Fill out your contact details and our academic advisors will reach out within 4 business hours.
                    </p>
                  </div>

                  <div>
                    <label className="caption-2 uppercase text-neutral-600 font-semibold block mb-2">
                      Full name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ramesh Reddy"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-surface-subtle border border-line text-brand-navy placeholder:text-neutral-400 focus:outline-none focus:border-brand-primary focus:bg-white text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="caption-2 uppercase text-neutral-600 font-semibold block mb-2">
                        Email address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-surface-subtle border border-line text-brand-navy placeholder:text-neutral-400 focus:outline-none focus:border-brand-primary focus:bg-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="caption-2 uppercase text-neutral-600 font-semibold block mb-2">
                        Phone number (with WhatsApp) *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 9876543210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-surface-subtle border border-line text-brand-navy placeholder:text-neutral-400 focus:outline-none focus:border-brand-primary focus:bg-white text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="caption-2 uppercase text-neutral-600 font-semibold block mb-2">
                      Program of interest
                    </label>
                    <select
                      value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-surface-subtle border border-line text-brand-navy focus:outline-none focus:border-brand-primary focus:bg-white text-sm"
                    >
                      <option value="Full Stack Web Development">Full Stack Web Development (from ₹7,999)</option>
                      <option value="Data Science">Data Science (from ₹6,999)</option>
                      <option value="Generative AI">Generative AI (from ₹6,999)</option>
                      <option value="Cyber Security">Cyber Security (from ₹5,999)</option>
                      <option value="B.Voc Degree with MIU">B.Voc Degree with Manipur International University</option>
                      <option value="Other">Other technical program</option>
                    </select>
                  </div>

                  <div>
                    <label className="caption-2 uppercase text-neutral-600 font-semibold block mb-2">
                      Your query or current educational background
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Share your current education, graduation year, or any specific questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-surface-subtle border border-line text-brand-navy placeholder:text-neutral-400 focus:outline-none focus:border-brand-primary focus:bg-white text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-sun w-full py-3.5 font-bold text-sm cursor-pointer"
                  >
                    Submit inquiry
                  </button>

                  <p className="caption-3 text-neutral-500 text-center">
                    By submitting, you agree to receive program details via call or WhatsApp. We never share your data.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
