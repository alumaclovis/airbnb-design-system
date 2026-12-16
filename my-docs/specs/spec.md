# Spec: Airbnb

<!--
The AI writes this file from my-docs/inbox when you ask it to organize your documents. To change something, tell the AI in the chat.
WHAT the website does and WHY — not how it is built.
Missing facts: write [NEEDS CLARIFICATION: your question]. Never guess.
-->

## User stories

<!-- Most important first. P1 = must have. Each story alone is a useful part of the site. -->

### Story 1 — Find a stay by place (Priority: P1)

As a visitor, I want to browse the stays on Home and narrow the list by typing a place, so that I can choose a listing to book.

Why P1: it is what the Home page is for ("browsing stays and choosing a listing to book").

Acceptance scenarios:

1. Given I am on Home (/), When the page loads, Then I see the five sections of my Figma screen in order: top navigation, hero, "Your reservations", "Stay in Seoul", footer area.
2. Given the "Stay in Seoul" list is showing, When I type a place word in the hero search bar, Then only the cards whose place has that word are shown.
3. Given nothing matches what I typed, When the list is empty, Then the page shows "No stays found."
4. Given a stay card, When I click the card, Then I go to /listing. The Listing page is planned later, when its Figma is ready; until then clicking the card does nothing.

### Story 2 — Mark a stay I like (Priority: dropped 2026-12-16)

As a visitor, I wanted to click the heart on a stay card so that I could mark the stays I like. Dropped on 2026-12-16: the kit's ListingCard heart is a fixed picture, so the heart only shows and clicking it does nothing (chosen in chat).

Acceptance scenarios: none — the story is dropped.

## Edge cases

<!-- What happens when something goes wrong or is empty? -->

- A search word that matches no place shows "No stays found." (from my answer).
- The heart only shows and never changes; nothing is stored (2026-12-16 — the toggle was dropped).
- Cards 6 to 12 have no picture file yet: they are built without a picture, and get one when I add the files to `my-assets/images` (from my answer).

## Functional requirements

- FR-001: The site MUST show a Home page at `/` with the tab title "Airbnb".
- FR-002: The Home page MUST show the five sections of the Figma screen, in the screen's order.
- FR-003: The top navigation MUST show the "airbnb-logo" and the "Login" item.
- FR-004: The hero MUST show the title "Start Your Trip with Airbnb", 5 service tabs and a search bar.
- FR-005: The "Your reservations" section MUST show 4 callouts with the kit's Callout part, once I have run `pnpm ds:review Callout` myself.
- FR-006: The "Stay in Seoul" section MUST show the title "Stay in Seoul", 4 chips and 12 stay cards in 3 rows of 4, each card the kit's ListingCard part.
- FR-007: Users MUST be able to type a word in the search bar and see only the cards whose place has that word; with no match the page MUST show "No stays found."
- FR-008: The heart on a stay card MUST only show (a fixed picture inside the kit's ListingCard); clicking it does nothing. (Replaced 2026-12-16 — the toggle was dropped.)
- FR-009: Users MUST be able to open a stay from its card at `/listing` — the Listing page is planned later, when its Figma is ready; until then the card does not navigate.
- FR-010: The footer area MUST show "Inspiration for future getaways" with its 8 tabs, the 17 city items and "Show more", then the Support / Hosting / Airbnb lists and the bottom bar.
- FR-011: The Home page MUST keep the screen's layout: 80px side margin (footer area 48px), 80px between sections, 1280px widest content, 4 cards in one row, 22px between cards across and 40px down.
- FR-012: Cards 1 to 5 MUST use `1.png`, `2.png`, `3.png`, `4.png`, `5.png` from `my-assets/images` in that order; cards 6 to 12 have no picture.
- FR-013: The screen's other clickable items — the 5 service tabs, the 4 chips, the 8 inspiration tabs, "Show more", the language and currency buttons, the 3 social links and the Login item — MUST only show; clicking them does nothing.
- FR-014: The "Your reservations" section MUST fit its 4 callouts inside the 1280px content column, not the screen's 1513px.
- FR-015: The 17 city items and the footer's Support / Hosting / Airbnb items, "Privacy", "Terms" and "Your Privacy Choices" MUST only show and go nowhere, so they are built with Text, not Link.
- FR-016: The footer's bottom bar MUST show 5 icons — 3 social icons, one beside "Your Privacy Choices", one in the language button — from SVG files I export into `my-assets/icons`. Until those files exist, the bottom bar has no icons.

## Key entities

<!-- Things the site shows or keeps, e.g. "Menu item: name, price, photo". Delete if none. -->

- Stay: place, dates, price, rating, picture, heart (shows only). Settled 2026-12-16: 12 identical stays, exactly as the kit's ListingCard part reads them from Figma — Groveland, California / Yosemite National Park / Oct 23 - 28 / $289 night / 4.91; pictures 1.png to 5.png on cards 1 to 5, no picture on cards 6 to 12.

## Success criteria

<!-- Only goals written in your documents, as things you can check. If there are none, write one line: [NEEDS CLARIFICATION: How will you know the website works?] -->

- SC-001: Home looks like my Figma design, and typing a place in the search bar filters the stay cards.

## Clarifications

<!-- The AI adds each answered question here. Your answers in the chat count. -->

### Session 2026-12-15

- Q: Which pages are you building? → A: One page for now — Home, address `/`, tab title "Airbnb", for browsing stays and choosing a listing to book (chosen in chat)
- Q: What sections does Home have? → A: Header (Airbnb logo, tabs "Homes", "Experiences", "Services", search bar, "Become a host"), stay list titled "Popular homes" with stay cards (picture, place, dates, price, rating, heart), footer "© 2026 Airbnb" (chosen in chat) — replaced on 2026-12-16 by the Figma screen's five sections
- Q: What does each thing on Home do? → A: search bar shows only the cards whose place matches the typed word and "No stays found." when nothing matches; a stay card goes to /listing; the heart turns full or empty when clicked (chosen in chat)
- Q: What are your design rules? → A: 80px left and right page margin, 48px between sections, 24px between cards, 4 cards in one row (chosen in chat) — section and card spacing replaced on 2026-12-16 by the screen's 80px and 22px / 40px
- Q: Who are the main users of the site? → A: Visitors browsing stays to book (chosen in chat)
- Q: How should the site talk (voice and tone)? → A: Short and plain, like my copy (chosen in chat)
- Q: Which three mood words describe the look and feel? → A: Take them from my Figma design (chosen in chat)
- Q: What is out of scope for this site? → A: Only Home for now — no other pages (chosen in chat)
- Q: The stay card goes to /listing — plan a Listing page, or leave the card without a link? → A: Plan it later, when its Figma is ready; until then clicking the card does nothing (chosen in chat)
- Q: Is the heart kept after the page reloads? → A: No — empty again after a reload (chosen in chat)
- Q: How will you know the website works? → A: Home looks like my Figma and the search filters the cards (chosen in chat)
- Q: No kit part for the Airbnb logo: build one from Figma, or leave it out? → A: Build a logo part from my Figma (chosen in chat)
- Q: What is the widest content width? → A: Take it from my Figma design (chosen in chat)
- Q: What text is inside the search bar? → A: Take it from my Figma design (chosen in chat)
- Q: What do the header tabs "Homes", "Experiences", "Services" and "Become a host" do? → A: Nothing, just show them (chosen in chat) — those items are not on the Figma screen
- Note: the AI may not write in `my-docs/inbox/` (the kit blocks it), so these answers are recorded here instead of in `page-1-home.md` (from chat).

### Session 2026-12-16

- Q: What is the Figma link for the Home page frame? → A: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=389-2752&m=dev — frame "Home", node 389:2752, 1440 × 3367 (given in chat)
- Q: The screen has five sections and my specs three — which do I build? → A: Use the Figma screen's 5 sections and exact words (chosen in chat)
- Q: Which stays does the list show? → A: Use the stay data from the Figma screen; use 1.png to 5.png for now and I will add the rest of the stay photos to my-assets/images later (chosen in chat)
- Q: Does the footer keep the 48px side padding from my Figma design, or use my 80px page margin? → A: Follow Figma's 48px side padding for the footer, and 80px for the other sections (chosen in chat)
- Q: Space between the page's sections? → A: 80px from the Figma screen (chosen in chat)
- Q: Space between stay cards? → A: 22px across, 40px down — from the screen (chosen in chat)
- Q: Which cards get a picture? → A: The first five cards, in order (1.png…5.png); cards 6–12 none (chosen in chat)
- Q: How do I get the exact words inside the screen's instances? → A: I'll send the part links one at a time (chosen in chat)
- Q: What is the widest content width? → A: 1280px, read from the Home frame (chosen in chat: "take it from my Figma design")
- Note: page work is BLOCKED_CATALOG — `pnpm ds:catalog` reports every kit part as `failed / unsupported_api / Page use: blocked` (for example Card, whose source is unchanged starter code), so no page plan and no page code were written.
- Note: BLOCKED_INPUT — the words inside the screen's instances (12 cards, 4 chips, 5 service tabs, search bar, 4 callouts, Login, logo) are not in `Home.json` (metadata only) or `Home.layers.xml` (instances collapsed), and the AI may not call Figma design tools; each needs its own part link.
- Q: The kit has no part named Chips, Service tab, Callouts or Login — which should I build from Figma? → A: All four (Service tab, Chips, Callouts, Login) — tasks T004 to T007 (chosen in chat)
- Q: The hero search bar: build it from Figma, or use the kit's Search part? → A: Build it from my Figma — task T008 (chosen in chat)
- Q: Does the "Your reservations" row keep the screen's 1513px width, or fit 4 callouts inside 1280px? → A: Fit 4 callouts inside 1280px (chosen in chat)
- Q: What do the screen's other clickable items do — the 5 service tabs, the 4 chips, the 8 inspiration tabs, "Show more", the language and currency buttons, the 3 social links and the Login item? → A: Nothing, just show them (chosen in chat)
- Q: Where do the 17 city links and the footer's Support / Hosting / Airbnb links, "Privacy", "Terms" and "Your Privacy Choices" go? Only Home is planned. → A: Nowhere — they only show, so they are built with Text, not Link (chosen in chat)
- Q: The footer's bottom bar has 5 small icons and no kit part fits — export them from Figma as SVG, or build without them? → A: I'll export them as SVG into my-assets/icons and give the AI the file names (chosen in chat)
- Note: on 2026-12-16 my-docs/inbox gained Home.png — a picture of the whole Home screen (1440 × 3367). It is a document, not a Figma read; its small text is not trusted for exact copy.
- Note: the Figma link node 389:7203 (frame "Container", 1440 × 359) sent on 2026-12-16 is the "Inspiration for future getaways" block of Home section 5 — the same words as FR-010. Its picture is saved as my-website/figma/Container.png for comparison only. It is not a new page.
- Q: Which stays does the list show (place, dates, price, rating and picture file for each)? → A: The 12 identical stays the kit's ListingCard reads from Figma — Groveland, California / Yosemite National Park / Oct 23 - 28 / $289 night / 4.91 — with 1.png to 5.png on the first five cards (chosen in chat)
- Q: Where should the words inside the screen's instances come from (logo, Login, 5 service tabs, search bar, 4 chips)? → A: I'll send the part links one at a time (chosen in chat)
- Q: The kit now has a Callout part but its page use is blocked until reviewed — what should happen? → A: I run pnpm ds:review Callout myself; then the page uses the kit part and task T006 is dropped (chosen in chat)
- Q: The kit's ListingCard heart cannot toggle and the card cannot be clicked — keep Story 2? → A: The heart only shows; drop the toggle (chosen in chat)
