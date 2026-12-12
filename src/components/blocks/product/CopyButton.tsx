"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Copies a piece of text and says so. `text` is the thing copied; `children` is the visible label; `done` replaces it for two seconds.
 * Clipboard access can be refused (older browsers, plain http), in which case the button says it could not copy rather than pretending.
 */
export function CopyButton({ text, label, done = "کپی شد", failed = "کپی نشد", className = "ds-copy", children }: { text: string; label: string; done?: string; failed?: string; className?: string; children?: React.ReactNode }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("done");
    } catch {
      setState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button type="button" className={className} onClick={copy} aria-label={label} data-state={state}>
      <span aria-hidden="true">{state === "done" ? done : state === "failed" ? failed : (children ?? label)}</span>
      <span className="ds-visually-hidden" role="status">
        {state === "done" ? done : state === "failed" ? failed : ""}
      </span>
    </button>
  );
}
