import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Chip } from "./Chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <>
        <style>{"body { background: var(--color-bg); }"}</style>
        <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}>
          <Story />
        </div>
      </>
    ),
  ],
  args: {
    children: "Motel",
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The only state Figma defines (422:10540), at the source copy, the source measurements and the
 * source colors. There is no hover, pressed, focus or disabled specimen, so no such story exists.
 */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");

    // Static label: no button, no link, no icon, nothing focusable, so no Tab stop and no ring.
    expect(chip.tagName).toBe("SPAN");
    expect(chip.querySelector("button")).toBeNull();
    expect(chip.querySelector("a")).toBeNull();
    expect(chip.querySelector("svg")).toBeNull();
    expect(chip.querySelector("img")).toBeNull();
    expect(chip).not.toHaveAttribute("tabindex");
    await userEvent.tab();
    expect(chip).not.toHaveFocus();
    expect(chip.querySelector(":focus")).toBeNull();

    // No nested kit part: the label renders as plain text inside this part (plan section 4).
    ["ds-text", "ds-icon", "ds-tag", "ds-button", "ds-buttonicon", "ds-iconbutton"].forEach((id) => {
      expect(chip.querySelector(`[data-testid="${id}"]`)).toBeNull();
    });

    expect(chip.textContent).toBe("Motel");

    // Source values: white fill, 1px #DDDDDD border, full pill, 20px/10px padding,
    // Body Copy/14pt Regular in the text role, single line.
    await expect(chip).toHaveStyle({
      backgroundColor: "rgb(255, 255, 255)",
      borderTopWidth: "1px",
      borderStyle: "solid",
      borderColor: "rgb(221, 221, 221)",
      borderRadius: "9999px",
      paddingTop: "10px",
      paddingRight: "20px",
      paddingBottom: "10px",
      paddingLeft: "20px",
      fontSize: "14px",
      fontWeight: "400",
      color: "rgb(34, 34, 34)",
      whiteSpace: "nowrap",
    });

    // The source height is 40px with SF Pro; the rendered line box depends on the fallback
    // font of this machine, so only the padding-and-line-box range is asserted here and the
    // exact look is left to the visual review (plan section 10).
    const height = chip.getBoundingClientRect().height;
    expect(height).toBeGreaterThanOrEqual(38);
    expect(height).toBeLessThanOrEqual(44);
  },
};

/** The label is a prop, not fixed copy: a different category renders different words. */
export const OtherLabel: Story = {
  args: {
    children: "Tiny homes",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const chip = canvas.getByTestId("ds-chip");
    expect(chip.textContent).toBe("Tiny homes");
    // Same look with different copy: fill, border and radius stay the source values.
    await expect(chip).toHaveStyle({
      backgroundColor: "rgb(255, 255, 255)",
      borderColor: "rgb(221, 221, 221)",
      borderRadius: "9999px",
      color: "rgb(34, 34, 34)",
    });
  },
};

/* Figma has no hover/active/focus/disabled variant for this frame, and the part does nothing on
   click, so those looks and states are absent on purpose — never story props. */
