import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Callout } from "./Callout";

const meta = {
  title: "Components/Callout",
  component: Callout,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  args: {
    title: "Your reservation",
    status: "CANCELED",
    listing: "tiny house, tiny farm",
    code: "Reservation code: XMPQKAPZ6D",
  },
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The only look Figma defines (424:10809, variant "Cancelation"), at the source copy and the source
 * measurements. There is no hover, pressed, focus or disabled specimen, so no such story exists, and
 * the part's own fill is opaque white, so the default canvas needs no preview background.
 */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const callout = canvas.getByTestId("ds-callout");

    // Display only: no button, no link, nothing focusable, so no Tab stop and no ring.
    expect(callout.tagName).toBe("DIV");
    expect(callout.querySelector("button, a, input, select, textarea, [tabindex]")).toBeNull();
    await userEvent.tab();
    expect(callout).not.toHaveFocus();
    expect(callout.querySelector(":focus")).toBeNull();

    // No nested kit part and no icon or picture asset anywhere inside (plan sections 4 and 7).
    ["ds-text", "ds-icon", "ds-card", "ds-notification", "ds-button", "ds-iconbutton"].forEach((id) => {
      expect(callout.querySelector(`[data-testid="${id}"]`)).toBeNull();
    });
    expect(callout.querySelector("svg, img")).toBeNull();

    // Root: 361 wide, white raised surface, 1px #DDDDDD border, 12px corners, 24 padding.
    await expect(callout).toHaveStyle({
      display: "flex",
      alignItems: "flex-start",
      width: "361px",
      paddingTop: "24px",
      paddingRight: "24px",
      paddingBottom: "24px",
      paddingLeft: "24px",
      borderTopWidth: "1px",
      borderTopStyle: "solid",
      borderTopColor: "rgb(221, 221, 221)",
      borderRadius: "12px",
      backgroundColor: "rgb(255, 255, 255)",
    });

    // Content column: 24 between the title and the details row, growing to the root's inner width.
    const content = callout.querySelector(".ds-callout__content") as HTMLElement;
    await expect(content).toHaveStyle({
      flexDirection: "column",
      rowGap: "24px",
      flexGrow: "1",
      flexShrink: "0",
      flexBasis: "0px",
      minWidth: "1px",
    });

    // Title: 18/590 in the text role, wrapping, as wide as the details row below it.
    // The tracking token is 0px and Chrome reports a zero letter-spacing as "normal".
    const title = callout.querySelector(".ds-callout__title") as HTMLElement;
    expect(title.textContent).toBe("Your reservation");
    await expect(title).toHaveStyle({
      fontSize: "18px",
      fontWeight: "590",
      lineHeight: "normal",
      letterSpacing: "normal",
      color: "rgb(34, 34, 34)",
      wordBreak: "break-word",
    });

    // Details row: 16 between the gray block and the text column.
    const details = callout.querySelector(".ds-callout__details") as HTMLElement;
    await expect(details).toHaveStyle({ alignItems: "flex-start", columnGap: "16px" });
    expect(Math.round(title.getBoundingClientRect().width)).toBe(Math.round(details.getBoundingClientRect().width));

    // Gray block: 108x72, 12px corners, #DDDDDD — the source's empty rectangle, not a picture.
    const media = callout.querySelector(".ds-callout__media") as HTMLElement;
    await expect(media).toHaveStyle({
      flex: "0 0 auto",
      width: "108px",
      height: "72px",
      borderRadius: "12px",
      backgroundColor: "rgb(221, 221, 221)",
    });
    expect(media).toHaveAttribute("aria-hidden", "true");

    // Text column: 2 between the status word and the two lines below it, no wrapping.
    const summary = callout.querySelector(".ds-callout__summary") as HTMLElement;
    await expect(summary).toHaveStyle({
      flexDirection: "column",
      rowGap: "2px",
      whiteSpace: "nowrap",
      lineHeight: "normal",
      flexGrow: "1",
      flexShrink: "0",
      flexBasis: "0px",
      minWidth: "1px",
    });

    // Status: 12/590 in the danger role — the only red text in the part.
    const status = callout.querySelector(".ds-callout__status") as HTMLElement;
    expect(status.textContent).toBe("CANCELED");
    await expect(status).toHaveStyle({
      fontSize: "12px",
      fontWeight: "590",
      lineHeight: "normal",
      color: "rgb(193, 53, 21)",
    });

    // The two lines below it sit in a column of their own, 8 apart, both in the text role.
    const body = callout.querySelector(".ds-callout__body") as HTMLElement;
    await expect(body).toHaveStyle({ flexDirection: "column", rowGap: "8px", color: "rgb(34, 34, 34)" });
    const listing = callout.querySelector(".ds-callout__listing") as HTMLElement;
    const code = callout.querySelector(".ds-callout__code") as HTMLElement;
    expect(listing.textContent).toBe("tiny house, tiny farm");
    expect(code.textContent).toBe("Reservation code: XMPQKAPZ6D");
    await expect(listing).toHaveStyle({ fontSize: "16px", fontWeight: "590", color: "rgb(34, 34, 34)" });
    await expect(code).toHaveStyle({ fontSize: "12px", fontWeight: "400", color: "rgb(34, 34, 34)" });

    // Positions follow the source: 24 of padding inside the 1px border, then the 16 gap to the text.
    const calloutBox = callout.getBoundingClientRect();
    const titleBox = title.getBoundingClientRect();
    const mediaBox = media.getBoundingClientRect();
    const summaryBox = summary.getBoundingClientRect();
    expect(Math.round(mediaBox.left - calloutBox.left)).toBe(25);
    expect(Math.round(mediaBox.top - calloutBox.top)).toBe(Math.round(1 + 24 + titleBox.height + 24));
    expect(Math.round(summaryBox.left - mediaBox.right)).toBe(16);
  },
};

/** The four text values are props, not fixed copy: another reservation renders other words. */
export const OtherReservation: Story = {
  args: {
    title: "Your stay",
    status: "CONFIRMED",
    listing: "lakeside cabin, lot 4",
    code: "Reservation code: HMT2P9QR4C",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const callout = canvas.getByTestId("ds-callout");
    expect(callout.querySelector(".ds-callout__title")?.textContent).toBe("Your stay");
    expect(callout.querySelector(".ds-callout__status")?.textContent).toBe("CONFIRMED");
    expect(callout.querySelector(".ds-callout__listing")?.textContent).toBe("lakeside cabin, lot 4");
    expect(callout.querySelector(".ds-callout__code")?.textContent).toBe("Reservation code: HMT2P9QR4C");
    // Same geometry with different copy: the block keeps its measured size and the status its role.
    await expect(callout.querySelector(".ds-callout__media") as HTMLElement).toHaveStyle({
      width: "108px",
      height: "72px",
      backgroundColor: "rgb(221, 221, 221)",
    });
    await expect(callout.querySelector(".ds-callout__status") as HTMLElement).toHaveStyle({
      color: "rgb(193, 53, 21)",
    });
  },
};

/* Figma has no hover/active/focus/disabled variant for this frame, and the part does nothing on
   click, so those looks and states are absent on purpose — never story props. */
