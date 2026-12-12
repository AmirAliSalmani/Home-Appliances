"use client";

import { useSyncExternalStore } from "react";
import { motionAllowed, type MotionEnvironment } from "./motion";

type NavigatorExtras = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };

function readEnvironment(): MotionEnvironment {
  const nav = navigator as NavigatorExtras;
  return {
    reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    saveData: nav.connection?.saveData,
    deviceMemory: nav.deviceMemory,
  };
}

function subscribe(onChange: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * True when decorative motion may run. On the server and during hydration it is false,
 * so motion starts only after the client has checked the user's settings: a safe default
 * that also avoids hydration mismatches.
 */
export function useMotionAllowed(): boolean {
  return useSyncExternalStore(subscribe, () => motionAllowed(readEnvironment()), () => false);
}
