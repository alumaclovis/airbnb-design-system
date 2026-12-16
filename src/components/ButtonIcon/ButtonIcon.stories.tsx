import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { ButtonIcon } from "./ButtonIcon";
import type { ButtonIconType } from "./ButtonIcon";

const types: ButtonIconType[] = ["profile", "menu", "search", "redirect", "previous", "next"];

const meta = {
  title: "Components/ButtonIcon",
  component: ButtonIcon,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [(Story) => <>
    <style>{"body { background: var(--color-bg); }"}</style>
    <div style={{ background: "var(--color-bg)", color: "var(--color-text)", padding: "calc(var(--spacing) * 4)" }}><Story /></div>
  </>],
  args: { type: "profile", label: "Profile", onClick: fn() },
  argTypes: {
    type: { control: "inline-radio", options: types },
  },
} satisfies Meta<typeof ButtonIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Profile: Story = {
  args: { type: "profile", label: "Profile" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-buttonicon");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
    await expect(button).toHaveStyle({
      width: "24px",
      height: "24px",
      color: "rgb(34, 34, 34)",
      backgroundColor: "rgba(0, 0, 0, 0)",
    });
    await expect(button.querySelector("svg path")).toHaveAttribute(
      "d",
      "M20.75 10.75C20.75 16.2728 16.2728 20.75 10.75 20.75C5.22715 20.75 0.75 16.2728 0.75 10.75C0.75 5.22715 5.22715 0.75 10.75 0.75C16.2728 0.75 20.75 5.22715 20.75 10.75Z",
    );
  },
};

export const Menu: Story = {
  args: { type: "menu", label: "Menu" },
};

export const Search: Story = {
  args: { type: "search", label: "Search" },
};

export const Redirect: Story = {
  args: { type: "redirect", label: "Redirect" },
};

export const Previous: Story = {
  args: { type: "previous", label: "Previous" },
};

export const Next: Story = {
  args: { type: "next", label: "Next" },
};

/** Every Figma Type variant side by side, to compare with Figma — Type × 24x24. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      {types.map((type) => (
        <ButtonIcon key={type} {...args} type={type} label={type} />
      ))}
    </div>
  ),
};

/** Keyboard focus shows the ring; Figma defines no focus specimen, the ring follows the kit convention. */
export const KeyboardFocus: Story = {
  args: { type: "search", label: "Search" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-buttonicon");
    await userEvent.tab();
    await expect(button).toHaveFocus();
    await expect(button).toHaveStyle({ outlineColor: "rgb(255, 56, 92)", outlineWidth: "2px" });
  },
};

/** Disabled: native attribute, no click callback, glyph dimmed by CSS. */
export const Disabled: Story = {
  args: { type: "next", label: "Next", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-buttonicon");
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
    await expect(button).toHaveStyle({ color: "rgb(176, 176, 176)" });
  },
};

/* Figma has no hover/active/disabled variants for this set: those looks are CSS pseudo-classes
   (:focus-visible, :disabled) or intentionally absent, never story props. */
