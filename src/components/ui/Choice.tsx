"use client";

import { useId, type ComponentPropsWithoutRef, type ReactNode } from "react";
import "./Field.css";

type ChoiceProps = Omit<ComponentPropsWithoutRef<"input">, "type" | "id"> & { children: ReactNode; hint?: string };

function Choice({ kind, children, hint, className = "", ...rest }: ChoiceProps & { kind: "checkbox" | "radio" | "switch" }) {
  const id = useId();
  return (
    <div className="ds-choice">
      <input
        {...rest}
        id={id}
        type={kind === "radio" ? "radio" : "checkbox"}
        role={kind === "switch" ? "switch" : undefined}
        aria-describedby={hint ? `${id}-hint` : undefined}
        className={`ds-choice__input ds-choice__input--${kind} ${className}`.trim()}
      />
      <label htmlFor={id} className="ds-choice__label">
        {children}
        {hint && (
          <span className="ds-choice__hint" id={`${id}-hint`}>
            {hint}
          </span>
        )}
      </label>
    </div>
  );
}

export const Checkbox = (p: ChoiceProps) => <Choice kind="checkbox" {...p} />;
export const Radio = (p: ChoiceProps) => <Choice kind="radio" {...p} />;
/** A switch is for settings that take effect at once. For choices that need a Save, use a checkbox. */
export const Switch = (p: ChoiceProps) => <Choice kind="switch" {...p} />;

/** Groups radios or checkboxes under a visible legend. */
export function ChoiceGroup({ legend, hint, error, children }: { legend: string; hint?: string; error?: string; children: ReactNode }) {
  const id = useId();
  return (
    <fieldset className="ds-choicegroup" aria-describedby={[hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined}>
      <legend className="ds-field__label">{legend}</legend>
      {hint && (
        <p className="ds-field__hint" id={`${id}-hint`}>
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p className="ds-field__error" id={`${id}-error`}>
          <span>{error}</span>
        </p>
      )}
    </fieldset>
  );
}
