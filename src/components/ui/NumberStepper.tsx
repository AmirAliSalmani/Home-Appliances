"use client";

import { useId, useState, type ComponentPropsWithoutRef } from "react";
import { clamp, parseNumberInput, stepValue } from "@/lib/stepper";
import { FieldShell, type FieldProps } from "./Field";

type StepperProps = FieldProps &
  Omit<ComponentPropsWithoutRef<"input">, "id" | "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step" | "required"> & {
    min?: number;
    max?: number;
    step?: number;
    defaultValue?: number;
    unit?: string;
    onValueChange?: (value: number) => void;
  };

/**
 * A typed number with minus and plus buttons. Typing accepts Persian digits and the value is normalised
 * on blur. The buttons are 44 px wide for thumbs. The value is announced as it changes.
 */
const faDigits = new Intl.NumberFormat("fa-IR", { useGrouping: false, maximumFractionDigits: 6 });
/** Persian digits for display; parsing accepts both Persian and Latin digits. */
const showDigits = (n: number) => faDigits.format(n);

export function NumberStepper({ label, hint, error, optional, min, max, step = 1, defaultValue = min ?? 0, unit, onValueChange, name, ...rest }: StepperProps) {
  const id = useId();
  const limits = { min, max, step };
  const [value, setValue] = useState(defaultValue);
  const [text, setText] = useState(showDigits(defaultValue));

  const commit = (next: number) => {
    setValue(next);
    setText(showDigits(next));
    onValueChange?.(next);
  };

  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional}>
      <div className="ds-stepper" data-invalid={error ? "true" : undefined}>
        <button type="button" className="ds-stepper__button" aria-label="کم کردن" disabled={min !== undefined && value <= min} onClick={() => commit(stepValue(value, -1, limits))}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        <input
          {...rest}
          id={id}
          name={name}
          className="ds-stepper__input ds-num"
          inputMode="decimal"
          dir="ltr"
          value={text}
          aria-describedby={[hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined}
          aria-invalid={error ? true : undefined}
          onChange={(e) => setText(e.target.value)}
          onBlur={() => {
            const parsed = parseNumberInput(text);
            commit(parsed === null ? value : clamp(parsed, limits));
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") { e.preventDefault(); commit(stepValue(value, 1, limits)); }
            if (e.key === "ArrowDown") { e.preventDefault(); commit(stepValue(value, -1, limits)); }
          }}
        />
        <button type="button" className="ds-stepper__button" aria-label="زیاد کردن" disabled={max !== undefined && value >= max} onClick={() => commit(stepValue(value, 1, limits))}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false"><path d="M3 8h10M8 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>
        {unit && <span className="ds-stepper__unit">{unit}</span>}
      </div>
      <span className="ds-visually-hidden" role="status" aria-live="polite">{`${value}${unit ? ` ${unit}` : ""}`}</span>
    </FieldShell>
  );
}
