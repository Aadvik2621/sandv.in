import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Variant = "primary" | "outline" | "ghost" | "amber";

const styles: Record<Variant, string> = {
  primary:
    "bg-amber-500 text-white hover:bg-amber-600 border border-amber-500 hover:border-amber-600 shadow-sm",
  outline:
    "border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white",
  ghost:
    "border-2 border-amber-500/60 text-navy-900 hover:bg-amber-500 hover:text-white hover:border-amber-500",
  /** The signal colour: rich brand golden orange. */
  amber:
    "border border-amber-500 bg-amber-500 text-white hover:border-amber-600 hover:bg-amber-600 shadow-sm",
};

/**
 * The one button in the system. Square-cornered to match the editorial
 * grid, 48px minimum height for touch, and an arrow that steps forward
 * on hover rather than sliding a whole background around.
 */
export default function Button({
  href,
  children,
  variant = "primary",
  withArrow = true,
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  external?: boolean;
  className?: string;
}) {
  const cls = `group inline-flex min-h-12 items-center justify-center gap-3 px-7 text-[0.72rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${styles[variant]} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {withArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      )}
    </>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
