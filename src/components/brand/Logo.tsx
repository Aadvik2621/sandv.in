import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export default function Logo({
  invert = false,
  className = "",
}: {
  invert?: boolean;
  className?: string;
}) {
  const wordmark = invert ? "text-white" : "text-navy-900";
  const descriptor = invert ? "text-amber-300" : "text-amber-700";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-3 sm:gap-4 ${className}`}
    >
      <Image
        src="/sandvlogo.png"
        alt=""
        aria-hidden
        width={56}
        height={56}
        priority
        className="h-10 w-10 shrink-0 sm:h-12 sm:w-12 lg:h-14 lg:w-14 object-contain transition-transform duration-300 group-hover:scale-105"
      />

      <span className="flex flex-col justify-center leading-none">
        <span
          className={`font-display text-[1.1rem] font-bold leading-none tracking-[-0.015em] sm:text-[1.25rem] lg:text-[1.35rem] ${wordmark}`}
        >
          {site.name}
        </span>
        <span
          className={`eyebrow mt-1 text-[0.5rem] leading-none sm:mt-1.5 sm:text-[0.625rem] lg:text-[0.675rem] ${descriptor}`}
        >
          {site.descriptor}
        </span>
        <span className="sr-only">{site.name} — Home</span>
      </span>
    </Link>
  );
}
