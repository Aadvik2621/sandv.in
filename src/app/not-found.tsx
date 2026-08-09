import Link from "next/link";
import Button from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-paper py-20">
      <div className="mx-auto max-w-[88rem] px-gutter">
        <p className="eyebrow mb-6 text-amber-700 font-semibold tracking-wider">
          Error 404
        </p>
        <h1 className="max-w-2xl text-[length:var(--text-display-2)] text-navy-900 font-bold">
          This page could not be found.
        </h1>
        <p className="mt-6 max-w-md text-[length:var(--text-lead)] text-ink-2">
          The page may have moved. The firm&rsquo;s services, partners and
          Knowledge Bank are all reachable from the menu.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="/" variant="amber">
            Back to Home
          </Button>
          <Button href="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
        <p className="mt-10 text-sm text-ink-3">
          Looking for the reference library?{" "}
          <Link
            href="/knowledge"
            className="text-amber-700 underline underline-offset-4 hover:text-amber-800"
          >
            Go to the Knowledge Bank
          </Link>
        </p>
      </div>
    </section>
  );
}
