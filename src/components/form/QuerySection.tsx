"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import { querySubjects } from "@/content/forms";
import { contact } from "@/content/site";

export default function QuerySection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    telephone: "",
    organization: "",
    designation: "",
    city: "",
    officeAddress: "",
    subject: querySubjects[1], // Default: Income Tax
    updates: "Yes",
    query: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="bg-paper py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[88rem] px-gutter">
        <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12 lg:items-start">
          {/* ---- Left Panel: Info & Direct Contact Card ---- */}
          <div className="lg:col-span-4">
            <p className="eyebrow mb-3 text-amber-700 font-semibold tracking-wider">
              Ask the firm
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-navy-900">
              Raise a Query Sheet
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-2">
              Send us the details of your professional query and the relevant subject area. A senior member of the firm in Mylapore will review and respond.
            </p>

            {/* Direct Contact Card */}
            <div className="mt-8 rounded-2xl border border-rule bg-white p-7 sm:p-8 shadow-sm">
              <span className="text-[0.7rem] font-bold uppercase tracking-widest text-navy-900 mb-6 block">
                Or Reach Us Directly
              </span>

              <div className="space-y-6 sm:space-y-7">
                <a
                  href={contact.phoneHref}
                  className="group flex items-start gap-4 transition-colors"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-100/90 text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="pt-0.5">
                    <span className="text-[0.68rem] font-bold uppercase tracking-widest text-ink-3/80 mb-1 block">
                      Telephone
                    </span>
                    <p className="text-sm font-bold text-navy-900 group-hover:text-amber-700 transition-colors tnum">
                      {contact.phoneFooter}
                    </p>
                  </div>
                </a>

                <a
                  href={contact.emailHref}
                  className="group flex items-start gap-4 transition-colors"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-100/90 text-amber-700 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                    <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="pt-0.5">
                    <span className="text-[0.68rem] font-bold uppercase tracking-widest text-ink-3/80 mb-1 block">
                      Email
                    </span>
                    <p className="text-sm font-bold text-navy-900 group-hover:text-amber-700 transition-colors">
                      {contact.email}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-4 pt-5 border-t border-rule">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-amber-100/90 text-amber-700">
                    <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div className="pt-0.5">
                    <span className="text-[0.68rem] font-bold uppercase tracking-widest text-ink-3/80 mb-1 block">
                      Office Location
                    </span>
                    <p className="text-xs leading-relaxed text-ink-2 font-medium">
                      Golden Enclave, Mylapore, Chennai 600004
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ---- Right Panel: Spacious Form Card ---- */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-rule bg-white p-8 sm:p-10 shadow-sm">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-amber-500 text-white">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy-900">
                    Query Submitted Successfully!
                  </h3>
                  <p className="mt-3 text-sm text-ink-2 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-navy-900">{formData.name}</span>. Your query regarding <span className="font-semibold text-amber-800">{formData.subject}</span> has been logged with Sekaran & Venkatesh.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        mobile: "",
                        telephone: "",
                        organization: "",
                        designation: "",
                        city: "",
                        officeAddress: "",
                        subject: querySubjects[1],
                        updates: "Yes",
                        query: "",
                      });
                    }}
                    className="mt-8 inline-flex min-h-11 items-center gap-2 bg-navy-900 px-7 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-950 transition-colors rounded-full shadow-md"
                  >
                    Submit Another Query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Personal & Contact Details */}
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-4 pb-2 border-b border-rule">
                      1. Personal & Contact Details
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                          Full Name <span className="text-amber-600">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. Sowmitra R."
                          className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                          Email Address <span className="text-amber-600">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@company.com"
                          className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="mobile" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                          Mobile No. <span className="text-amber-600">*</span>
                        </label>
                        <input
                          id="mobile"
                          name="mobile"
                          type="tel"
                          required
                          value={formData.mobile}
                          onChange={handleChange}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all tnum"
                        />
                      </div>

                      <div>
                        <label htmlFor="telephone" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                          Telephone No.
                        </label>
                        <input
                          id="telephone"
                          name="telephone"
                          type="tel"
                          value={formData.telephone}
                          onChange={handleChange}
                          placeholder="Landline Number"
                          className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all tnum"
                        />
                      </div>

                      <div>
                        <label htmlFor="organization" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                          Organization / Company
                        </label>
                        <input
                          id="organization"
                          name="organization"
                          type="text"
                          value={formData.organization}
                          onChange={handleChange}
                          placeholder="Your Organization"
                          className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="designation" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                          Designation
                        </label>
                        <input
                          id="designation"
                          name="designation"
                          type="text"
                          value={formData.designation}
                          onChange={handleChange}
                          placeholder="e.g. Director / Partner / CFO"
                          className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Step 2: Query Specification */}
                  <div className="pt-2">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-4 pb-2 border-b border-rule">
                      2. Query Specification & Details
                    </h2>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                          Subject of Query <span className="text-amber-600">*</span>
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                        >
                          {querySubjects.filter((s) => s !== "Select a subject").map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="city" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                          City <span className="text-amber-600">*</span>
                        </label>
                        <input
                          id="city"
                          name="city"
                          type="text"
                          required
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="e.g. Chennai"
                          className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                        />
                      </div>
                    </div>

                    <div className="mt-5">
                      <label htmlFor="officeAddress" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                        Office Address
                      </label>
                      <input
                        id="officeAddress"
                        name="officeAddress"
                        type="text"
                        value={formData.officeAddress}
                        onChange={handleChange}
                        placeholder="Street / Office Location"
                        className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                      />
                    </div>

                    <div className="mt-5">
                      <label htmlFor="query" className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-1.5">
                        Query Details <span className="text-amber-600">*</span>
                      </label>
                      <textarea
                        id="query"
                        name="query"
                        required
                        rows={4}
                        value={formData.query}
                        onChange={handleChange}
                        placeholder="Please provide details regarding your accounting, tax, or audit query..."
                        className="w-full rounded-xl border border-rule bg-white px-4 py-3.5 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                      />
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-4 pt-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-navy-900">
                          Receive professional updates?
                        </span>
                        <div className="flex gap-3">
                          {["Yes", "No"].map((opt) => (
                            <label key={opt} className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-navy-900 font-medium">
                              <input
                                type="radio"
                                name="updates"
                                value={opt}
                                checked={formData.updates === opt}
                                onChange={handleChange}
                                className="h-3.5 w-3.5 accent-amber-600"
                              />
                              <span>{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Submit CTA Button */}
                  <div className="pt-4 border-t border-rule flex justify-end">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-amber-500 px-9 text-xs font-bold uppercase tracking-widest text-white shadow-md hover:bg-amber-600 hover:shadow-lg transition-all disabled:opacity-50"
                    >
                      {loading ? (
                        "Submitting..."
                      ) : (
                        <>
                          <span>Submit Query</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
