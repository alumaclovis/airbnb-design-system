import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Chip.css";

export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** The label text. Figma I422:10540;169:1567 "Motel". */
  children?: ReactNode;
}

/**
 * Figma "Chips" 422:10540 (a frame, not a component set), 78x40 at the source copy, one state only.
 * Static category label, so there is no button, no link, no focus ring and no Tab stop;
 * Figma defines no hover, pressed, focus or disabled look for it.
 */
export const Chip = forwardRef<HTMLSpanElement, ChipProps>(function Chip(
  { className, children, ...rest },
  ref,
) {
  const classes = ["ds-chip", className].filter(Boolean).join(" ");

  return (
    <span ref={ref} className={classes} data-testid="ds-chip" {...rest}>
      {children}
    </span>
  );
});
