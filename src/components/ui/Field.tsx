import type { ReactNode } from "react";
import "./Field.css";

export type FieldProps = {
  /** Always visible. A field never loses its label (no placeholder-as-label). */
  label: string;
  /** Help shown under the label, for example the expected format. */
  hint?: string;
  /** Says what went wrong and how to fix it. Presence puts the field in the error state. */
  error?: string;
  /** Marks the field as required for screen readers and shows "(اختیاری)" on the others when `optionalLabel` is set. */
  required?: boolean;
  optional?: boolean;
};

/** Wires label, hint and error to a control through ids. Used by every form control. */
export function FieldShell({
  id,
  label,
  hint,
  error,
  optional,
  children,
}: FieldProps & { id: string; children: ReactNode }) {
  return (
    <div className="ds-field" data-invalid={error ? "true" : undefined}>
      <label className="ds-field__label" htmlFor={id}>
        {label}
        {optional && <span className="ds-field__optional"> (اختیاری)</span>}
      </label>
      {hint && (
        <p className="ds-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p className="ds-field__error" id={`${id}-error`}>
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" focusable="false">
            <circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M8 4.5v4.2M8 11.3v.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}

/** `aria-describedby` and `aria-invalid` for the control inside a FieldShell. */
export function describedBy(id: string, { hint, error }: Pick<FieldProps, "hint" | "error">) {
  const ids = [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return { "aria-describedby": ids || undefined, "aria-invalid": error ? true : undefined } as const;
}
