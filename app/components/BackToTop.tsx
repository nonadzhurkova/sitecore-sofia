"use client";

import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="inline-flex items-center gap-1.5 rounded-ctl text-sm text-muted transition-colors hover:text-ink"
    >
      Back to top <ArrowUp size={14} aria-hidden="true" />
    </button>
  );
}
