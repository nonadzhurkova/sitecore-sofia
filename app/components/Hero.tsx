import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FlowLines from "./FlowLines";
import { LINKEDIN_GROUP_URL } from "../data/site-config";

const btn =
  "inline-flex items-center gap-2 rounded-full px-[22px] py-3.5 text-[15px] font-semibold leading-none transition-[background,box-shadow] duration-200";

export default function Hero({ hasUpcoming }: { hasUpcoming: boolean }) {
  return (
    <section className="hero-wash relative overflow-hidden">
      <FlowLines lineCount={28} intensity={0.55} speed={0.8} className="flow-mask-hero" />
      <div className="relative z-10 mx-auto grid max-w-[1120px] items-center gap-12 px-6 pb-20 pt-12 md:grid-cols-[1.3fr_0.8fr] md:pb-24 md:pt-20">
        <div>
          <h1 className="text-balance text-[clamp(40px,9vw,52px)] md:text-[clamp(44px,4.4vw,58px)]">
            Welcome to Sitecore Sofia User Group
          </h1>
          <p className="mt-5 max-w-[520px] text-balance text-xl text-slate">
            Sofia&apos;s Sitecore community — real people, real code, real talk.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {hasUpcoming ? (
              <Link
                href="#upcoming"
                className={`${btn} bg-brand text-white shadow-[0_1px_1px_rgb(0_0_0/0.1),0_6px_14px_-4px_rgb(228_35_37/0.45)] hover:bg-brand-dark`}
              >
                View upcoming event <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : (
              <a
                href={LINKEDIN_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btn} bg-brand text-white shadow-[0_1px_1px_rgb(0_0_0/0.1),0_6px_14px_-4px_rgb(228_35_37/0.45)] hover:bg-brand-dark`}
              >
                Follow on LinkedIn <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
            <Link
              href="/past-events"
              className={`${btn} border border-line bg-white text-ink shadow-1 hover:border-[#cbd3dd]`}
            >
              Past events
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3.1] overflow-hidden rounded-panel bg-line shadow-3 md:rotate-[1.5deg]">
          <Image
            src="/sofia.jpg"
            alt="Alexander Nevsky Cathedral in Sofia"
            fill
            priority
            sizes="(min-width: 768px) 38vw, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(135deg,rgb(91_75_183/0.18),transparent_45%,rgb(228_35_37/0.18))]"
          />
        </div>
      </div>
    </section>
  );
}
