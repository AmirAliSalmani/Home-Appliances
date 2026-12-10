"use client";

import { useId, type ComponentPropsWithoutRef } from "react";
import { describedBy, FieldShell, type FieldProps } from "./Field";

/** A native select (best on phones) with our styling and an arrow drawn in CSS. */
export function Select({
  label,
  hint,
  error,
  required,
  optional,
  className = "",
  children,
  ...rest
}: FieldProps & Omit<ComponentPropsWithoutRef<"select">, "id" | "required">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional}>
      <span className="ds-control ds-control--select">
        <select {...rest} {...describedBy(id, { hint, error })} id={id} required={required} className={`ds-input ${className}`.trim()}>
          {children}
        </select>
      </span>
    </FieldShell>
  );
}
