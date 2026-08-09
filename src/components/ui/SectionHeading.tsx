import { Reveal } from "@/components/ui/Reveal";

/**
 * Eyebrow + display heading + optional standfirst. The amber hairline
 * before the eyebrow is the recurring editorial device across the site.
 */
export default function SectionHeading({
  eyebrow,
  title,
  standfirst,
  align = "left",
  invert = false,
  as: Tag = "h2",
  className = "",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  standfirst?: string;
  align?: "left" | "center";
  invert?: boolean;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <p
            className={`eyebrow mb-4 ${
              centered ? "justify-center" : ""
            } ${invert ? "text-amber-400" : "text-amber-700"} font-semibold tracking-wider`}
          >
            {eyebrow}
          </p>
        </Reveal>
      )}

      <Reveal delay={0.06}>
        <div className={`inline-flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
          <span className="h-6 w-1 bg-amber-500 rounded-full sm:h-8" aria-hidden />
          <Tag
            className={`text-[length:var(--text-display-3)] uppercase tracking-wide ${
              invert ? "text-white" : "text-navy-900"
            }`}
          >
            {title}
          </Tag>
        </div>
      </Reveal>

      {standfirst && (
        <Reveal delay={0.12}>
          <p
            className={`mt-6 text-[length:var(--text-lead)] leading-relaxed ${
              invert ? "text-navy-200" : "text-ink-3"
            }`}
          >
            {standfirst}
          </p>
        </Reveal>
      )}
    </div>
  );
}
