# Constitution

<!--
The AI writes this file from my-docs/inbox when you ask it to organize your documents. To change something, tell the AI in the chat.
The rules every later step must follow. Keep it short.
Missing facts: write [NEEDS CLARIFICATION: your question]. Never guess.
-->

## Project

- Name: Airbnb (from: tab title "Airbnb" and the "airbnb-logo" in the top navigation)
- In one sentence: A site for browsing stays and choosing a listing to book (from: Home — "For: browsing stays and choosing a listing to book")

## Audience

- Main users: Visitors browsing stays to book
- What they want to do: browse stays and choose a listing to book (from: Home page purpose)

## Principles

1. The Figma screen is the source for the page: its five sections and its exact words win where my earlier answers described something else (from: "Use the Figma screen's 5 sections and exact words").
2. Every stay card shows the same things: picture, place, dates, price, rating, heart (from: "stay cards (picture, place, dates, price, rating, heart)"). The Card part's own Figma link confirms its exact fields.
3. Searching narrows the list, and an empty result is told to the visitor: "No stays found." (from: "shows only the cards whose place matches the typed word").
4. A stay card is the way to a listing: clicking it goes to /listing (from: "Stay list, a stay card: goes to /listing").
5. The screen's spacing is kept exactly: 80px side margin (footer area 48px), 80px between sections, 1280px widest content, 4 cards in a row, 22px between cards across and 40px down (from: my answers on 2026-12-16).

## Voice and tone

<!-- How the website talks, only in words from your documents. -->

- Short and plain, like my copy: "Stay in Seoul", "Show more", "No stays found."

## Look and feel

- Figma file: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=389-2752&m=dev (frame "Home", node 389:2752, 1440 × 3367)
- Mood words: from my Figma design (colors imported 2026-12-16: 22 primitives added, none changed, 12 kept, sample colors removed, approved roles unchanged)
- Notes from the documents: <!-- Colors and fonts come from your Figma file. Copy any color or font named in the documents here as a note only. --> No color or font is named in my documents; they come from the Figma tokens. Page copy comes from the Figma screen's own text (see `plan.md` → Sections and copy). My earlier answers named "Popular homes", "Become a host" and "© 2026 Airbnb"; the screen says "Stay in Seoul" and "© 2026 Airbnb, Inc." and has no "Become a host" text node, so the screen wins. Words that are mine and not on the screen: "No stays found."

## Out of scope

- Only Home for now — no other pages. The next page comes when its Figma is ready.
- The Listing page at `/listing` is not built now: it is planned later, when its Figma is ready.
- No real booking, sign-in, currency or language switching: the screen's clickable items (service tabs, chips, inspiration tabs, "Show more", the language and currency buttons, the social items, Login) only show, and clicking them does nothing.
- Nothing on the page navigates yet: the 17 city items and the footer's Support / Hosting / Airbnb items, "Privacy", "Terms" and "Your Privacy Choices" go nowhere, so they are text, not links.

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
