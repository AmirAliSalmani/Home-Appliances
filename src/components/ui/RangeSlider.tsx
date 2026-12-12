"use client";

import { useId, useState, type ComponentPropsWithoutRef } from "react";
import { FieldShell, type FieldProps } from "./Field";

const fa = new Intl.NumberFormat("fa-IR");

type RangeProps = FieldProps &
  Omit<ComponentPropsWithoutRef<"input">, "id" | "type" | "value" | "defaultValue" | "onChange" | "min" | "max" | "step"> & {
    min: number;
    max: number;
    step?: number;
    defaultValue?: number;
    unit?: string;
    onValueChange?: (value: number) => void;
  };

/** A native range input with the current value always shown in text, so it never depends on dragging precision. */
export function RangeSlider({ label, hint, error, optional, min, max, step = 1, defaultValue = min, unit, onValueChange, className = "", ...rest }: RangeProps) {
  const id = useId();
  const [value, setValue] = useState(defaultValue);
  const percent = ((value - min) / (max - min)) * 100;
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional}>
      <div className="ds-range">
        <input
          {...rest}
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          aria-describedby={hint ? `${id}-hint` : undefined}
          aria-valuetext={`${fa.format(value)}${unit ? ` ${unit}` : ""}`}
          style={{ "--ds-range-fill": `${percent}%` } as React.CSSProperties}
          className={`ds-range__input ${className}`.trim()}
          onChange={(e) => {
            const next = Number(e.target.value);
            setValue(next);
            onValueChange?.(next);
          }}
        />
        <output className="ds-range__value ds-num" htmlFor={id}>
          {fa.format(value)} {unit}
        </output>
      </div>
    </FieldShell>
  );
}
