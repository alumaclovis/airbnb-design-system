import type { ReactElement } from "react";
import { useText } from "../../lib/i18n";
import "./SearchBar.css";

export interface SearchBarProps {
  /** Value shown under the fixed "Where" label. Figma 418:8282 default: "Search destinations". */
  whereValue?: string;
  /** Value shown under the fixed "Check-in" label. Figma default: "Add dates". */
  checkInValue?: string;
  /** Value shown under the fixed "Check-out" label. Figma default: "Add dates". */
  checkOutValue?: string;
  /** Value shown under the fixed "Who" label. Figma default: "Add guests". */
  whoValue?: string;
  /** Called when the "Where" field is activated. Nothing else happens: Figma defines no action. */
  onWhereClick?: () => void;
  /** Called when the "Check-in" field is activated. */
  onCheckInClick?: () => void;
  /** Called when the "Check-out" field is activated. */
  onCheckOutClick?: () => void;
  /** Called when the "Who" field is activated. */
  onWhoClick?: () => void;
  /** Called when the round search button is activated. */
  onSearchClick?: () => void;
  /**
   * What the round search button does. It has no visible text, so this becomes its accessible
   * name (aria-label) and its tooltip (title). Defaults to the kit's own "Search" string.
   */
  searchLabel?: string;
  /** Forwarded natively to all five buttons: they leave the Tab order and fire no callback. Figma defines no disabled look, so nothing changes visually. */
  disabled?: boolean;
  className?: string;
}

/** One of the three hairline separators, copied from the Figma asset `imgLine11` (a 25x1 line rotated 90 degrees). */
function Separator(): ReactElement {
  return (
    <svg
      className="ds-searchbar__divider"
      viewBox="0 0 1 25"
      width="1"
      height="25"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <line x1="0.5" y1="0" x2="0.5" y2="25" />
    </svg>
  );
}

/**
 * Trip search bar: Where / Check-in / Check-out / Who plus a round search button.
 *
 * Figma node 418:8282 (base state only). The four labels are fixed by the design; the four values
 * are props so a page can show real data. Each of the five targets is a real button element that
 * reports its own click — nothing is launched, because Figma defines no action.
 */
export function SearchBar({
  whereValue = "Search destinations",
  checkInValue = "Add dates",
  checkOutValue = "Add dates",
  whoValue = "Add guests",
  onWhereClick,
  onCheckInClick,
  onCheckOutClick,
  onWhoClick,
  onSearchClick,
  searchLabel,
  disabled,
  className,
}: SearchBarProps) {
  const t = useText();
  const label = searchLabel ?? t.search;
  const classes = ["ds-searchbar", className].filter(Boolean).join(" ");

  return (
    <div className={classes} data-testid="ds-searchbar">
      <button type="button" className="ds-searchbar__field" disabled={disabled} onClick={onWhereClick}>
        <span className="ds-searchbar__label">Where</span>
        <span className="ds-searchbar__value">{whereValue}</span>
      </button>
      <Separator />
      <button type="button" className="ds-searchbar__field" disabled={disabled} onClick={onCheckInClick}>
        <span className="ds-searchbar__label">Check-in</span>
        <span className="ds-searchbar__value">{checkInValue}</span>
      </button>
      <Separator />
      <button type="button" className="ds-searchbar__field" disabled={disabled} onClick={onCheckOutClick}>
        <span className="ds-searchbar__label">Check-out</span>
        <span className="ds-searchbar__value">{checkOutValue}</span>
      </button>
      <Separator />
      <button type="button" className="ds-searchbar__field" disabled={disabled} onClick={onWhoClick}>
        <span className="ds-searchbar__label">Who</span>
        <span className="ds-searchbar__value">{whoValue}</span>
      </button>
      <button
        type="button"
        className="ds-searchbar__search"
        aria-label={label}
        title={label}
        disabled={disabled}
        onClick={onSearchClick}
      >
        <svg
          className="ds-searchbar__search-icon"
          viewBox="0 0 48 48"
          width="48"
          height="48"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle className="ds-searchbar__search-disc" cx="24" cy="24" r="24" />
          <circle className="ds-searchbar__search-glyph" cx="22.5" cy="22.5" r="5.98611" strokeWidth="2.97222" />
          <line
            className="ds-searchbar__search-glyph"
            x1="31.9492"
            y1="32.5508"
            x2="25.5852"
            y2="26.1869"
            strokeWidth="2.97222"
          />
        </svg>
      </button>
    </div>
  );
}
