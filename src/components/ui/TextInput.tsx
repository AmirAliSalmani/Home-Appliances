"use client";

import { useId, type ComponentPropsWithoutRef } from "react";
import { describedBy, FieldShell, type FieldProps } from "./Field";

type TextInputProps = FieldProps &
  Omit<ComponentPropsWithoutRef<"input">, "id" | "required"> & {
    /** Unit shown after the value, such as "سانتی‌متر". */
    unit?: string;
    /** Numbers, phone numbers, codes: typed left to right, digits shown as typed. */
    ltr?: boolean;
  };

export function TextInput({ label, hint, error, required, optional, unit, ltr, className = "", ...rest }: TextInputProps) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional}>
      <span className="ds-control" data-unit={unit ? "true" : undefined}>
        <input
          {...rest}
          {...describedBy(id, { hint, error })}
          id={id}
          required={required}
          dir={ltr ? "ltr" : rest.dir}
          className={`ds-input ${ltr ? "ds-input--ltr" : ""} ${className}`.trim()}
        />
        {unit && <span className="ds-control__unit">{unit}</span>}
      </span>
    </FieldShell>
  );
}
