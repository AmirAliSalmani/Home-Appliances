"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { Chip } from "@/components/ui/Chip";
import { motionAllowed, SCENE_PLAYED_KEY } from "@/lib/motion";
import { FINISH_KEY, finishIndex, finishes } from "./finishes";
import "./LivingKitchen.css";

type Appliance = "flame" | "hood" | "tap" | "oven";

const LABEL: Record<Appliance, { name: string; on: string; off: string }> = {
  flame: { name: "شعله", on: "شعله روشن شد", off: "شعله خاموش شد" },
  hood: { name: "هود", on: "هود روشن شد", off: "هود خاموش شد" },
  tap: { name: "شیر آب", on: "آب باز شد", off: "آب بسته شد" },
  oven: { name: "چراغ فر", on: "چراغ فر روشن شد", off: "چراغ فر خاموش شد" },
};
const ORDER: Appliance[] = ["flame", "hood", "tap", "oven"];

/** The water stops by itself so nothing runs forever. */
const TAP_SECONDS = 4;

/**
 * The interactive layer of the home-page hero. The drawing (server HTML) is passed in as `scene`; this component only
 * flips data attributes on its wrapper and renders the controls: one toggle button per appliance and the finish picker.
 * Clicking the drawing itself does the same as the buttons, as a convenience for pointer and touch users.
 */
export function LivingKitchen({ scene }: { scene: ReactNode }) {
  const [on, setOn] = useState<Record<Appliance, boolean>>({ flame: false, hood: false, tap: false, oven: false });
  const [finish, setFinish] = useState(0);
  const [touched, setTouched] = useState(false);
  const [message, setMessage] = useState("");
  const tapTimer = useRef<number | undefined>(undefined);

  const set = useCallback((key: Appliance, value: boolean, announce: boolean) => {
    setOn((s) => ({ ...s, [key]: value }));
    if (announce) setMessage(value ? LABEL[key].on : LABEL[key].off);
    if (key === "tap") {
      window.clearTimeout(tapTimer.current);
      if (value) tapTimer.current = window.setTimeout(() => setOn((s) => ({ ...s, tap: false })), TAP_SECONDS * 1000);
    }
  }, []);

  const toggle = (key: Appliance) => {
    setTouched(true);
    set(key, !on[key], true);
  };

  // Remembered finish, and the one-time entrance (hood light, then flame) on the first visit of a session.
  useEffect(() => {
    const stored = finishIndex(sessionStorage.getItem(FINISH_KEY));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only storage after hydration
    if (stored) setFinish(stored);

    const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const allowed = motionAllowed({
      reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      saveData: nav.connection?.saveData,
      deviceMemory: nav.deviceMemory,
    });
    if (!allowed || sessionStorage.getItem(SCENE_PLAYED_KEY)) return;
    sessionStorage.setItem(SCENE_PLAYED_KEY, "1");
    const timers = [window.setTimeout(() => set("hood", true, false), 500), window.setTimeout(() => set("flame", true, false), 1000)];
    return () => timers.forEach(window.clearTimeout);
  }, [set]);

  useEffect(() => () => window.clearTimeout(tapTimer.current), []);

  const onScene = (e: MouseEvent) => {
    const hit = (e.target as Element).closest<SVGElement>("[data-hit]");
    if (hit) toggle(hit.dataset.hit as Appliance);
  };

  const choose = (i: number) => {
    setFinish(i);
    setTouched(true);
    sessionStorage.setItem(FINISH_KEY, finishes[i]!.slug);
  };

  return (
    <div
      className="ds-kitchen"
      data-flame={on.flame ? "on" : "off"}
      data-hood={on.hood ? "on" : "off"}
      data-tap={on.tap ? "on" : "off"}
      data-oven={on.oven ? "on" : "off"}
      data-touched={touched ? "true" : undefined}
      data-finish={finishes[finish]!.slug}
      style={{ "--kitchen-finish": finishes[finish]!.color } as CSSProperties}
    >
      <div className="ds-kitchen__stage" onClick={onScene}>
        {scene}
      </div>

      <div className="ds-kitchen__controls">
        <div role="group" aria-label="روشن کردن وسایل" className="ds-kitchen__switches">
          {ORDER.map((key) => (
            <Chip key={key} selected={on[key]} onClick={() => toggle(key)}>
              {LABEL[key].name}
            </Chip>
          ))}
        </div>

        <fieldset className="ds-kitchen__finish">
          <legend>رنگ کابینت: {finishes[finish]!.name}</legend>
          <div className="ds-kitchen__swatches">
            {finishes.map((f, i) => (
              <label key={f.slug} className="ds-kitchen__swatch" style={{ "--swatch": f.color } as CSSProperties}>
                <input type="radio" name="kitchen-finish" value={f.slug} checked={i === finish} onChange={() => choose(i)} />
                <span className="ds-kitchen__swatch-dot" aria-hidden="true" />
                <span className="ds-visually-hidden">{f.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="ds-visually-hidden" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
