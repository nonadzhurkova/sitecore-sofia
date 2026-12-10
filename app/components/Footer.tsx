import Logo from "./Logo";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LINKEDIN_GROUP_URL } from "../data/site-config";
import BackToTop from "./BackToTop";

const connect = [
  { label: "LinkedIn Group", href: LINKEDIN_GROUP_URL },
  { label: "Facebook Group", href: "https://www.facebook.com/groups/555972777367779/" },
  { label: "YouTube", href: "https://www.youtube.com/@SUGBulgaria" },
  {
    label: "Community Forum",
    href: "https://community.sitecore.com/community?id=community_forum&sys_id=55ac15e5c365ea90e813349f050131de",
  },
];

const resources = [
  { label: "Sitecore Community", href: "https://community.sitecore.com/" },
  { label: "Stack Exchange", href: "https://sitecore.stackexchange.com/" },
  { label: "Documentation", href: "https://doc.sitecore.com/" },
];

const site = [
  { label: "About", href: "/#about" },
  { label: "Materials", href: "/materials" },
  { label: "Past Events", href: "/past-events" },
  { label: "Blog", href: "/blogs" },
  { label: "Community", href: "/community" },
];

const linkCls =
  "inline-flex items-center gap-1 text-[15px] text-slate transition-colors hover:text-ink";

function External({ label, href }: { label: string; href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>
      {label}
      <ArrowUpRight size={14} aria-hidden="true" className="text-muted" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-16 w-full bg-tint">
      <div
        aria-hidden="true"
        className="h-px bg-[linear-gradient(90deg,transparent,var(--color-brand),var(--color-flow-orange),var(--color-flow-violet),transparent)] opacity-60"
      />
      <div className="mx-auto w-full max-w-[1280px] px-6 py-10">
        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Logo />
            <p className="text-[15px] text-slate">Real people, real code, real talk.</p>
          </div>
          <nav aria-label="Site">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {site.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 border-t border-line pt-6">
          <nav aria-label="Connect and Sitecore resources">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {[...connect, ...resources].map((l) => (
                <li key={l.href}>
                  <External {...l} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-6">
            <p className="text-sm text-muted">© {new Date().getFullYear()} Sitecore Sofia User Group</p>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}
