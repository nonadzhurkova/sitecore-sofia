"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { LINKEDIN_GROUP_URL } from "../data/site-config";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/materials", label: "Materials" },
  { href: "/past-events", label: "Past Events" },
  { href: "/blogs", label: "Blog" },
  { href: "/community", label: "Community" },
];

const btnPrimary =
  "inline-flex items-center justify-center gap-2 rounded-full bg-brand font-semibold text-white transition-colors hover:bg-brand-dark";

function Logo() {
  return (
    <Link href="/" aria-label="Sitecore Sofia User Group home" className="flex items-center">
      <Image
        src="/logo-sitecore-sofia.png"
        alt="Sitecore Sofia User Group"
        width={109}
        height={34}
        priority
        className="h-[34px] w-auto"
      />
    </Link>
  );
}

export default function Header({ hasUpcoming }: { hasUpcoming: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hash, setHash] = useState("");
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  const cta = hasUpcoming
    ? { href: "/#upcoming", label: "Upcoming event", external: false }
    : { href: LINKEDIN_GROUP_URL, label: "Follow on LinkedIn", external: true };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    burgerRef.current?.focus();
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Scroll lock, Escape to close, focus trap while the full-screen menu is open.
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const menu = menuRef.current;
    const focusables = () =>
      Array.from(menu?.querySelectorAll<HTMLElement>("a[href], button") ?? []);
    focusables()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, closeMenu]);

  function isActive(href: string) {
    if (href === "/#about") return pathname === "/" && hash === "#about";
    return pathname === href || pathname.startsWith(href + "/");
  }

  const ctaProps = cta.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-ctl focus:bg-ink focus:px-4 focus:py-2.5 focus:text-white"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-[14px] backdrop-saturate-150 transition-colors duration-200 ${
          scrolled ? "border-line bg-white/95" : "border-transparent bg-white/85"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1120px] items-center gap-5 px-6">
          <Logo />

          <nav aria-label="Primary" className="hidden gap-2 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className="rounded-full px-3 py-1.5 text-[15px] font-medium leading-6 text-slate transition-colors hover:bg-tint hover:text-ink aria-[current=page]:bg-tint aria-[current=page]:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            href={cta.href}
            {...ctaProps}
            className={`${btnPrimary} ml-auto hidden h-9 px-4 text-sm md:inline-flex`}
          >
            {cta.label}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>

          <button
            ref={burgerRef}
            type="button"
            onClick={() => setMenuOpen(true)}
            className="ml-auto grid h-10 w-10 place-items-center rounded-ctl border border-line bg-white text-ink md:hidden"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </header>
      {/* The header is fixed, so reserve its height in the page flow. */}
      <div aria-hidden="true" className="h-16" />

      {menuOpen && (
        <div
          ref={menuRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[150] flex flex-col bg-white md:hidden"
        >
          <div className="flex h-16 items-center gap-5 border-b border-line px-6">
            <Logo />
            <button
              type="button"
              onClick={closeMenu}
              className="ml-auto grid h-10 w-10 place-items-center rounded-ctl border border-line bg-white text-ink"
              aria-label="Close menu"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="flex flex-1 flex-col overflow-auto px-6 pb-6 pt-2">
            <nav aria-label="Mobile" className="flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="border-b border-line py-3.5 text-[30px] font-[450] tracking-[-0.03em] text-ink aria-[current=page]:text-brand-dark"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <Link
              href={cta.href}
              {...ctaProps}
              onClick={() => setMenuOpen(false)}
              className={`${btnPrimary} mt-auto h-12 px-5 text-base`}
            >
              {cta.label}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
