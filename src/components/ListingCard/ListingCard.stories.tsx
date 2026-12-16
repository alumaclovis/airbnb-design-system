import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { ListingCard } from "./ListingCard";

/** Copied from the Figma SVG sources of node 421:8479 (imgHeart, imgStar1). */
const HEART_PATH =
  "M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z";
const STAR_PATH =
  "M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z";

const meta = {
  title: "Components/ListingCard",
  component: ListingCard,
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
    location: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    priceUnit: "night",
    rating: "4.91",
  },
} satisfies Meta<typeof ListingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * The only state Figma defines (421:8479), at the source copy, the source measurements and the source
 * colors. There is no hover, pressed, focus or disabled specimen, so no such story exists.
 */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-listingcard");

    // Display only: no button, no link, nothing focusable, so no Tab stop and no ring.
    expect(card.tagName).toBe("DIV");
    expect(card.querySelector("button")).toBeNull();
    expect(card.querySelector("a")).toBeNull();
    expect(card).not.toHaveAttribute("tabindex");
    await userEvent.tab();
    expect(card).not.toHaveFocus();
    expect(card.querySelector(":focus")).toBeNull();

    // No nested kit part: the three pictures are drawn inside this part (plan section 4).
    ["ds-text", "ds-icon", "ds-card", "ds-buttonicon", "ds-iconbutton"].forEach((id) => {
      expect(card.querySelector(`[data-testid="${id}"]`)).toBeNull();
    });

    // Root: 303 wide, transparent, 14px regular in the text role.
    await expect(card).toHaveStyle({
      width: "303px",
      backgroundColor: "rgba(0, 0, 0, 0)",
      fontSize: "14px",
      fontWeight: "400",
      color: "rgb(34, 34, 34)",
      rowGap: "16px",
    });

    // Picture block: 303x287, 12px corners, surface-media #B0B0B0.
    const media = card.querySelector(".ds-listingcard__media") as HTMLElement;
    await expect(media).toHaveStyle({
      width: "303px",
      height: "287px",
      borderRadius: "12px",
      backgroundColor: "rgb(176, 176, 176)",
    });

    // Heart: 24x24, 16 from the top and right edges of the block, source path and its two colors.
    const heart = card.querySelector(".ds-listingcard__heart") as HTMLElement;
    await expect(heart).toHaveStyle({ width: "24px", height: "24px", top: "16px", right: "16px" });
    const heartPath = heart.querySelector("path") as SVGPathElement;
    expect(heartPath.getAttribute("d")).toBe(HEART_PATH);
    expect(heartPath.getAttribute("fill")).toBe("#222222");
    expect(heartPath.getAttribute("fill-opacity")).toBe("0.3");
    expect(heartPath.getAttribute("stroke")).toBe("#FFFFFF");
    expect(heartPath.getAttribute("stroke-width")).toBe("2");
    expect(heart).toHaveAttribute("aria-hidden", "true");

    // Dots: 49x6 centered 8 above the block's bottom edge, one white dot then four #DDDDDD, last r=2.
    const dots = card.querySelector(".ds-listingcard__dots") as HTMLElement;
    await expect(dots).toHaveStyle({ width: "49px", height: "6px", bottom: "8px" });
    const circles = [...dots.querySelectorAll("circle")];
    expect(circles).toHaveLength(5);
    expect(circles.map((circle) => circle.getAttribute("fill"))).toEqual([
      "#FFFFFF",
      "#DDDDDD",
      "#DDDDDD",
      "#DDDDDD",
      "#DDDDDD",
    ]);
    expect(circles.map((circle) => circle.getAttribute("r"))).toEqual(["3", "3", "3", "3", "2"]);
    expect(Math.round(dots.getBoundingClientRect().left - media.getBoundingClientRect().left)).toBe(127);

    // Text: semibold location in the text role, park and dates in text-tertiary #5E5E5E.
    const location = card.querySelector(".ds-listingcard__location") as HTMLElement;
    await expect(location).toHaveStyle({ fontWeight: "590", fontSize: "14px", color: "rgb(34, 34, 34)" });
    expect(location.textContent).toBe("Groveland, California");
    const subtitle = card.querySelector(".ds-listingcard__subtitle") as HTMLElement;
    const dates = card.querySelector(".ds-listingcard__dates") as HTMLElement;
    await expect(subtitle).toHaveStyle({ fontWeight: "400", color: "rgb(94, 94, 94)" });
    await expect(dates).toHaveStyle({ fontWeight: "400", color: "rgb(94, 94, 94)" });
    expect(subtitle.textContent).toBe("Yosemite National Park");
    expect(dates.textContent).toBe("Oct 23 - 28");

    // 4px between the three lines, 8px before the price line.
    await expect(card.querySelector(".ds-listingcard__lines") as HTMLElement).toHaveStyle({ rowGap: "4px" });
    await expect(card.querySelector(".ds-listingcard__info") as HTMLElement).toHaveStyle({ rowGap: "8px" });

    // Price: "$289" semibold + " night" regular, one space between, both in the text role.
    const price = card.querySelector(".ds-listingcard__price") as HTMLElement;
    expect(price.textContent).toBe("$289 night");
    await expect(price).toHaveStyle({ color: "rgb(34, 34, 34)" });
    await expect(price.querySelector(".ds-listingcard__price-amount") as HTMLElement).toHaveStyle({
      fontWeight: "590",
    });

    // Rating: the star follows the text role through currentColor; the score sits 4px to its right.
    const rating = card.querySelector(".ds-listingcard__rating") as HTMLElement;
    await expect(rating).toHaveStyle({ columnGap: "4px", color: "rgb(34, 34, 34)" });
    const starBox = rating.querySelector(".ds-listingcard__star") as HTMLElement;
    await expect(starBox).toHaveStyle({ width: "16px", height: "16px" });
    const star = starBox.querySelector("svg") as SVGSVGElement;
    expect(star.getAttribute("width")).toBe("13.9913");
    expect(star.getAttribute("height")).toBe("13.3556");
    expect(star.getAttribute("fill")).toBe("currentColor");
    expect(star.querySelector("path")?.getAttribute("d")).toBe(STAR_PATH);
    const score = rating.querySelector(".ds-listingcard__score") as HTMLElement;
    expect(score.textContent).toBe("4.91");
    await expect(score).toHaveStyle({ fontWeight: "400", color: "rgb(34, 34, 34)" });

    // The rating group is right-aligned on the location line, as in the source (x from 255 to 303).
    const cardBox = card.getBoundingClientRect();
    const ratingBox = rating.getBoundingClientRect();
    expect(Math.round(ratingBox.right - cardBox.left)).toBe(303);
    expect(Math.round(ratingBox.top - cardBox.top)).toBe(303);
    const locationBox = location.getBoundingClientRect();
    expect(Math.round(locationBox.top - cardBox.top)).toBe(303);
  },
};

/** The five text values are props, not fixed copy: a different listing renders different words. */
export const OtherListing: Story = {
  args: {
    location: "Reykjavík, Iceland",
    subtitle: "Golden Circle route",
    dates: "Mar 2 - 7",
    price: "$142",
    priceUnit: "night",
    rating: "4.78",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-listingcard");
    expect(card.querySelector(".ds-listingcard__location")?.textContent).toBe("Reykjavík, Iceland");
    expect(card.querySelector(".ds-listingcard__subtitle")?.textContent).toBe("Golden Circle route");
    expect(card.querySelector(".ds-listingcard__dates")?.textContent).toBe("Mar 2 - 7");
    expect(card.querySelector(".ds-listingcard__price")?.textContent).toBe("$142 night");
    expect(card.querySelector(".ds-listingcard__score")?.textContent).toBe("4.78");
    // Same geometry with different copy: the picture block keeps its measured size.
    await expect(card.querySelector(".ds-listingcard__media") as HTMLElement).toHaveStyle({
      width: "303px",
      height: "287px",
      backgroundColor: "rgb(176, 176, 176)",
    });
  },
};

/* Figma has no hover/active/focus/disabled variant for this frame, and the part does nothing on
   click, so those looks and states are absent on purpose — never story props. */
