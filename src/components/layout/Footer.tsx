import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/brand/Logo";
import {
  contact,
  copyright,
  footerLinks,
  footerUsefulLinks,
  site,
} from "@/content/site";

export default function Footer() {
  return (
    <footer className="bg-amber-600 text-white border-t-4 border-amber-700">
      <div className="mx-auto max-w-[88rem] px-gutter">
        {/* ---- Top: identity ---- */}
        <div className="border-b border-white/20 py-10">
          <div>
            <Logo invert />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-amber-100 font-medium">
              Established on {site.established}. Serving clients from Mylapore,
              Chennai.
            </p>
          </div>
        </div>

        {/* ---- Middle: three columns, matching original site layout ---- */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-14">
          <FooterCol title="Useful Links">
            <ul className="space-y-2">
              {footerUsefulLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-8 items-center gap-2 text-sm text-white/90 transition-colors hover:text-white hover:underline"
                  >
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-amber-200 opacity-70 transition-opacity group-hover:opacity-100"
                      aria-hidden
                    />
                    <span>{l.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 opacity-70 transition-opacity group-hover:opacity-100"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </FooterCol>

          <FooterCol title="Links">
            <ul className="space-y-2">
              {footerLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-8 items-center gap-2 text-sm text-white/90 transition-colors hover:text-white hover:underline"
                  >
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-amber-200 opacity-70"
                      aria-hidden
                    />
                    <span>{l.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </FooterCol>

          <FooterCol title="Contact Us">
            <address className="space-y-5 not-italic">
              <p className="flex gap-3 text-sm leading-relaxed text-white/90">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded bg-amber-700/80 text-white">
                  <MapPin className="h-4 w-4" aria-hidden />
                </span>
                <span>{contact.addressFooter}</span>
              </p>
              <p className="flex gap-3 text-sm leading-relaxed text-white/90">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded bg-amber-700/80 text-white">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <a
                    href={contact.phoneHref}
                    className="inline-block py-0.5 transition-colors hover:underline"
                  >
                    {contact.phoneFooter}
                  </a>
                  <br />
                  <span className="text-amber-100 text-xs">{contact.phoneNote}</span>
                </span>
              </p>
              <p className="flex gap-3 text-sm leading-relaxed text-white/90">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded bg-amber-700/80 text-white">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <span>
                  <a
                    href={contact.emailHref}
                    className="inline-block py-0.5 transition-colors hover:underline"
                  >
                    {contact.email}
                  </a>
                  <br />
                  <span className="text-amber-100 text-xs">Write Your Message</span>
                </span>
              </p>
            </address>

            <Link
              href="/query"
              className="mt-7 inline-flex min-h-11 items-center gap-2 bg-navy-900 px-6 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white shadow-md transition-colors hover:bg-navy-950"
            >
              {contact.messageCta}
            </Link>
          </FooterCol>
        </div>

        {/* ---- Bottom copyright ---- */}
        <div className="flex flex-col gap-2 border-t border-white/20 py-7 text-xs text-amber-100 sm:flex-row sm:items-center sm:justify-between">
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="eyebrow mb-6 flex items-center gap-2 text-base font-bold text-white uppercase tracking-wider">
        <span className="h-4 w-1 bg-white rounded-full" aria-hidden />
        {title}
      </h2>
      {children}
    </div>
  );
}
