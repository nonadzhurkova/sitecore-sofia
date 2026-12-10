import Link from "next/link";
import TwistRibbons from "./TwistRibbons";

interface Crumb {
  label: string;
  href?: string;
}

/** Header band for inner pages: breadcrumb, h1, short description. */
export default function PageHeader({
  title,
  description,
  crumbs,
  children,
}: {
  title: string;
  description?: string;
  crumbs: Crumb[];
  children?: React.ReactNode;
}) {
  return (
    <section className="hero-wash relative overflow-hidden border-b border-line">
      <TwistRibbons variant="page" animate={false} className="rays-mask" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-6 pb-16 pt-14 md:pb-20 md:pt-20">
        <nav aria-label="Breadcrumb" className="font-mono text-[13px] font-medium text-muted">
          <ol className="flex flex-wrap gap-x-2">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex gap-2">
                {c.href ? (
                  <Link href={c.href} className="hover:text-ink">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <span aria-hidden="true">/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-4 max-w-4xl text-[clamp(36px,5vw,60px)] text-balance">{title}</h1>
        {description && <p className="mt-4 max-w-xl text-lg text-slate md:text-xl">{description}</p>}
        {children}
      </div>
    </section>
  );
}
