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
      className={`group inline-flex items-center gap-3.5 sm:gap-4.5 ${className}`}
    >
      <Image
        src="/sandvlogo.png"
        alt=""
        aria-hidden
        width={64}
        height={64}
        priority
        className="h-11 w-11 shrink-0 sm:h-14 sm:w-14 lg:h-16 lg:w-16 object-contain transition-transform duration-300 group-hover:scale-105"
      />

      <span className="flex flex-col justify-center leading-none">
        <span
          className={`font-display text-[1.15rem] font-bold leading-none tracking-[-0.015em] sm:text-[1.4rem] lg:text-[1.55rem] ${wordmark}`}
        >
          {site.name}
        </span>
        <span
          className={`eyebrow mt-1 text-[0.55rem] leading-none sm:mt-1.5 sm:text-[0.675rem] lg:text-[0.725rem] ${descriptor}`}
        >
          {site.descriptor}
        </span>
        <span className="sr-only">{site.name} — Home</span>
      </span>
    </Link>
  );
}
