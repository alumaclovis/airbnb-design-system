---
kind: page
site: Airbnb
revision: 5
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; my-website/figma/Home.png (node 389:2752, 1440x3367); my-website/figma/Container.png (node 389:7203, 1440x359, section 5 only); my-website/figma/Home.layers.xml (structure/coordinates only, no copy); pnpm ds:catalog run 2026-12-17
facts_complete: true
open_questions: 0
---

# Website assembly plan

Revision 2, 2026-12-17: every part the page uses is in `pnpm ds:catalog` with page use allowed, every
open question of revision 1 is answered in chat, and the layout is expressed with the kit's Layout
tokens only. Ready for the student's approval. No page code exists yet (`web.config.json` routes `[]`).
Revision 3, 2026-12-17: no design change — only the `dependencyHash` of Tabs and SearchBar is corrected
to the exact value printed by `pnpm ds:catalog` (the revision 2 transcription had 67 characters).
Revision 4, 2026-12-17: no design change — the 12 invisible footer spacers get `children: [""]` because
Text requires children; `ai:check-page` rejected `children: []` as a missing required prop.
Revision 5, 2026-12-17: layout-only fixes seen in `pnpm web:compare` — the callout row overflowed the
1440px window (grid columns cannot shrink below a part's min-content), and the bottom bar's nine columns
were spread by space-between instead of grouping left/right. Columns become `minmax(0, 1fr)` and the
bottom bar gains a `1fr` spacer column. No copy, parts, sections or spacing values change.

## Sourced facts

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | `my-docs/specs/plan.md` → Website: one page, Home, route `/`, tab title "Airbnb"; five visual sections in screen order with exact copy for sections 3, 4 (title, 12 identical stays, chips confirmed in chat) and 5 (heading, 8 tab labels, 17 city + rental-type pairs, "Show more", Support 8 / Hosting 13 / Airbnb 6 items, bottom bar words). `my-docs/specs/spec.md` FR-001…FR-016. `my-website/figma/Home.png` + `Container.png` (saved 2026-12-16) for look only; `Home.layers.xml` for coordinates only (nodes 418:3084, 418:8305, 424:10741→767:348, 424:10650, 424:10741, 389:7203, 389:7358). `my-assets/images` holds `1.png`…`5.png`; `my-assets/icons` holds only PNGs. | Section 1 shows only Login (logo left out), section 2 shows only the h1 + SearchBar (5 service tabs left out), section 4's chips use the Chip part's single look (the first chip's dark look left out), cards carry no picture (ListingCard has no picture prop), the hero's photo background is left out (no matching file in `my-assets/images`), the footer's 5 icons and 3 social items are left out (no `.svg` in `my-assets/icons`, FR-016). The search filter and "No stays found." are left out (SearchBar's approved API has no typed text). Text mapping: page/section headings → `variant: title`; city names and footer column headings → `body`; rental types, footer items and bottom bar → `body-sm` + `tone: secondary` where the screen shows gray. | Q-05…Q-11 and Q-03 re-answered 2026-12-17 in chat (see Q&A). |
| Parts, public props, eligible scope and versions | `pnpm ds:catalog Text Button Tabs ListingCard Callout Chip SearchBar Login` (run 2026-12-17): Text/Button/Tabs = starter, full public API; ListingCard = approved_scope, visual `needs_review` (tokens changed after the 2026-12-15 review), props location/subtitle/dates/price/priceUnit/rating/className; Callout = approved_scope (review 2026-12-16T15:11:35.529Z), props title/status/listing/code/className; Chip = approved_scope (review 2026-12-16T15:35:54.322Z), prop children; SearchBar = approved_scope (review 2026-12-16T15:36:52.922Z), value props + click events, no typed text; Login = approved_scope (review 2026-12-16T16:23:32.262Z), hostLabel default "Become a Host", required languageLabel/menuLabel. Not in the catalog: Logo, ServiceIcon (no code). ButtonIcon = unverified, blocked, unused. | All eight used parts are declared in `catalog` with the four hashes of the 2026-12-17 run; every use stays inside `states: ["default"]`, which each reviewed scope covers. ListingCard's `priceUnit` is "night" without a leading space because the part renders `{price}{" "}{priceUnit}` (ListingCard.tsx line 80). No `href` anywhere: nothing on Home navigates (FR-009, FR-013, FR-015), so Link is not used. | Q-03/Q-12: use ListingCard now in its approved scope; the student's visual re-review happens later (chosen in chat 2026-12-17). |
| Routes, events, and real/demo outcomes | spec.md Story 1 + FR-007/FR-009; plan.md "Data and actions": the only planned event was the search filter; cards would go to `/listing` later; everything else only shows. | With the filter dropped (Q-09 answer) the page has **no events and no bindings**: the 12 stays are static props in the plan, not slot data. "No stays found." stays out with the filter. | Q-09: show all 12 cards, no filter (chosen in chat 2026-12-17). |
| Layout tokens, viewports and responsive behavior | plan.md Layout rules (student answers 2026-12-16): 80px side margin (footer area 48px), 80px between sections, card gap 22px across / 40px down, 4 cards per row, 1280px widest content, 4 callouts inside 1280px. `Home.layers.xml` coordinates for inner gaps: hero blocks 32px apart (418:8304: title 0-48, search bar 204), title→chips 29px and chips→cards 20px (424:10650/424:10648), callout column gap 23px (767:348 = 4×361 + 3×23), city grid 6 columns, 8px across / 24px down, name over type with 0 gap (389:7245), tabs→city list 40px (389:7211/389:7243), footer column row gap 16px (389:7362), city list→footer columns 72.8px, footer columns→bottom bar inside 389:7433. Source viewport 1440px, no breakpoint in the source. | The kit's layout validator accepts lengths only as Layout tokens, and the spacing scale is 4/8/16/24/32/48px, so every measured length is written exactly as `calc(var(--spacing) * n)` with n = px / 4 (e.g. 80px = `* 20`, 22px = `* 5.5`, 29px = `* 7.25`, 72.8px = `* 18.2`) — exact values from an approved token, never a nearest-token approximation. The kit has no neutral container part, so groups that the screen nests (city name over rental type, the three footer columns, chip row, card grid, city rows) are expressed as extra layout sections with flat parts; the footer's three columns use `grid-auto-flow: column` with 14 rows and invisible empty `Text` spacers to keep column alignment. `media` stays empty: the source defines no breakpoint. | Recorded from the documents; nothing to decide. |

### Left out of this revision (each with its reason, none invented around)

- Logo (T003) and the 5 hero service tabs (T004): no part exists (Q-05, Q-06).
- The hero's photo background: no matching file in `my-assets/images`; a page picture is only allowed from an existing exact name.
- Card pictures `1.png`…`5.png`: ListingCard's public API has no picture prop (Q-02, still true 2026-12-17).
- The first chip's dark selected look: Chip's reviewed scope is one look only (Q-08).
- The search filter and "No stays found.": SearchBar's approved API has no typed text (Q-09).
- The footer's 5 icons and the 3 social items: no `.svg` in `my-assets/icons` (FR-016); Icon's names are only add/close/search.
- The Listing page at `/listing`: planned later, when its Figma is ready.

## Q&A

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Home's sections 1-2 and the chips needed parts a page could not use yet. Choices: build the parts first; plan Home with catalog parts only; finish Chip + SearchBar only. | Build the parts first (chosen in chat 2026-12-16); done for Chip/SearchBar/Login/Callout/ListingCard, so revision 2 assembles Home with them (2026-12-17) | answered |
| Q-02 | FR-012 wants `1.png`…`5.png` on cards 1-5 but ListingCard has no picture prop. Choices: cards without pictures; change ListingCard from Figma first; leave section 4 out. | Cards without pictures (chosen in chat 2026-12-16); still true on 2026-12-17 | answered |
| Q-03 | ListingCard's visuals were flagged `needs_review` after the 2026-12-16 token import. Choices: the student runs `pnpm ds:review ListingCard` first; use the current approved scope now. | Superseded 2026-12-17: use it now in the approved scope, review later (chosen in chat) | answered |
| Q-04 | plan.md said Callout's page use was blocked; the catalog holds a review record from 2026-12-16 15:11. | I ran it — use Callout (chosen in chat 2026-12-16) | answered |
| Q-05 | Logo (T003): no plan, no code, no words. Impact: section 1 cannot show the logo. | Build Home now without the logo; add it later as a revision (chosen in chat 2026-12-17) | answered |
| Q-06 | Service tab (T004): no code; ServiceIcon approved but unbuilt. Impact: section 2 cannot show the 5 service tabs. | Build Home now without the 5 service tabs; ServiceIcon stays unbuilt and unused (chosen in chat 2026-12-17) | answered |
| Q-07 | Login (T007): needed words for the required `languageLabel`/`menuLabel`. | Use the Login part with "Language" and "Menu" — the words of its base Storybook story, seen in the student's review (chosen in chat 2026-12-17) | answered |
| Q-08 | Chip (T005): catalog eligibility and the 4 chips' words. | Chip is eligible and reviewed; the chips read Hot tubs, Motel, Guesthouse, Resort in the part's single look; the dark first-chip look stays out (chosen in chat 2026-12-17) | answered |
| Q-09 | SearchBar (T008): catalog eligibility, its words and the FR-007 filter wiring. | SearchBar is eligible and reviewed; it shows its Figma default words; no filter now, all 12 cards show, "No stays found." stays out (chosen in chat 2026-12-17) | answered |
| Q-10 | Home needs one h1 among "Start Your Trip with Airbnb", "Stay in Seoul", "Inspiration for future getaways". | "Start Your Trip with Airbnb" is the h1; the other two are h2 (chosen in chat 2026-12-17) | answered |
| Q-11 | Does section 3 show a heading of its own? | No heading — only the 4 callouts (chosen in chat 2026-12-17) | answered |

## Next steps (after approval, in order)

1. `pnpm ds:page docs/plans/pages/Airbnb.md` (writes `web.config.json` routes and the page skeleton).
2. Fill only declared slots — this plan declares none, so nothing to connect.
3. `pnpm ai:check-page Home`, then `pnpm typecheck`, `pnpm ds:guard`, `pnpm web:build`.
4. `pnpm web:compare Home` (pictures exist) and report visible differences; start `pnpm web:dev` for the student's look.

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "13ff719b828573b872fe96aa864b417842e25346fd3c961abdca918ac206ad65"
    },
    "Button": {
      "codeHash": "c08f05ffb88e39fd5c8a4dc662abe12a530c0549c793f12aa23e825629c0d26a",
      "cssHash": "d0b00eb69004d8d44e1e4a9e4163b675aa6320c5791a55b4deb8b10556cdf233",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "13ff719b828573b872fe96aa864b417842e25346fd3c961abdca918ac206ad65"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "13ff719b828573b872fe96aa864b417842e25346fd3c961abdca918ac206ad65"
    },
    "ListingCard": {
      "codeHash": "d543a5691c6cde6a8d7aceda2c11752cdb249b272ef3af37b79e03b6c6a7a18b",
      "cssHash": "03a2704c1442b9600419b9aa6fcde7fe1b4933e46e032e64340e2fd9ef32d33b",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "13ff719b828573b872fe96aa864b417842e25346fd3c961abdca918ac206ad65"
    },
    "Callout": {
      "codeHash": "d5c318d7edf55a07a8dd076b1bb0bc37fed9c2a49425e7368901adcac96244cb",
      "cssHash": "45763f05bd57119eb09571ee7398ca7cb733221a6ae4d1536cf9dc3095f9c89f",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "13ff719b828573b872fe96aa864b417842e25346fd3c961abdca918ac206ad65"
    },
    "Chip": {
      "codeHash": "d87e8756e011697a267fbb50b7f16b4fe141d5408b61b098776f3e301441ab39",
      "cssHash": "6d65fae872f071011506d90e9887c55cde61aa3f2a9775763b0b595e5eefc1c4",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "13ff719b828573b872fe96aa864b417842e25346fd3c961abdca918ac206ad65"
    },
    "SearchBar": {
      "codeHash": "79f39e2c76878b1a7e86d35f9c5d298b78820e407b5de3e0e5b1c4bd969d461a",
      "cssHash": "0261d7bb387b6e1ca77c01617da46810f79d522d5887d9212fd928cd89230715",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "13ff719b828573b872fe96aa864b417842e25346fd3c961abdca918ac206ad65"
    },
    "Login": {
      "codeHash": "c0a526e2c7889aab4cd5bbaae2fa3f1333d2854e530b016c22fade15d1294f88",
      "cssHash": "53a7e34be7fbe5ff3c7fbdccc2c9c68a8a464001bc0afcf9fe31ee486fbde364",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "13ff719b828573b872fe96aa864b417842e25346fd3c961abdca918ac206ad65"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Airbnb",
      "evidence": "my-docs/specs/plan.md (Website, 2026-12-16) and my-docs/specs/spec.md FR-001…FR-016; my-website/figma/Home.png (Figma node 389:2752, 1440x3367, saved 2026-12-16) and my-website/figma/Container.png (node 389:7203, saved 2026-12-16) for look; my-website/figma/Home.layers.xml for coordinates only; pnpm ds:catalog run 2026-12-17 for the eight parts' hashes and reviewed scopes; chat answers 2026-12-16 and 2026-12-17 (Q-01…Q-11).",
      "responsive": "Source viewport 1440px only; the screen defines no breakpoint, so media is empty. Expected result at 1440px: 1280px content column at 80px side margins (footer area 48px), 80px between the five visual sections, 4 cards per row with 22px across / 40px down, 4 callouts inside 1280px, city list 6 columns with 8px across / 24px down.",
      "sections": [
        {
          "id": "top-nav",
          "items": [
            { "id": "login", "component": "Login", "props": { "languageLabel": "Language", "menuLabel": "Menu" }, "states": ["default"] }
          ]
        },
        {
          "id": "hero",
          "items": [
            { "id": "hero-title", "component": "Text", "props": { "as": "h1", "variant": "title" }, "children": ["Start Your Trip with Airbnb"], "states": ["default"] },
            { "id": "hero-search", "component": "SearchBar", "props": {}, "states": ["default"] }
          ]
        },
        {
          "id": "reservations",
          "items": [
            { "id": "reservation-1", "component": "Callout", "props": { "title": "Your reservation", "status": "CANCELED", "listing": "tiny house, tiny farm", "code": "Reservation code: XMPQKAPZ6D" }, "states": ["default"] },
            { "id": "reservation-2", "component": "Callout", "props": { "title": "Your reservation", "status": "CANCELED", "listing": "tiny house, tiny farm", "code": "Reservation code: XMPQKAPZ6D" }, "states": ["default"] },
            { "id": "reservation-3", "component": "Callout", "props": { "title": "Your reservation", "status": "CANCELED", "listing": "tiny house, tiny farm", "code": "Reservation code: XMPQKAPZ6D" }, "states": ["default"] },
            { "id": "reservation-4", "component": "Callout", "props": { "title": "Your reservation", "status": "CANCELED", "listing": "tiny house, tiny farm", "code": "Reservation code: XMPQKAPZ6D" }, "states": ["default"] }
          ]
        },
        {
          "id": "stays-title",
          "items": [
            { "id": "stays-heading", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Stay in Seoul"], "states": ["default"] }
          ]
        },
        {
          "id": "stays-chips",
          "items": [
            { "id": "chip-1", "component": "Chip", "props": {}, "children": ["Hot tubs"], "states": ["default"] },
            { "id": "chip-2", "component": "Chip", "props": {}, "children": ["Motel"], "states": ["default"] },
            { "id": "chip-3", "component": "Chip", "props": {}, "children": ["Guesthouse"], "states": ["default"] },
            { "id": "chip-4", "component": "Chip", "props": {}, "children": ["Resort"], "states": ["default"] }
          ]
        },
        {
          "id": "stays-cards",
          "items": [
            { "id": "card-1", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-2", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-3", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-4", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-5", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-6", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-7", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-8", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-9", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-10", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-11", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] },
            { "id": "card-12", "component": "ListingCard", "props": { "location": "Groveland, California", "subtitle": "Yosemite National Park", "dates": "Oct 23 - 28", "price": "$289", "priceUnit": "night", "rating": "4.91" }, "states": ["default"] }
          ]
        },
        {
          "id": "footer-heading",
          "items": [
            { "id": "footer-title", "component": "Text", "props": { "as": "h2", "variant": "title" }, "children": ["Inspiration for future getaways"], "states": ["default"] }
          ]
        },
        {
          "id": "footer-tabs",
          "items": [
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "size": "sm",
                "defaultTab": "popular",
                "items": [
                  { "id": "popular", "label": "Popular", "content": "" },
                  { "id": "arts-culture", "label": "Arts & culture", "content": "" },
                  { "id": "beach", "label": "Beach", "content": "" },
                  { "id": "mountains", "label": "Mountains", "content": "" },
                  { "id": "outdoors", "label": "Outdoors", "content": "" },
                  { "id": "things-to-do", "label": "Things to do", "content": "" },
                  { "id": "travel-tips", "label": "Travel tips & inspiration", "content": "" },
                  { "id": "airbnb-friendly", "label": "Airbnb-friendly apartments", "content": "" }
                ]
              },
              "states": ["default"]
            }
          ]
        },
        {
          "id": "city-row-1",
          "items": [
            { "id": "city-1-name", "component": "Text", "props": { "variant": "body" }, "children": ["Washington"], "states": ["default"] },
            { "id": "city-2-name", "component": "Text", "props": { "variant": "body" }, "children": ["West Palm Beach"], "states": ["default"] },
            { "id": "city-3-name", "component": "Text", "props": { "variant": "body" }, "children": ["Savannah"], "states": ["default"] },
            { "id": "city-4-name", "component": "Text", "props": { "variant": "body" }, "children": ["Manhattan"], "states": ["default"] },
            { "id": "city-5-name", "component": "Text", "props": { "variant": "body" }, "children": ["Kansas City"], "states": ["default"] },
            { "id": "city-6-name", "component": "Text", "props": { "variant": "body" }, "children": ["Destin"], "states": ["default"] },
            { "id": "city-1-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Apartment rentals"], "states": ["default"] },
            { "id": "city-2-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Cottage rentals"], "states": ["default"] },
            { "id": "city-3-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Villa rentals"], "states": ["default"] },
            { "id": "city-4-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Vacation rentals"], "states": ["default"] },
            { "id": "city-5-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Apartment rentals"], "states": ["default"] },
            { "id": "city-6-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["House rentals"], "states": ["default"] }
          ]
        },
        {
          "id": "city-row-2",
          "items": [
            { "id": "city-7-name", "component": "Text", "props": { "variant": "body" }, "children": ["Amsterdam"], "states": ["default"] },
            { "id": "city-8-name", "component": "Text", "props": { "variant": "body" }, "children": ["St. Petersburg"], "states": ["default"] },
            { "id": "city-9-name", "component": "Text", "props": { "variant": "body" }, "children": ["Las Vegas"], "states": ["default"] },
            { "id": "city-10-name", "component": "Text", "props": { "variant": "body" }, "children": ["Cartagena"], "states": ["default"] },
            { "id": "city-11-name", "component": "Text", "props": { "variant": "body" }, "children": ["Milan"], "states": ["default"] },
            { "id": "city-12-name", "component": "Text", "props": { "variant": "body" }, "children": ["Pocono Mountains"], "states": ["default"] },
            { "id": "city-7-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Cabin rentals"], "states": ["default"] },
            { "id": "city-8-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Vacation rentals"], "states": ["default"] },
            { "id": "city-9-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["House rentals"], "states": ["default"] },
            { "id": "city-10-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Villa rentals"], "states": ["default"] },
            { "id": "city-11-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Condo rentals"], "states": ["default"] },
            { "id": "city-12-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Monthly Rentals"], "states": ["default"] }
          ]
        },
        {
          "id": "city-row-3",
          "items": [
            { "id": "city-13-name", "component": "Text", "props": { "variant": "body" }, "children": ["Sacramento"], "states": ["default"] },
            { "id": "city-14-name", "component": "Text", "props": { "variant": "body" }, "children": ["Jersey City"], "states": ["default"] },
            { "id": "city-15-name", "component": "Text", "props": { "variant": "body" }, "children": ["Broken Bow"], "states": ["default"] },
            { "id": "city-16-name", "component": "Text", "props": { "variant": "body" }, "children": ["Osaka"], "states": ["default"] },
            { "id": "city-17-name", "component": "Text", "props": { "variant": "body" }, "children": ["Sarasota"], "states": ["default"] },
            { "id": "show-more", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["Show more"], "states": ["default"] },
            { "id": "city-13-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Apartment rentals"], "states": ["default"] },
            { "id": "city-14-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["House rentals"], "states": ["default"] },
            { "id": "city-15-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Cottage rentals"], "states": ["default"] },
            { "id": "city-16-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["House rentals"], "states": ["default"] },
            { "id": "city-17-type", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["House rentals"], "states": ["default"] }
          ]
        },
        {
          "id": "footer-columns",
          "items": [
            { "id": "support-heading", "component": "Text", "props": { "variant": "body-sm" }, "children": ["Support"], "states": ["default"] },
            { "id": "support-1", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Help Center"], "states": ["default"] },
            { "id": "support-2", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Get help with a safety issue"], "states": ["default"] },
            { "id": "support-3", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["AirCover"], "states": ["default"] },
            { "id": "support-4", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Travel insurance"], "states": ["default"] },
            { "id": "support-5", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Anti-discrimination"], "states": ["default"] },
            { "id": "support-6", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Disability support"], "states": ["default"] },
            { "id": "support-7", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Cancellation options"], "states": ["default"] },
            { "id": "support-8", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Report neighborhood concern"], "states": ["default"] },
            { "id": "spacer-support-9", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-support-10", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-support-11", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-support-12", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-support-13", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "hosting-heading", "component": "Text", "props": { "variant": "body-sm" }, "children": ["Hosting"], "states": ["default"] },
            { "id": "hosting-1", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Airbnb your home"], "states": ["default"] },
            { "id": "hosting-2", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Airbnb your hotel"], "states": ["default"] },
            { "id": "hosting-3", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Airbnb your experience"], "states": ["default"] },
            { "id": "hosting-4", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Airbnb your service"], "states": ["default"] },
            { "id": "hosting-5", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["AirCover for Hosts"], "states": ["default"] },
            { "id": "hosting-6", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Earnings Protection"], "states": ["default"] },
            { "id": "hosting-7", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Hosting resources"], "states": ["default"] },
            { "id": "hosting-8", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Community Center"], "states": ["default"] },
            { "id": "hosting-9", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Hosting responsibly"], "states": ["default"] },
            { "id": "hosting-10", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Airbnb-friendly apartments"], "states": ["default"] },
            { "id": "hosting-11", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Join a free hosting class"], "states": ["default"] },
            { "id": "hosting-12", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Find a co‑host"], "states": ["default"] },
            { "id": "hosting-13", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Refer a host"], "states": ["default"] },
            { "id": "airbnb-heading", "component": "Text", "props": { "variant": "body-sm" }, "children": ["Airbnb"], "states": ["default"] },
            { "id": "airbnb-1", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["2026 Summer Release"], "states": ["default"] },
            { "id": "airbnb-2", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Newsroom"], "states": ["default"] },
            { "id": "airbnb-3", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Careers"], "states": ["default"] },
            { "id": "airbnb-4", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Investors"], "states": ["default"] },
            { "id": "airbnb-5", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Gift cards"], "states": ["default"] },
            { "id": "airbnb-6", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Airbnb.org emergency stays"], "states": ["default"] },
            { "id": "spacer-airbnb-7", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-airbnb-8", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-airbnb-9", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-airbnb-10", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-airbnb-11", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-airbnb-12", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] },
            { "id": "spacer-airbnb-13", "component": "Text", "props": { "variant": "body-sm" }, "children": [""], "states": ["default"] }
          ]
        },
        {
          "id": "footer-bottom",
          "items": [
            { "id": "bottom-copyright", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["© 2026 Airbnb, Inc."], "states": ["default"] },
            { "id": "bottom-dot-1", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["·"], "states": ["default"] },
            { "id": "bottom-privacy", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Privacy"], "states": ["default"] },
            { "id": "bottom-dot-2", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["·"], "states": ["default"] },
            { "id": "bottom-terms", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Terms"], "states": ["default"] },
            { "id": "bottom-dot-3", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["·"], "states": ["default"] },
            { "id": "bottom-privacy-choices", "component": "Text", "props": { "variant": "body-sm", "tone": "secondary" }, "children": ["Your Privacy Choices"], "states": ["default"] },
            { "id": "bottom-language", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["English (US)"], "states": ["default"] },
            { "id": "bottom-currency", "component": "Button", "props": { "variant": "tertiary", "size": "s" }, "children": ["₩ KRW"], "states": ["default"] }
          ]
        }
      ],
      "layout": {
        "top-nav": {
          "display": "flex",
          "justify-content": "flex-end",
          "align-items": "center",
          "height": "calc(var(--spacing) * 20)",
          "padding-inline": "calc(var(--spacing) * 20)"
        },
        "hero": {
          "display": "grid",
          "row-gap": "calc(var(--spacing) * 8)",
          "padding-inline": "calc(var(--spacing) * 20)",
          "padding-block": "calc(var(--spacing) * 20)",
          "margin-block": "0 calc(var(--spacing) * 20)"
        },
        "reservations": {
          "display": "grid",
          "grid-template-columns": "repeat(4, minmax(0, 1fr))",
          "column-gap": "calc(var(--spacing) * 5.75)",
          "padding-inline": "calc(var(--spacing) * 20)",
          "margin-block": "0 calc(var(--spacing) * 20)"
        },
        "stays-title": {
          "max-width": "calc(var(--spacing) * 320)",
          "margin-inline": "auto",
          "margin-block": "0 calc(var(--spacing) * 7.25)"
        },
        "stays-chips": {
          "display": "flex",
          "column-gap": "calc(var(--spacing) * 5)",
          "max-width": "calc(var(--spacing) * 320)",
          "margin-inline": "auto",
          "margin-block": "0 calc(var(--spacing) * 5)"
        },
        "stays-cards": {
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "column-gap": "calc(var(--spacing) * 5.5)",
          "row-gap": "calc(var(--spacing) * 10)",
          "max-width": "calc(var(--spacing) * 320)",
          "margin-inline": "auto",
          "margin-block": "0 calc(var(--spacing) * 20)"
        },
        "footer-heading": {
          "padding-inline": "calc(var(--spacing) * 12)"
        },
        "footer-tabs": {
          "padding-inline": "calc(var(--spacing) * 12)",
          "margin-block": "0 calc(var(--spacing) * 10)"
        },
        "city-row-1": {
          "display": "grid",
          "grid-template-columns": "repeat(6, minmax(0, 1fr))",
          "column-gap": "calc(var(--spacing) * 2)",
          "row-gap": "0",
          "padding-inline": "calc(var(--spacing) * 12)",
          "margin-block": "0 calc(var(--spacing) * 6)"
        },
        "city-row-2": {
          "display": "grid",
          "grid-template-columns": "repeat(6, minmax(0, 1fr))",
          "column-gap": "calc(var(--spacing) * 2)",
          "row-gap": "0",
          "padding-inline": "calc(var(--spacing) * 12)",
          "margin-block": "0 calc(var(--spacing) * 6)"
        },
        "city-row-3": {
          "display": "grid",
          "grid-template-columns": "repeat(6, minmax(0, 1fr))",
          "column-gap": "calc(var(--spacing) * 2)",
          "row-gap": "0",
          "padding-inline": "calc(var(--spacing) * 12)",
          "margin-block": "0 calc(var(--spacing) * 18.2)"
        },
        "footer-columns": {
          "display": "grid",
          "grid-template-columns": "repeat(3, minmax(0, 1fr))",
          "grid-template-rows": "repeat(14, auto)",
          "grid-auto-flow": "column",
          "row-gap": "calc(var(--spacing) * 4)",
          "padding-inline": "calc(var(--spacing) * 12)",
          "margin-block": "0 calc(var(--spacing) * 6.25)"
        },
        "footer-bottom": {
          "display": "grid",
          "grid-template-columns": "repeat(7, auto) 1fr auto auto",
          "align-items": "center",
          "column-gap": "calc(var(--spacing) * 2)",
          "padding-inline": "calc(var(--spacing) * 12)"
        }
      },
      "media": []
    }
  ]
}
```
