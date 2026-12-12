"use client";

import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Icon } from "./Icon";
import type { IconName } from "./icon-paths.generated";
import "./Button.css";

type Variant = "primary" | "secondary" | "text";
type Size = "s" | "m" | "l";

type Shared = {
  variant?: Variant;
  size?: Size;
  /** Icon drawn before the label (the start side, which is the right in RTL). */
  icon?: IconName;
  fullWidth?: boolean;
  children?: ReactNode;
};

/** Class list shared by Button and ButtonLink so they can never look different. */
export function buttonClass({ variant = "primary", size = "m", fullWidth, iconOnly }: Shared & { iconOnly?: boolean }) {
  return [
    "ds-button",
    `ds-button--${variant}`,
    `ds-button--${size}`,
    fullWidth ? "ds-button--full" : "",
    iconOnly ? "ds-button--icon" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

type ButtonProps = Shared &
  Omit<ComponentPropsWithoutRef<"button">, "children"> & {
    /** Shows a spinner and blocks clicks while keeping the button's width. Announced to screen readers. */
    loading?: boolean;
    /** Text for screen readers while loading. */
    loadingLabel?: string;
    /** Icon-only buttons must have an accessible name. */
    label?: string;
  };

export function Button({
  variant,
  size,
  icon,
  fullWidth,
  loading = false,
  loadingLabel = "در حال ارسال",
  label,
  children,
  className = "",
  type = "button",
  disabled,
  ...rest
}: ButtonProps) {
  const iconOnly = !children;
  return (
    <button
      {...rest}
      type={type}
      className={`${buttonClass({ variant, size, fullWidth, iconOnly })} ${className}`.trim()}
      disabled={disabled}
      aria-disabled={loading || undefined}
      aria-busy={loading || undefined}
      aria-label={iconOnly ? label : undefined}
      data-loading={loading || undefined}
      onClick={loading ? (e) => e.preventDefault() : rest.onClick}
    >
      {icon && <Icon name={icon} size={20} />}
      {children && <span className="ds-button__label">{children}</span>}
      {loading && (
        <>
          <span className="ds-button__spinner" aria-hidden="true" />
          <span className="ds-visually-hidden" role="status">
            {loadingLabel}
          </span>
        </>
      )}
    </button>
  );
}

type ButtonLinkProps = Shared & Omit<ComponentPropsWithoutRef<typeof Link>, "children"> & { label?: string };

export function ButtonLink({ variant, size, icon, fullWidth, label, children, className = "", ...rest }: ButtonLinkProps) {
  const iconOnly = !children;
  return (
    <Link {...rest} className={`${buttonClass({ variant, size, fullWidth, iconOnly })} ${className}`.trim()} aria-label={iconOnly ? label : rest["aria-label"]}>
      {icon && <Icon name={icon} size={20} />}
      {children && <span className="ds-button__label">{children}</span>}
    </Link>
  );
}
