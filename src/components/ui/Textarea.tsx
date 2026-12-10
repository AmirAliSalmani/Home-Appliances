"use client";

import { useId, type ComponentPropsWithoutRef } from "react";
import { describedBy, FieldShell, type FieldProps } from "./Field";

export function Textarea({
  label,
  hint,
  error,
  required,
  optional,
  className = "",
  ...rest
}: FieldProps & Omit<ComponentPropsWithoutRef<"textarea">, "id" | "required">) {
  const id = useId();
  return (
    <FieldShell id={id} label={label} hint={hint} error={error} optional={optional}>
      <textarea {...rest} {...describedBy(id, { hint, error })} id={id} required={required} className={`ds-input ds-input--area ${className}`.trim()} />
    </FieldShell>
  );
}
