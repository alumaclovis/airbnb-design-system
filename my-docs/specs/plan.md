# Plan

<!--
The AI writes this file from spec.md and my-docs/inbox when you ask it to organize your documents. To change something, tell the AI in the chat.
HOW we build it: the Storybook design system and the website pages.
When you ask for your website, the AI uses the Website part to write the page plan (docs/plans/pages/<Site>.md).
Missing facts: write [NEEDS CLARIFICATION: your question]. Never guess.
-->

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=389-2752&m=dev (frame "Home", node 389:2752, 1440 × 3367)
- Mood words: from my Figma design (colors imported 2026-12-16: 22 primitives added, sample colors removed, approved roles unchanged)

### Token intent

<!-- What colors and text should DO, in words. Real values come from Figma (the AI brings them in). -->

- Main action: from the Figma tokens imported on 2026-12-16 (22 color primitives; roles unchanged, nothing to approve).
- Text: from the Figma tokens; 13 text styles became `--text-type-*` tokens and the starter text defaults stay, so no typography plan is needed.
- Notes from the documents: no color or font is named in my documents; colors and fonts always come from the Figma file through the kit's tokens. Figma sent no value for Gradient 01 / 02 / 03, so no token exists for them.

### Parts

<!-- Only the parts the Sections tables below use. Use kit parts first: `node scripts/catalog-cli.mjs` lists them (name | role). If no kit part fits, write the part as [NEEDS CLARIFICATION: No kit part for …: build one from Figma, or leave it out?] — never plan a new part on your own. -->

**BLOCKED_CATALOG (2026-12-16):** `pnpm ds:catalog` reports every kit part as `Status: failed; API: unsupported_api; Page use: blocked` — including `Card`, whose source is unchanged starter code. No part is eligible for a page, so no page plan is written yet.

**Catalog re-run (2026-12-16, later the same day):** the catalog is healthy again. `Text`, `Tabs`, `Button`, `Link`, `Icon` are `starter / supported / full public API`. The kit now also has `ListingCard` (Figma "Card" 421:8479, `approved_scope`, display only — its heart and dots are fixed pictures, so no heart click and no click-through) and `Callout` (Figma "Callouts" 424:10809, exists but `Page use: blocked` until the student runs `pnpm ds:review Callout`). The BLOCKED_CATALOG line above is stale for these parts; the page still waits on the open questions and on the Callout review.

**New Figma link (2026-12-16):** node 389:7203, frame "Container" 1440 × 359 = the "Inspiration for future getaways" block of section 5 (heading, 8 tabs, 17 city pairs, "Show more") — the same words already in the section 5 table. Saved as my-website/figma/Container.png for comparison only; it is not a new page.

Mapping of the screen's instances, by their original Figma component name (never by appearance). Five parts are new and I agreed to build each from its own Figma part link (tasks T003–T005, T007, T008); the screen's "Card" and "Callouts" turned out to exist in the kit already (2026-12-16):

| Part | Used for | Stories / FR |
|---|---|---|
| Text | "Start Your Trip with Airbnb", "Stay in Seoul", "Inspiration for future getaways", the 8 inspiration tab labels, the 17 city + rental-type pairs, the footer headings and their 27 items, the bottom bar words | FR-004 … FR-010 |
| Text — not Link | The 17 city items, the footer's Support / Hosting / Airbnb items, "Privacy", "Terms" and "Your Privacy Choices": they only show and go nowhere, so they are Text. The kit's Link part is only for going to another page | FR-010, FR-015 |
| Tabs | The 8 inspiration tabs — show only, clicking does nothing | FR-010, FR-013 |
| Button | "Show more", "Button - Choose a language" ("English (US)"), "Button - Choose a currency" ("₩ KRW") — show only, clicking does nothing | FR-010, FR-013 |
| ListingCard (kit part, not new) | The 12 stay cards — the kit part for Figma "Card" 421:8479, `approved_scope`, display only: its heart and dots are fixed pictures, so no heart click and no click-through | FR-006 … FR-009 |
| Logo (new part — no kit part fits) | The "airbnb-logo" instance in the top navigation — build from Figma, task T003 | FR-003 |
| Service tab (new part — no kit part fits) | The 5 "Service tab" instances in the hero — build from Figma, task T004 | FR-004, FR-013 |
| Chips (new part — no kit part fits) | The 4 "Chips" instances above the cards — build from Figma, task T005 | FR-006, FR-013 |
| Callout (kit part, not new) | The 4 "Callouts" instances in "Your reservations" — the kit part for Figma "Callouts" 424:10809; its page use is blocked until I run `pnpm ds:review Callout` myself, so task T006 is dropped | FR-005, FR-013 |
| Login (new part — no kit part fits) | The "Login" instance in the top navigation — build from Figma, task T007 | FR-003, FR-013 |
| Hero search bar (new part — no kit part fits) | The hero "Navigation" instance (1280 × 62) — build from Figma, task T008; matched by its original name, so the kit's Search part is not used | FR-004, FR-007 |
| Icon (from `my-assets/icons/*.svg`) | The 5 icons in the footer's bottom bar: 3 social icons 16 × 16, the 26 × 12 icon beside "Your Privacy Choices", the 16 × 16 icon in the language button. I will export them from Figma as SVG into `my-assets/icons` and give the AI their file names; until they exist the bottom bar is built without them. The AI never draws an icon | FR-010, FR-016 |

`my-assets/icons` holds only `Vector.png`, `Hover.png`, `Selected.png` and `Default.png` — no `.svg`, so no icon source for a page. I never draw or download an icon.

## Website

### Pages

<!-- 3–4 pages. Name: one word in PascalCase (Home, Menu). Route: "/" for Home, then "/menu" … Title: the exact page title from your documents, or [NEEDS CLARIFICATION]. -->

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Airbnb | Browsing stays and choosing a listing to book | Story 1, Story 2, FR-001 … FR-016 |

Only Home is planned for now. The Listing page at `/listing` is planned later, when its Figma is ready — not built now.

### Layout rules

From the Figma screen where my rules and the screen differed (my answers, 2026-12-16):

- Left and right page margin: 80px — the footer area uses 48px (its container is 1344px wide inside 1440px)
- Space between sections: 80px (hero → "Your reservations" → "Stay in Seoul" → footer area, each 80px apart)
- Space between cards (gap): 22px across, 40px down
- Cards in one row: 4 (cards are 303.5px wide at x = 0 / 325.5 / 651 / 976.5)
- Widest content: 1280px (content sits at x=80 inside the 1440px frame)
- "Your reservations": 4 callouts fit inside the 1280px content column. The screen measures 1513px (4 × 361px with 23px gaps), which overflows the 1440px frame, so the callouts are narrower than 361px.
- Note: the hero's background rectangle measures 1912px wide, wider than the 1440px frame (full-bleed background).

### Sections and copy

<!-- One block per page. Copy = only exact words from your documents. Headings, labels, location text and the like that the documents don't give: [NEEDS CLARIFICATION]. Pictures: name a file in my-assets/images only if you named it; otherwise [NEEDS CLARIFICATION: Which picture in my-assets/images, or no picture?]. -->

#### Home (/)

Five sections, in the screen's order. Words below are the screen's own text nodes; words inside an instance are not in the saved files and wait for that part's Figma link.

| Section | Parts | Copy (exact words) |
|---|---|---|
| 1. Top navigation (1440 × 80) | Logo (T003), Login (T007) | The "airbnb-logo" and "Login" instances. Their words: waiting for the part links |
| 2. Hero "Start Your Trip with Airbnb" (1440 × 426) | Text, Service tab (T004), hero search bar (T008) | Title: "Start Your Trip with Airbnb". 5 service tabs and the search bar: words waiting for the part links |
| 3. "Your reservations" (4 callouts, 165 tall) | Callout (kit part, after my `pnpm ds:review Callout`) | Words come from the kit part's Figma source: "Your reservation", "CANCELED", "tiny house, tiny farm", "Reservation code: XMPQKAPZ6D", four times. 4 callouts fit inside 1280px |
| 4. "Stay in Seoul" (1280 × 1356) | Text, Chips (T005), ListingCard | Title: "Stay in Seoul". 4 chips: words waiting for the part link. 12 stay cards in 3 rows of 4, each the kit's ListingCard: Groveland, California / Yosemite National Park / Oct 23 - 28 / $289 night / 4.91, twelve times (settled 2026-12-16). Pictures: cards 1–5 use `1.png`, `2.png`, `3.png`, `4.png`, `5.png` in order; cards 6–12 have no picture. Empty search result: "No stays found." |
| 5. Footer area (1440 × 1100, 48px side padding) | Text, Tabs, Button | Heading: "Inspiration for future getaways". Tabs: "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments". City list (17 items, city over rental type): Washington / Apartment rentals · West Palm Beach / Cottage rentals · Savannah / Villa rentals · Manhattan / Vacation rentals · Kansas City / Apartment rentals · Destin / House rentals · Amsterdam / Cabin rentals · St. Petersburg / Vacation rentals · Las Vegas / House rentals · Cartagena / Villa rentals · Milan / Condo rentals · Pocono Mountains / Monthly Rentals · Sacramento / Apartment rentals · Jersey City / House rentals · Broken Bow / Cottage rentals · Osaka / House rentals · Sarasota / House rentals. Button: "Show more". Footer headings and items — Support: Help Center, Get help with a safety issue, AirCover, Travel insurance, Anti-discrimination, Disability support, Cancellation options, Report neighborhood concern. Hosting: Airbnb your home, Airbnb your hotel, Airbnb your experience, Airbnb your service, AirCover for Hosts, Earnings Protection, Hosting resources, Community Center, Hosting responsibly, Airbnb-friendly apartments, Join a free hosting class, Find a co‑host, Refer a host. Airbnb: 2026 Summer Release, Newsroom, Careers, Investors, Gift cards, Airbnb.org emergency stays. Bottom bar: "© 2026 Airbnb, Inc.", "·", "Privacy", "·", "Terms", "·", "Your Privacy Choices", then "English (US)", "₩", "KRW" and three social items named "Link - Navigate to Facebook", "Link - Navigate to Twitter", "Link - Navigate to Instagram". Nothing here goes anywhere: the tabs, "Show more", the language and currency buttons, the social items, the 17 city items and the Support / Hosting / Airbnb items only show, so they are text — not links |

### Data and actions

<!-- For each button or form: what happens, and is it demo data or real? Delete if none. -->

- Hero, search bar: shows only the cards whose place matches the typed word. If nothing matches, shows "No stays found." Demo data only — nothing is looked up online.
- Stay list, a stay card: goes to /listing. The Listing page is planned later, when its Figma is ready; until then clicking the card does nothing.
- Stay list, heart: only shows; clicking does nothing (the toggle was dropped 2026-12-16 — ListingCard's heart is a fixed picture).
- The 5 service tabs, the 4 chips, the 8 inspiration tabs, "Show more", the language and currency buttons, the 3 social items and the Login item: nothing, just show them. Clicking does nothing.
- The 17 city items and the footer's Support / Hosting / Airbnb items, "Privacy", "Terms" and "Your Privacy Choices": nowhere — they only show, so they are built with Text, not Link.
