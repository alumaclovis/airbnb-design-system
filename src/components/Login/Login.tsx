import { useId } from "react";
import type { ReactElement } from "react";
import "./Login.css";

export interface LoginProps {
  /** Wording of the first target. Figma 418:3086 (`I418:3086;8:187`) reads "Become a Host". */
  hostLabel?: string;
  /**
   * What the globe target does. It has no visible text, so this becomes its accessible name
   * (aria-label) and its tooltip (title). Figma names it nowhere, so it is required and never
   * guessed: the page or the story supplies the words.
   */
  languageLabel: string;
  /**
   * What the pill target (hamburger + avatar) does. Required for the same reason as
   * `languageLabel`: no visible text and no name in the source.
   */
  menuLabel: string;
  /** Called when the "Become a Host" target is activated. Nothing else happens: Figma defines no action. */
  onHostClick?: () => void;
  /** Called when the globe target is activated. */
  onLanguageClick?: () => void;
  /** Called when the pill target is activated. */
  onMenuClick?: () => void;
  /** Forwarded natively to all three buttons: they leave the Tab order and fire no callback. Figma defines no disabled look, so nothing changes visually. */
  disabled?: boolean;
  className?: string;
}

/** Figma asset `imgFrame17` (node `I418:3086;6:761`): three 14px lines 4px apart, stroke 1.5. */
function Burger(): ReactElement {
  return (
    <svg
      className="ds-login__burger"
      viewBox="0 0 14 9.5"
      width="14"
      height="9.5"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0" y1="0.75" x2="14" y2="0.75" strokeWidth="1.5" />
      <line x1="0" y1="4.75" x2="14" y2="4.75" strokeWidth="1.5" />
      <line x1="0" y1="8.75" x2="14" y2="8.75" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Figma assets `imgEllipse11` + `imgEllipse12` + `imgLine8` (nodes `6:803`, `6:804`, `6:806`).
 * The source lays the glyph out in a 16x16 box, but each 1.5px stroke sits centred on its path, so
 * the painted asset is 17.5x17.5 — that asset box is what is rendered here, in the asset's own
 * coordinates. The equator stays at the source's y 9, one pixel below the circle's centre.
 */
function Globe(): ReactElement {
  return (
    <svg
      className="ds-login__globe-icon"
      viewBox="0 0 17.5 17.5"
      width="17.5"
      height="17.5"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="8.75" cy="8.75" r="8" strokeWidth="1.5" />
      <ellipse cx="8.75" cy="8.75" rx="3" ry="8" strokeWidth="1.5" />
      <line x1="0.75" y1="9.75" x2="16.75" y2="9.75" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Figma assets `imgGroup3` (30px disc), `imgGroup5` (the 24.375px clip) and `imgGroup6` (head and
 * body) from node `I418:3086;6:789`. `imgGroup5`'s disc only clips the figure; it is never painted.
 */
function Avatar({ clipId }: { clipId: string }): ReactElement {
  return (
    <svg
      className="ds-login__avatar-icon"
      viewBox="0 0 30 30"
      width="30"
      height="30"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="ds-login__avatar-disc" cx="15" cy="15" r="15" />
      <clipPath id={clipId}>
        <circle cx="15" cy="15" r="12.1875" />
      </clipPath>
      <g className="ds-login__avatar-figure" clipPath={`url(#${clipId})`}>
        <circle cx="15" cy="13.1225" r="6.5625" />
        <circle cx="15" cy="29.0625" r="11.25" />
      </g>
    </svg>
  );
}

/** Figma asset `imgEllipse8` (node `I418:3086;6:792`): 12px dot with a 1px ring. Always drawn (plan Q-06). */
function Badge(): ReactElement {
  return (
    <svg
      className="ds-login__badge"
      viewBox="0 0 12 12"
      width="12"
      height="12"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle className="ds-login__badge-dot" cx="6" cy="6" r="5.5" strokeWidth="1" />
    </svg>
  );
}

/**
 * Header action cluster: a "Become a Host" target, a globe target and a pill target with a
 * hamburger plus an avatar carrying a notification dot.
 *
 * Figma node 418:3086 (base state only, 249x38). All three targets are real buttons that report
 * their own click — nothing opens or navigates, because the source defines no action. The three
 * inner areas are drawn here from the Figma SVG geometry: no kit part is imported (plan §4).
 */
export function Login({
  hostLabel = "Become a Host",
  languageLabel,
  menuLabel,
  onHostClick,
  onLanguageClick,
  onMenuClick,
  disabled,
  className,
}: LoginProps) {
  // One clip id per rendered instance, so two clusters on a page do not share one <clipPath>.
  const clipId = `ds-login-avatar-clip-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const classes = ["ds-login", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-login">
      <button type="button" className="ds-login__host" disabled={disabled} onClick={onHostClick}>
        <span className="ds-login__host-label">{hostLabel}</span>
      </button>
      <button
        type="button"
        className="ds-login__language"
        aria-label={languageLabel}
        title={languageLabel}
        disabled={disabled}
        onClick={onLanguageClick}
      >
        <Globe />
      </button>
      <button
        type="button"
        className="ds-login__menu"
        aria-label={menuLabel}
        title={menuLabel}
        disabled={disabled}
        onClick={onMenuClick}
      >
        <Burger />
        <span className="ds-login__avatar">
          <Avatar clipId={clipId} />
          <Badge />
        </span>
      </button>
    </div>
  );
}
