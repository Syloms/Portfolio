"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded border border-amber px-4 py-2 font-mono text-sm text-amber transition-colors hover:bg-amber hover:text-bg"
    >
      {copied ? "copied ✓" : "$ copy email"}
    </button>
  );
}