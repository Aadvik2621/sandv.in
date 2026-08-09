"use client";

import { ChevronDown } from "lucide-react";
import { Label, controlClass } from "@/components/form/Fields";
import { careerExperience } from "@/content/forms";

const years = Array.from({ length: 41 }, (_, i) => String(i));
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

/**
 * "Years Of Experience" is a paired Year / Month control on the live site.
 * Reproduced as such, with its own labels and placeholders.
 */
export default function ExperienceFields() {
  return (
    <div className="sm:col-span-2">
      <Label htmlFor="experience-year">{careerExperience.label}</Label>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <span className="sr-only">{careerExperience.yearLabel}</span>
          <select
            id="experience-year"
            name="experienceYear"
            defaultValue=""
            aria-label={careerExperience.yearLabel}
            className={`${controlClass} appearance-none pr-11`}
          >
            <option value="">{careerExperience.yearPlaceholder}</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400"
            aria-hidden
          />
        </div>

        <div className="relative">
          <select
            id="experience-month"
            name="experienceMonth"
            defaultValue=""
            aria-label={careerExperience.monthLabel}
            className={`${controlClass} appearance-none pr-11`}
          >
            <option value="">{careerExperience.monthPlaceholder}</option>
            {months.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}
