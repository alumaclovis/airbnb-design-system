import { forwardRef } from "react";
import "./ListingCard.css";

export interface ListingCardProps {
  /** First line, semibold. Figma 238:2500 "Groveland, California". */
  location: string;
  /** Second line. Figma 238:2501 "Yosemite National Park". */
  subtitle: string;
  /** Third line. Figma 238:2502 "Oct 23 - 28". */
  dates: string;
  /** The semibold amount of the price line. Figma 238:2504 "$289". */
  price: string;
  /** The regular word after the amount, without its leading space. Figma 238:2504 " night". */
  priceUnit: string;
  /** The score beside the star. Figma 238:2507 "4.91". */
  rating: string;
  /** Documented page-layout hook only. It never restyles the card's internals. */
  className?: string;
}

/**
 * Figma "Card" 421:8479 (a frame, not a component set), 303x387, one state only.
 * Display only, so there is no button, no link, no focus ring and no Tab stop.
 *
 * The heart and the dots are multi-color Figma assets and keep the exact fills of their
 * source SVG (no flattening, no substitute). The star is single-color #222222, so it takes
 * the text role through currentColor, like ButtonIcon and Icon do.
 */
export const ListingCard = forwardRef<HTMLDivElement, ListingCardProps>(function ListingCard(
  { location, subtitle, dates, price, priceUnit, rating, className },
  ref,
) {
  const classes = ["ds-listingcard", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-listingcard">
      <div className="ds-listingcard__media">
        <svg
          className="ds-listingcard__heart"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z"
            fill="#222222"
            fillOpacity="0.3"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          className="ds-listingcard__dots"
          width="49"
          height="6"
          viewBox="0 0 49 6"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="3" cy="3" r="3" fill="#FFFFFF" />
          <circle cx="14" cy="3" r="3" fill="#DDDDDD" />
          <circle cx="25" cy="3" r="3" fill="#DDDDDD" />
          <circle cx="36" cy="3" r="3" fill="#DDDDDD" />
          <circle cx="47" cy="3" r="2" fill="#DDDDDD" />
        </svg>
      </div>
      <div className="ds-listingcard__body">
        <div className="ds-listingcard__info">
          <div className="ds-listingcard__lines">
            <p className="ds-listingcard__location">{location}</p>
            <p className="ds-listingcard__subtitle">{subtitle}</p>
            <p className="ds-listingcard__dates">{dates}</p>
          </div>
          <p className="ds-listingcard__price"><span className="ds-listingcard__price-amount">{price}</span>{" "}{priceUnit}</p>
        </div>
        <div className="ds-listingcard__rating">
          <span className="ds-listingcard__star">
            {/* overflow visible: the source path's top tip reaches y = -0.095, just outside its viewBox. */}
            <svg
              width="13.9913"
              height="13.3556"
              viewBox="0 0 13.9913 13.3556"
              fill="currentColor"
              overflow="visible"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" />
            </svg>
          </span>
          <span className="ds-listingcard__score">{rating}</span>
        </div>
      </div>
    </div>
  );
});
