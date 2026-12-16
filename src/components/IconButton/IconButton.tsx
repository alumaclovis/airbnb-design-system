import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./IconButton.css";

export type IconButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Figma: Variant */
  variant?: IconButtonVariant;
  /** Figma: Size */
  size?: IconButtonSize;
  /** Figma: Icon — if not given, `children` is used as the icon. */
  icon?: ReactNode;
  /**
   * What the button does. The button has no visible text, so this becomes its accessible name (aria-label) and its tooltip (title).
   * If you leave it out, a screen reader only says "button".
   */
  label: string;
  children?: ReactNode;
}

/** The glyph the Figma part (node 393:9507) shows in every Size L variant, copied path for path. */
const FigmaDefaultIcon = (
  <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true" focusable="false">
    <path
      d="M18.75 10C18.75 14.8325 14.8325 18.75 10 18.75C5.16751 18.75 1.25 14.8325 1.25 10C1.25 5.16751 5.16751 1.25 10 1.25C14.8325 1.25 18.75 5.16751 18.75 10Z"
      stroke="currentColor"
      strokeWidth="1.5"
    />
    <path
      d="M16.5375 16.0125C15.55 14.2563 13.875 12.95 11.875 12.4312V11.9813C12.9937 11.3313 13.75 10.1313 13.75 8.75C13.75 6.68125 12.0687 5 10 5C7.93125 5 6.25 6.68125 6.25 8.75C6.25 10.1375 7.00625 11.3375 8.125 11.9813V12.4312C6.15 12.4437 4.48125 13.725 3.4875 15.9563"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

/** A button that shows only an icon. It is square, and `label` is its accessible name. */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = "primary", size = "md", icon, label, className, children, type = "button", ...rest },
  ref,
) {
  const classes = ["ds-iconbutton", `ds-iconbutton--${variant}`, `ds-iconbutton--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button ref={ref} type={type} className={classes} data-testid="ds-iconbutton" aria-label={label} title={label} {...rest}>
      <span className="ds-iconbutton__icon" aria-hidden>
        {icon ?? children ?? FigmaDefaultIcon}
      </span>
    </button>
  );
});
