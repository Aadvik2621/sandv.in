import type { Metadata } from "next";
import { Clock, Lock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { controlClass } from "@/components/form/Fields";

export const metadata: Metadata = {
  title: "Login",
  description:
    "Client and staff login for Sekaran & Venkatesh, Chartered Accountants, Chennai.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: false },
};

/**
 * The live /Login.aspx authenticates against the firm's ASP.NET back end,
 * which is out of scope for this rebuild. The form is presented faithfully
 * and points at the existing system so no one is left stranded.
 */
export default function LoginPage() {
  return (
    <>
      <PageHero
        eyebrow="Admin Portal"
        title="Client & Staff Access"
        standfirst="Secure authentication for client portals and firm management systems."
        crumbs={[{ label: "Login" }]}
      />

      <section className="bg-paper py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[88rem] px-gutter">
          <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
            <Reveal className="rounded-3xl border border-rule bg-white p-8 sm:p-10 shadow-sm flex flex-col justify-between">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-amber-100 text-amber-700 font-bold">
                  <Lock className="h-5 w-5" aria-hidden />
                </span>
                <h2 className="mt-6 font-display text-2xl font-bold text-navy-900">
                  Client Login
                </h2>

                <form className="mt-6 space-y-4" action="https://www.sandv.in/Login.aspx">
                  <div>
                    <label
                      htmlFor="username"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
                    >
                      User Name
                    </label>
                    <input
                      id="username"
                      name="username"
                      type="text"
                      placeholder="Username"
                      className="w-full rounded-xl border border-rule bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="password"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-navy-900"
                    >
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-rule bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-ink-3/50 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="min-h-11 w-full rounded-full bg-amber-500 px-7 text-xs font-bold uppercase tracking-widest text-white shadow-md transition-all hover:bg-amber-600 hover:shadow-lg"
                  >
                    Login
                  </button>
                </form>
              </div>

              <p className="mt-6 text-xs leading-relaxed text-ink-3 border-t border-rule pt-4">
                Sign-in is handled securely by the firm&rsquo;s existing system at
                sandv.in.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="rounded-3xl border border-rule bg-white p-8 sm:p-10 shadow-sm flex flex-col justify-between">
              <div>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-amber-100 text-amber-700 font-bold">
                  <Clock className="h-5 w-5" aria-hidden />
                </span>
                <h2 className="mt-6 font-display text-2xl font-bold text-navy-900">
                  Staff Time Sheet
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">
                  Staff time recording and project logs are accessible directly in the firm&rsquo;s time sheet application.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-rule">
                <a
                  href="https://sandv.in/Timesheet.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-navy-900 bg-navy-900 px-7 text-xs font-bold uppercase tracking-widest text-white transition-all hover:bg-navy-950 shadow-md"
                >
                  Open Time Sheet
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
