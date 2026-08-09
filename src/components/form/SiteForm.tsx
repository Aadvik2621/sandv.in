"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FormField } from "@/components/form/Fields";
import type { Field } from "@/content/forms";
import { contact } from "@/content/site";

/**
 * The original forms post to an ASP.NET handler that does not exist in this
 * rebuild. Rather than silently swallow a submission, the form validates in
 * the browser and then hands the completed enquiry to the visitor's mail
 * client, addressed to the firm — so a submission still reaches info@sandv.in.
 *
 * Wire `onSubmit` to a real endpoint (route handler + transactional mail)
 * when a backend is available; the validation and success states below need
 * no changes.
 */
export default function SiteForm({
  fields,
  subjectPrefix,
  submitLabel,
  successMessage,
  extra,
  note,
}: {
  fields: Field[];
  subjectPrefix: string;
  submitLabel: string;
  successMessage: string;
  /** Rendered inside the grid, after the mapped fields. */
  extra?: React.ReactNode;
  note?: string;
}) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Record<string, string> = {};

    for (const field of fields) {
      if (!field.required) continue;
      const value = String(data.get(field.name) ?? "").trim();
      const unset =
        !value ||
        value === "Select.." ||
        value === "Select a subject";
      if (unset) {
        next[field.name] = `${field.label} is required.`;
        continue;
      }
      if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        next[field.name] = "Enter a valid email address.";
      }
      if (field.type === "tel" && value.replace(/\D/g, "").length < 10) {
        next[field.name] = "Enter a valid contact number.";
      }
    }

    setErrors(next);

    if (Object.keys(next).length > 0) {
      const firstInvalid = form.querySelector<HTMLElement>('[aria-invalid="true"]');
      firstInvalid?.scrollIntoView({ block: "center", behavior: "smooth" });
      firstInvalid?.focus();
      return;
    }

    // Compose the enquiry for the firm's inbox.
    const lines = fields
      .filter((f) => f.type !== "file")
      .map((f) => {
        const v = String(data.get(f.name) ?? "").trim();
        return v ? `${f.label}: ${v}` : null;
      })
      .filter(Boolean);

    if (fields.some((f) => f.type === "file")) {
      lines.push("", "(Please attach your resume to this email.)");
    }

    const name = String(
      data.get("name") ?? `${data.get("firstName") ?? ""} ${data.get("lastName") ?? ""}`,
    ).trim();

    window.location.href = `${contact.emailHref}?subject=${encodeURIComponent(
      `${subjectPrefix}${name ? ` — ${name}` : ""}`,
    )}&body=${encodeURIComponent(lines.join("\n"))}`;

    setSent(true);
    form.reset();
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            className="mb-8 flex items-start gap-4 border border-amber-500/40 bg-amber-50 p-6"
          >
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
              aria-hidden
            />
            <div>
              <p className="font-display text-[1.15rem] font-semibold text-navy-900">
                {successMessage}
              </p>
              <p className="mt-1.5 text-sm text-ink-3">
                Your mail application should now be open with the enquiry ready
                to send to {contact.email}.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
        {fields.map((f) => (
          <FormField key={f.name} field={f} error={errors[f.name]} />
        ))}

        {extra}

        <div className="flex flex-col gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center">
          <button
            type="submit"
            className="group inline-flex min-h-12 items-center justify-center gap-3 border border-amber-500 bg-amber-500 px-8 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white shadow-sm transition-colors duration-300 hover:border-amber-600 hover:bg-amber-600"
          >
            {submitLabel}
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </button>
          {note && <p className="text-[0.8rem] leading-relaxed text-ink-3">{note}</p>}
        </div>
      </form>
    </div>
  );
}
