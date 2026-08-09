"use client";

import { useId } from "react";
import { ChevronDown, Paperclip } from "lucide-react";
import type { Field } from "@/content/forms";

/* Shared control chrome: square, hairline, amber focus. */
const control =
  "w-full min-h-12 border border-rule bg-paper px-4 py-3 text-[0.95rem] text-ink transition-colors duration-200 placeholder:text-ink-3/60 hover:border-navy-300 focus:border-navy-900 focus:outline-none focus:ring-2 focus:ring-amber-500/40";

export function Label({
  htmlFor,
  children,
  required,
  hint,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
  hint?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-navy-800"
    >
      {children}
      {required && (
        <span className="ml-1 text-amber-700" aria-hidden>
          *
        </span>
      )}
      {required && <span className="sr-only"> (required)</span>}
      {hint && (
        <span className="ml-2 font-normal normal-case tracking-normal text-ink-3">
          {hint}
        </span>
      )}
    </label>
  );
}

export function FormField({
  field,
  error,
}: {
  field: Field;
  error?: string;
}) {
  const uid = useId();
  const id = `${field.name}-${uid}`;
  const errId = `${id}-error`;
  const invalid = !!error;
  const describedBy = invalid ? errId : undefined;

  const ring = invalid
    ? "border-red-600 focus:border-red-700 focus:ring-red-500/30"
    : "";

  return (
    <div className={field.wide ? "sm:col-span-2" : ""}>
      <Label htmlFor={id} required={field.required} hint={field.placeholder}>
        {field.label}
      </Label>

      {field.type === "textarea" && (
        <textarea
          id={id}
          name={field.name}
          rows={5}
          required={field.required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className={`${control} ${ring} resize-y`}
        />
      )}

      {field.type === "select" && (
        <div className="relative">
          <select
            id={id}
            name={field.name}
            required={field.required}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            defaultValue={field.options?.[0]}
            className={`${control} ${ring} appearance-none pr-11`}
          >
            {field.options?.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400"
            aria-hidden
          />
        </div>
      )}

      {field.type === "radio" && (
        <fieldset
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className="flex flex-wrap gap-3 border-0 p-0"
        >
          <legend className="sr-only">{field.label}</legend>
          {field.options?.map((o) => (
            <label
              key={o}
              className="inline-flex min-h-12 cursor-pointer items-center gap-3 border border-rule bg-paper px-5 text-[0.95rem] transition-colors hover:border-navy-300 has-[:checked]:border-navy-900 has-[:checked]:bg-navy-900 has-[:checked]:text-white"
            >
              <input
                type="radio"
                name={field.name}
                value={o}
                required={field.required}
                className="h-4 w-4 accent-amber-600"
              />
              {o}
            </label>
          ))}
        </fieldset>
      )}

      {field.type === "file" && (
        <label
          htmlFor={id}
          className={`${control} ${ring} flex cursor-pointer items-center gap-3 text-ink-3`}
        >
          <Paperclip className="h-4 w-4 shrink-0 text-amber-700" aria-hidden />
          <span className="truncate">Choose a file…</span>
          <input
            id={id}
            name={field.name}
            type="file"
            required={field.required}
            aria-invalid={invalid}
            aria-describedby={describedBy}
            accept=".pdf,.doc,.docx"
            className="sr-only"
          />
        </label>
      )}

      {!["textarea", "select", "radio", "file"].includes(field.type) && (
        <input
          id={id}
          name={field.name}
          type={field.type}
          required={field.required}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          className={`${control} ${ring}`}
        />
      )}

      {invalid && (
        <p id={errId} role="alert" className="mt-2 text-[0.8rem] text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export { control as controlClass };
