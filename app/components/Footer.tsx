import Image from "next/image";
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

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-4 font-mono text-xs font-medium uppercase tracking-wider text-muted">
        {title}
      </h2>
      <ul className="space-y-3">{children}</ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24 w-full border-t border-line bg-tint">
      <div className="mx-auto w-full max-w-6xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-block" aria-label="Sitecore Sofia User Group, home">
              <Image
                src="/logo-sitecore-sofia.png"
                alt="Sitecore Sofia User Group"
                width={109}
                height={34}
              />
            </Link>
            <p className="mt-4 max-w-xs text-[15px] text-slate">
              Sofia&apos;s Sitecore community — real people, real code, real talk.
            </p>
          </div>

          <Column title="Site">
            {site.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </Column>

          <Column title="Connect">
            {connect.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {l.label}
                  <ArrowUpRight size={14} aria-hidden="true" className="text-muted" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </Column>

          <Column title="Sitecore">
            {resources.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {l.label}
                  <ArrowUpRight size={14} aria-hidden="true" className="text-muted" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </Column>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Sitecore Sofia User Group. All rights reserved.
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
