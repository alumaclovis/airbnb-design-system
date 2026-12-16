import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Login } from "./Login";

const meta = {
  title: "Components/Login",
  component: Login,
  tags: ["autodocs"],
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <>
        <style>{"body { background: var(--color-bg); }"}</style>
        {/* The node's own root is transparent; the header canvas behind it is white (plan Q-10).
            The two icon-only buttons have no words in Figma, so these are the story's own. */}
        <div style={{ background: "var(--color-bg)", color: "var(--color-text)" }}>
          <Story />
        </div>
      </>
    ),
  ],
  args: {
    languageLabel: "Language",
    menuLabel: "Menu",
    onHostClick: fn(),
    onLanguageClick: fn(),
    onMenuClick: fn(),
  },
} satisfies Meta<typeof Login>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The only state Figma defines: node 418:3086 at 249x38 with the source copy. Checks the measured
 * geometry, every color's computed value, the copied SVG geometry, and that each of the three
 * targets calls its own callback and nobody else's.
 */
export const Base: Story = {
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-login");
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(3);

    // The label: source copy, 14pt Semibold, --color-text.
    const host = canvas.getByRole("button", { name: "Become a Host" });
    const label = root.querySelector(".ds-login__host-label");
    await expect(label).toHaveTextContent("Become a Host");
    await expect(label).toHaveStyle({
      fontSize: "14px",
      fontWeight: "590",
      color: "rgb(34, 34, 34)",
    });
    // letter-spacing is the 0px tracking token; Chrome reports that computed value as "normal",
    // so it is not asserted here.
    await expect(host).toHaveStyle({ backgroundColor: "rgba(0, 0, 0, 0)" });

    // The globe: the painted asset box, circle r 8 + ellipse 3 x 8 + equator, all stroke 1.5.
    const language = canvas.getByRole("button", { name: "Language" });
    await expect(language).toHaveStyle({ width: "17.5px", height: "17.5px" });
    const outline = language.querySelector(".ds-login__globe-icon circle");
    await expect(outline).toHaveAttribute("r", "8");
    await expect(outline).toHaveAttribute("stroke-width", "1.5");
    await expect(outline).toHaveStyle({ stroke: "rgb(34, 34, 34)" });
    const meridian = language.querySelector(".ds-login__globe-icon ellipse");
    await expect(meridian).toHaveAttribute("rx", "3");
    await expect(meridian).toHaveAttribute("ry", "8");
    const equator = language.querySelector(".ds-login__globe-icon line");
    await expect(equator).toHaveAttribute("x1", "0.75");
    await expect(equator).toHaveAttribute("x2", "16.75");
    // The source puts the equator one unit below the circle's centre; it is not "corrected".
    await expect(equator).toHaveAttribute("y1", "9.75");

    // The pill: 81x38, white, 1px #EBEBEB border, 29 radius.
    const menu = canvas.getByRole("button", { name: "Menu" });
    await expect(menu).toHaveStyle({
      width: "81px",
      height: "38px",
      backgroundColor: "rgb(255, 255, 255)",
      borderTopWidth: "1px",
      borderColor: "rgb(235, 235, 235)",
      borderRadius: "29px",
    });

    // Hamburger: three lines at 0.75 / 4.75 / 8.75 in a 14 x 9.5 asset, stroke 1.5.
    const burger = menu.querySelectorAll(".ds-login__burger line");
    await expect(burger).toHaveLength(3);
    await expect(burger[0]).toHaveAttribute("y1", "0.75");
    await expect(burger[1]).toHaveAttribute("y1", "4.75");
    await expect(burger[2]).toHaveAttribute("y1", "8.75");
    await expect(burger[0]).toHaveAttribute("stroke-width", "1.5");
    await expect(burger[0]).toHaveStyle({ stroke: "rgb(34, 34, 34)" });

    // Avatar: 30 disc in --color-text-secondary, the figure clipped to 12.1875, badge always drawn.
    await expect(menu.querySelector(".ds-login__avatar")).toHaveStyle({ width: "30px", height: "30px" });
    const disc = menu.querySelector(".ds-login__avatar-disc");
    await expect(disc).toHaveAttribute("r", "15");
    await expect(disc).toHaveStyle({ fill: "rgb(113, 113, 113)" });
    await expect(menu.querySelector("clipPath circle")).toHaveAttribute("r", "12.1875");
    const figure = menu.querySelectorAll(".ds-login__avatar-figure circle");
    await expect(figure).toHaveLength(2);
    await expect(figure[0]).toHaveAttribute("r", "6.5625");
    await expect(figure[1]).toHaveAttribute("r", "11.25");
    await expect(figure[0]).toHaveStyle({ fill: "rgb(255, 255, 255)" });
    const badge = menu.querySelector(".ds-login__badge-dot");
    await expect(badge).toHaveAttribute("r", "5.5");
    await expect(badge).toHaveStyle({ fill: "rgb(255, 56, 92)", stroke: "rgb(255, 255, 255)" });
    await expect(menu.querySelector(".ds-login__badge")).toHaveStyle({ width: "12px", height: "12px" });

    // Each target calls its own callback, and none of the others.
    await userEvent.click(host);
    await expect(args.onHostClick).toHaveBeenCalledTimes(1);
    await expect(args.onLanguageClick).not.toHaveBeenCalled();
    await expect(args.onMenuClick).not.toHaveBeenCalled();
    await userEvent.click(language);
    await expect(args.onLanguageClick).toHaveBeenCalledTimes(1);
    await expect(args.onMenuClick).not.toHaveBeenCalled();
    await userEvent.click(menu);
    await expect(args.onMenuClick).toHaveBeenCalledTimes(1);
  },
};

/** The three labels are props: the host wording has the Figma default, the other two are required. */
export const CustomLabels: Story = {
  args: {
    hostLabel: "Host your home",
    languageLabel: "Change language",
    menuLabel: "Account and settings",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = canvas.getByTestId("ds-login");
    await expect(root.querySelector(".ds-login__host-label")).toHaveTextContent("Host your home");
    const language = canvas.getByRole("button", { name: "Change language" });
    await expect(language).toHaveAttribute("aria-label", "Change language");
    await expect(language).toHaveAttribute("title", "Change language");
    const menu = canvas.getByRole("button", { name: "Account and settings" });
    await expect(menu).toHaveAttribute("aria-label", "Account and settings");
    await expect(menu).toHaveAttribute("title", "Account and settings");
  },
};

/**
 * Three real buttons = three Tab stops in visual order. Figma defines no focus specimen, so the
 * browser's own ring is used: this story checks where focus lands and asserts no ring color.
 */
export const KeyboardFocus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByRole("button");
    await expect(buttons).toHaveLength(3);
    for (const button of buttons) {
      await userEvent.tab();
      await expect(button).toHaveFocus();
    }
  },
};

/**
 * Behavior only: Figma has no Disabled specimen, so no disabled look exists and none is asserted
 * here. The native attribute still has to take the three buttons out of the Tab order and stop
 * every callback.
 */
export const DisabledBehavior: Story = {
  args: { disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getByTestId("ds-login").querySelectorAll("button");
    await expect(buttons).toHaveLength(3);
    for (const button of buttons) {
      await expect(button).toBeDisabled();
      await userEvent.click(button);
    }
    await expect(args.onHostClick).not.toHaveBeenCalled();
    await expect(args.onLanguageClick).not.toHaveBeenCalled();
    await expect(args.onMenuClick).not.toHaveBeenCalled();
    await userEvent.tab();
    for (const button of buttons) await expect(button).not.toHaveFocus();
  },
};

/* Figma has no hover/pressed/disabled variants for this node: those looks stay absent on purpose,
   never story props and never invented CSS pseudo-classes (plan revision 1, Q-04). */
