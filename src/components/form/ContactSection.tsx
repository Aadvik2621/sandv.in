"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { contact } from "@/content/site";

const MAP_QUERY = encodeURIComponent(
  "Golden Enclave, TNHB Complex, Luz Church Road, Mylapore, Chennai 600004",
);

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    company: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="bg-paper py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[88rem] px-gutter">
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-12 lg:items-start">
          {/* ---- Left Column: Send us a message ---- */}
          <div className="lg:col-span-7">
            <div className="mb-8">
              <p className="eyebrow mb-3 text-amber-700 font-semibold tracking-wider">
                Get in touch
              </p>
              <h1 className="font-display text-[clamp(2rem,1.5rem+2vw,3.25rem)] font-bold leading-tight text-navy-900">
                Send us a message
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-2">
                Fill in the form below and our team will get back to you within 24 hours on business days.
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl border-2 border-amber-500 bg-amber-50/80 p-8 text-center sm:p-12">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-full bg-amber-500 text-white">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Message Sent Successfully!
                </h3>
                <p className="mt-2 text-sm text-ink-2 max-w-md mx-auto">
                  Thank you for reaching out, <span className="font-semibold">{formData.name}</span>. A senior member of our team in Mylapore will review your message and respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: "",
                      phone: "",
                      email: "",
                      company: "",
                      subject: "",
                      message: "",
                    });
                  }}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 bg-navy-900 px-6 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-950 transition-colors rounded-lg"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                    Name <span className="text-amber-600">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Full Name"
                    className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/60 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                      Phone Number <span className="text-amber-600">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +91 98765 43210"
                      className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/60 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all tnum"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                      Email <span className="text-amber-600">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/60 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="company" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                      Company / Organization <span className="text-amber-600">*</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company Name"
                      className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/60 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                      Subject <span className="text-amber-600">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Statutory Audit / Tax Advisory"
                      className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/60 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                    Your Message <span className="text-amber-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can our chartered accountants assist your business?"
                    className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/60 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-500 px-8 text-xs font-bold uppercase tracking-widest text-white shadow-md transition-all hover:bg-amber-600 hover:shadow-lg disabled:opacity-50"
                >
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      <span>Submit</span>
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* ---- Right Column: Reach out to us! Card ---- */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-rule bg-white p-8 sm:p-10 shadow-sm">
              <div className="mb-8 sm:mb-10">
                <Logo />
              </div>

              <h2 className="font-display text-2xl sm:text-[1.65rem] font-bold text-navy-900 mb-7 sm:mb-8">
                Reach out to us!
              </h2>

              <div className="space-y-7 sm:space-y-8">
                {/* Phone */}
                <a
                  href={contact.phoneHref}
                  className="group flex items-start gap-4 sm:gap-5 transition-colors"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amber-100/90 text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="pt-0.5">
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink-3/80 mb-1 block">
                      PHONE
                    </span>
                    <p className="text-sm font-bold text-navy-900 group-hover:text-amber-700 transition-colors tnum">
                      {contact.phoneFooter}
                    </p>
                    <p className="text-xs text-ink-3 mt-1">{contact.phoneNote}</p>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={contact.emailHref}
                  className="group flex items-start gap-4 sm:gap-5 transition-colors"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amber-100/90 text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="pt-0.5">
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink-3/80 mb-1 block">
                      EMAIL
                    </span>
                    <p className="text-sm font-bold text-navy-900 group-hover:text-amber-700 transition-colors">
                      {contact.email}
                    </p>
                  </div>
                </a>

                {/* Address */}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 sm:gap-5 transition-colors"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amber-100/90 text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="pt-0.5">
                    <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-ink-3/80 mb-1 block">
                      ADDRESS
                    </span>
                    <p className="text-sm leading-relaxed text-navy-900 group-hover:text-amber-700 transition-colors">
                      {contact.address}
                    </p>
                  </div>
                </a>
              </div>

              {/* Embedded Google Map Frame inside card */}
              <div className="mt-9 sm:mt-10 overflow-hidden rounded-2xl border border-rule relative shadow-sm">
                <div className="relative aspect-[16/10] w-full">
                  <iframe
                    title="Map showing Sekaran & Venkatesh office location"
                    src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-navy-900 shadow-md backdrop-blur-sm hover:bg-amber-500 hover:text-white transition-colors"
                  >
                    <span>Open in Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
