import Link from "next/link";

/** The star mark from the community logo, as inline SVG so it stays crisp at any size. */
export function LogoMark({ className = "size-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <path
        fill="var(--color-brand)"
        fillRule="evenodd"
        stroke="var(--color-brand)"
        strokeWidth="2"
        strokeLinejoin="round"
        d="M32.00 3.00 L40.49 11.49 L52.51 11.49 L52.51 23.51 L61.00 32.00 L52.51 40.49 L52.51 52.51 L40.49 52.51 L32.00 61.00 L23.51 52.51 L11.49 52.51 L11.49 40.49 L3.00 32.00 L11.49 23.51 L11.49 11.49 L23.51 11.49 Z M32.00 17.50 L36.25 21.75 L42.25 21.75 L42.25 27.75 L46.50 32.00 L42.25 36.25 L42.25 42.25 L36.25 42.25 L32.00 46.50 L27.75 42.25 L21.75 42.25 L21.75 36.25 L17.50 32.00 L21.75 27.75 L21.75 21.75 L27.75 21.75 Z"
      />
    </svg>
  );
}

/** Mark + live-text wordmark. Text is real HTML, so it uses the site font and is selectable. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Sitecore Sofia User Group, home"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      <LogoMark />
      <span aria-hidden="true" className="h-8 w-px bg-ink/80" />
      <span aria-hidden="true" className="text-[13px] font-extrabold uppercase leading-[1.1] tracking-[-0.01em] text-ink">
        Sitecore Sofia
        <br />
        User Group
      </span>
    </Link>
  );
}
