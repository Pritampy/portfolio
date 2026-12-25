"use client";

import * as React from "react";
import { Eye } from "lucide-react";

const NAMESPACE = "pritampy.web.app";
const KEY = "visits";

export function VisitorCount() {
  const [count, setCount] = React.useState<number | null>(null);

  React.useEffect(() => {
    let active = true;

    fetch(`https://abacus.jasoncameron.dev/hit/${NAMESPACE}/${KEY}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { value?: number } | null) => {
        if (!active || !data || typeof data.value !== "number") return;
        setCount(data.value);
      })
      .catch(() => {
        // Silently omit badge when offline or blocked by extensions.
      });

    return () => {
      active = false;
    };
  }, []);

  if (count === null) return null;

  return (
    <span
      aria-label={`${count.toLocaleString()} total visits`}
      className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-card px-2 py-0.5 font-mono text-[11px] tabular-nums text-muted-foreground"
    >
      <Eye className="size-3" aria-hidden="true" />
      <span>{count.toLocaleString()} visits</span>
    </span>
  );
}
