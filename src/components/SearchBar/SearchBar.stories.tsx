import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { SearchBar } from "./SearchBar";

const meta = {
  title: "Components/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <>
        <style>{"body { background: var(--color-bg); }"}</style>
        {/* Source width of node 418:8282, on the canvas background the design sits on. */}
        <div style={{ background: "var(--color-bg)", color: "var(--color-text)", width: "1280px" }}>
          <Story />
        </div>
      </>
    ),
  ],
  args: {
    onWhereClick: fn(),
    onCheckInClick: fn(),
    onCheckOutClick: fn(),
    onWhoClick: fn(),
    onSearchClick: fn(),
  },
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The only state Figma defines: node 418:8282 at 1280x62 with the source copy.
 * Checks the measured values and that each of the five targets calls its own callback.
 */
export const Base: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByTestId("ds-searchbar");
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(5);

    await expect(bar).toHaveStyle({
      height: "62px",
      backgroundColor: "rgb(255, 255, 255)",
      borderTopWidth: "1px",
      borderColor: "rgb(211, 211, 211)",
    });

    const labels = bar.querySelectorAll(".ds-searchbar__label");
    const values = bar.querySelectorAll(".ds-searchbar__value");
    await expect(labels).toHaveLength(4);
    await expect(values).toHaveLength(4);
    await expect(labels[0]).toHaveTextContent("Where");
    await expect(values[0]).toHaveTextContent("Search destinations");
    await expect(labels[0]).toHaveStyle({
      fontSize: "12px",
      fontWeight: "590",
      color: "rgb(34, 34, 34)",
    });
    await expect(values[0]).toHaveStyle({
      fontSize: "14px",
      fontWeight: "400",
      color: "rgb(113, 113, 113)",
    });

    const dividers = bar.querySelectorAll(".ds-searchbar__divider");
    await expect(dividers).toHaveLength(3);
    await expect(dividers[0]).toHaveStyle({ width: "1px", height: "25px" });
    await expect(dividers[0]!.querySelector("line")).toHaveStyle({ stroke: "rgb(211, 211, 211)" });

    // The disc keeps the Figma asset geometry: 48x48, flat primary fill, white magnifier,
    // ring centre off-axis at 22.5/22.5, stroke-width 2.97222.
    const search = canvas.getByRole("button", { name: "Search" });
    await expect(search).toHaveStyle({ width: "48px", height: "48px" });
    const disc = bar.querySelector(".ds-searchbar__search-disc");
    await expect(disc).toHaveAttribute("r", "24");
    await expect(disc).toHaveStyle({ fill: "rgb(255, 56, 92)" });
    const ring = bar.querySelectorAll(".ds-searchbar__search-glyph");
    await expect(ring).toHaveLength(2);
    await expect(ring[0]).toHaveAttribute("cx", "22.5");
    await expect(ring[0]).toHaveAttribute("stroke-width", "2.97222");
    await expect(ring[0]).toHaveStyle({ stroke: "rgb(255, 255, 255)" });
    await expect(ring[1]).toHaveAttribute("x1", "31.9492");
    await expect(ring[1]).toHaveAttribute("y2", "26.1869");

    // Each target calls its own callback, and none of the others.
    await userEvent.click(buttons[0]!);
    await expect(args.onWhereClick).toHaveBeenCalledTimes(1);
    await expect(args.onCheckInClick).not.toHaveBeenCalled();
    await userEvent.click(buttons[1]!);
    await expect(args.onCheckInClick).toHaveBeenCalledTimes(1);
    await expect(args.onCheckOutClick).not.toHaveBeenCalled();
    await userEvent.click(buttons[2]!);
    await expect(args.onCheckOutClick).toHaveBeenCalledTimes(1);
    await expect(args.onWhoClick).not.toHaveBeenCalled();
    await userEvent.click(buttons[3]!);
    await expect(args.onWhoClick).toHaveBeenCalledTimes(1);
    await expect(args.onSearchClick).not.toHaveBeenCalled();
    await userEvent.click(buttons[4]!);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);
  },
};

/** The four value props carry real data; the four labels stay the fixed Figma copy. */
export const CustomValues: Story = {
  args: {
    whereValue: "Seoul, South Korea",
    checkInValue: "Oct 23",
    checkOutValue: "Oct 28",
    whoValue: "2 guests",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByTestId("ds-searchbar");
    const values = bar.querySelectorAll(".ds-searchbar__value");
    await expect(values[0]).toHaveTextContent("Seoul, South Korea");
    await expect(values[1]).toHaveTextContent("Oct 23");
    await expect(values[2]).toHaveTextContent("Oct 28");
    await expect(values[3]).toHaveTextContent("2 guests");
    await expect(bar.querySelectorAll(".ds-searchbar__label")[1]).toHaveTextContent("Check-in");
  },
};

/**
 * Five real buttons = five Tab stops in source order. Figma defines no focus specimen, so the
 * browser's own ring is used: this story checks where focus lands, and asserts no ring color.
 */
export const KeyboardFocus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    for (const button of buttons) {
      await userEvent.tab();
      await expect(button).toHaveFocus();
    }
  },
};

/**
 * Behavior only: Figma has no Disabled specimen, so no disabled look exists and none is asserted
 * here. The native attribute still has to take the five buttons out of the Tab order and stop
 * every callback.
 */
export const DisabledBehavior: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getByTestId("ds-searchbar").querySelectorAll("button");
    await expect(buttons).toHaveLength(5);
    for (const button of buttons) {
      await expect(button).toBeDisabled();
      await userEvent.click(button);
    }
    await expect(args.onWhereClick).not.toHaveBeenCalled();
    await expect(args.onCheckInClick).not.toHaveBeenCalled();
    await expect(args.onCheckOutClick).not.toHaveBeenCalled();
    await expect(args.onWhoClick).not.toHaveBeenCalled();
    await expect(args.onSearchClick).not.toHaveBeenCalled();
    await userEvent.tab();
    for (const button of buttons) await expect(button).not.toHaveFocus();
  },
};

/* Figma has no hover/pressed/disabled variants for this node: those looks stay absent on purpose,
   never story props and never invented CSS pseudo-classes (plan revision 1, Q-08 and Q-10). */
