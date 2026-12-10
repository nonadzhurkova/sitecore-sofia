import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="hero-wash">
      <div className="mx-auto max-w-[1280px] px-6 py-28">
        <p className="font-mono text-sm text-muted">404</p>
        <h1 className="mt-3 max-w-2xl text-balance text-[clamp(36px,5vw,60px)]">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-slate">
          It may have moved, or the link may be wrong. Try the home page or browse past events.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-[22px] py-3.5 text-[15px] font-semibold leading-none text-white hover:bg-brand-dark"
          >
            Back to home <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            href="/past-events"
            className="inline-flex items-center rounded-full border border-line bg-white px-[22px] py-3.5 text-[15px] font-semibold leading-none text-ink shadow-1"
          >
            Past events
          </Link>
        </div>
      </div>
    </section>
  );
}
