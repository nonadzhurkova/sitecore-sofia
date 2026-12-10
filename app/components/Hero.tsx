import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TwistRibbons from "./TwistRibbons";
import { LINKEDIN_GROUP_URL } from "../data/site-config";

const btn =
  "inline-flex items-center gap-2 rounded-full px-[22px] py-3.5 text-[15px] font-semibold leading-none transition-[background,box-shadow] duration-200";

export default function Hero({ hasUpcoming }: { hasUpcoming: boolean }) {
  return (
    <section className="hero-wash relative overflow-hidden">
      <TwistRibbons className="rays-mask" />
      <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-12 px-6 pb-20 pt-12 md:min-h-[640px] md:grid-cols-[1.15fr_0.95fr] md:py-28">
        <div>
          <h1 className="text-balance text-[clamp(40px,9vw,52px)] md:text-[clamp(48px,5vw,68px)]">
            Welcome to Sitecore Sofia User Group
          </h1>
          <p className="mt-6 max-w-[560px] text-balance text-xl md:text-[22px] text-slate">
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

        <div className="rounded-[26px] border border-white/60 bg-[linear-gradient(135deg,rgb(255_255_255/0.7),rgb(228_35_37/0.5)_55%,rgb(255_255_255/0.5))] p-2 shadow-3 backdrop-blur-md md:rotate-[1.5deg]">
          <div className="relative aspect-[4/3.1] overflow-hidden rounded-[18px] bg-line">
            <Image
              src="/events/may-2026/gallery/PXL_20260527_090419995.TS-000.MP.jpg"
              alt="Community members smiling during a Sitecore Sofia meetup"
              fill
              priority
              sizes="(min-width: 768px) 42vw, 100vw"
              className="object-cover object-[30%_55%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(135deg,rgb(91_75_183/0.22),transparent_45%,rgb(228_35_37/0.22))]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
