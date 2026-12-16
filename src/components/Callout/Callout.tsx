import { forwardRef } from "react";
import "./Callout.css";

export interface CalloutProps {
  /** The first line, 18pt semibold. Figma 232:2131 "Your reservation". */
  title: string;
  /** The status word, 12pt semibold in the danger role. Figma 232:2135 "CANCELED". */
  status: string;
  /** The listing name, 16pt semibold. Figma 232:2137 "tiny house, tiny farm". */
  listing: string;
  /** The whole code line, 12pt regular. Figma 232:2138 "Reservation code: XMPQKAPZ6D". */
  code: string;
  /** Documented page-layout hook only. It never restyles the callout's internals. */
  className?: string;
}

/**
 * Figma "Callouts" 424:10809 (a frame, not a component set), 361x165, one look only.
 * Display only, so there is no button, no link, no callback, no focus ring and no Tab stop.
 *
 * The 108x72 block is the source's own empty gray rectangle, not a picture. #DDDDDD exists in this
 * kit only as --color-border, so that token carries the fill — exact value, no near color.
 */
export const Callout = forwardRef<HTMLDivElement, CalloutProps>(function Callout(
  { title, status, listing, code, className },
  ref,
) {
  const classes = ["ds-callout", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-callout">
      <div className="ds-callout__content">
        <p className="ds-callout__title">{title}</p>
        <div className="ds-callout__details">
          <div className="ds-callout__media" aria-hidden="true" />
          <div className="ds-callout__summary">
            <p className="ds-callout__status">{status}</p>
            <div className="ds-callout__body">
              <p className="ds-callout__listing">{listing}</p>
              <p className="ds-callout__code">{code}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
