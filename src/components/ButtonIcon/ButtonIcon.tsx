import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import "./ButtonIcon.css";

export type ButtonIconType = "profile" | "menu" | "search" | "redirect" | "previous" | "next";

export interface ButtonIconProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  /** Figma: Type */
  type?: ButtonIconType;
  /**
   * What the button does. The button shows only a glyph, so this becomes its accessible name (aria-label) and its tooltip (title).
   */
  label: string;
}

/**
 * Figma "Button Icon" 420:8330, six Type variants at 24x24. Path data, stroke width and
 * per-type offsets are copied from the kit facts SVG sources without scaling.
 */
const glyphs: Record<ButtonIconType, ReactNode> = {
  profile: (
    <g transform="translate(1.25 1.25)">
      <path
        d="M20.75 10.75C20.75 16.2728 16.2728 20.75 10.75 20.75C5.22715 20.75 0.75 16.2728 0.75 10.75C0.75 5.22715 5.22715 0.75 10.75 0.75C16.2728 0.75 20.75 5.22715 20.75 10.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M18.595 17.965C17.41 15.8575 15.4 14.29 13 13.6675V13.1275C14.3425 12.3475 15.25 10.9075 15.25 9.25C15.25 6.7675 13.2325 4.75 10.75 4.75C8.2675 4.75 6.25 6.7675 6.25 9.25C6.25 10.915 7.1575 12.355 8.5 13.1275V13.6675C6.13 14.2825 4.1275 15.82 2.935 17.8975"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </g>
  ),
  menu: (
    <g transform="translate(2 5.25)">
      <path d="M0 6.46429H20M0 12.1786H20M0 0.75H20" stroke="currentColor" strokeWidth="1.5" />
    </g>
  ),
  search: (
    <g transform="translate(2 2)">
      <path d="M12.9163 12.9163L19.1663 19.1663" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M15.0001 7.91675C15.0001 11.8288 11.8288 15.0001 7.91675 15.0001C4.00475 15.0001 0.833438 11.8288 0.833438 7.91675C0.833438 4.00475 4.00475 0.833438 7.91675 0.833438C11.8288 0.833438 15.0001 4.00475 15.0001 7.91675Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </g>
  ),
  redirect: (
    <path
      d="M21.5593 12H2M13.2842 3L21.785 11.475C21.9228 11.6152 22 11.8037 22 12C22 12.1963 21.9228 12.3848 21.785 12.525L13.2842 21"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
  previous: (
    <path
      d="M16.5 22L6.74673 12.5833C6.58858 12.4276 6.5 12.2181 6.5 12C6.5 11.7819 6.58858 11.5724 6.74673 11.4167L16.5 2"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
  next: (
    <path
      d="M6 2L16.7286 11.4167C16.9026 11.5724 17 11.7819 17 12C17 12.2181 16.9026 12.4276 16.7286 12.5833L6 22"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  ),
};

/** A 24x24 button that shows one Figma "Button Icon" glyph. `label` is its accessible name. */
export const ButtonIcon = forwardRef<HTMLButtonElement, ButtonIconProps>(function ButtonIcon(
  { type = "profile", label, disabled, className, ...rest },
  ref,
) {
  const classes = ["ds-buttonicon", `ds-buttonicon--${type}`, className].filter(Boolean).join(" ");

  return (
    <button
      ref={ref}
      type="button"
      className={classes}
      data-testid="ds-buttonicon"
      aria-label={label}
      title={label}
      disabled={disabled}
      {...rest}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        {glyphs[type]}
      </svg>
    </button>
  );
});
