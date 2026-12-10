"use client";

import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";

const COOKIE = "sitecoreSofiaCookieConsent";
const GTM_ID = "GTM-T5QVDQB8";

type Choice = "granted" | "denied" | null;

function readChoice(): Choice {
  const m = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([^;]*)`));
  if (!m) return null;
  // "true" is what the previous banner library stored when a visitor accepted.
  if (m[1] === "granted" || m[1] === "true") return "granted";
  if (m[1] === "denied") return "denied";
  return null;
}

function store(choice: "granted" | "denied") {
  document.cookie = `${COOKIE}=${choice}; max-age=${60 * 60 * 24 * 365}; path=/; SameSite=Lax`;
}

function loadGtm() {
  if (document.getElementById("gtm-script")) return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

/** Loads Google Tag Manager only after the visitor accepts, and shows the choice card until then. */
export default function ConsentManager() {
  const [choice, setChoice] = useState<Choice | "unknown">("unknown");

  useEffect(() => {
    const c = readChoice();
    // The cookie only exists in the browser; reading it after mount avoids a hydration mismatch.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setChoice(c);
    if (c === "granted") loadGtm();
  }, []);

  function decide(c: "granted" | "denied") {
    store(c);
    setChoice(c);
    if (c === "granted") loadGtm();
  }

  if (choice !== null) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed inset-x-4 bottom-4 z-50 max-w-sm rounded-card border border-line bg-white p-5 shadow-3 sm:left-auto sm:right-6 sm:bottom-6"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-ctl bg-tint text-ink">
          <Cookie size={16} aria-hidden="true" />
        </span>
        <div>
          <p className="text-[15px] font-medium text-ink">Cookies</p>
          <p className="mt-1 text-sm text-slate">
            We&apos;d like to use analytics cookies to see which pages are useful. Nothing is loaded
            until you say yes.
          </p>
        </div>
      </div>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={() => decide("granted")}
          className="h-9 flex-1 rounded-full bg-brand px-4 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => decide("denied")}
          className="h-9 flex-1 rounded-full border border-line bg-white px-4 text-sm font-medium text-ink transition-colors hover:bg-tint"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
