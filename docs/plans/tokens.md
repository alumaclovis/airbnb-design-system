---
kind: tokens
revision: 5
status: approved
source_url: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=418-3150
palette_hash: d32aa2b2321877f9af77e0763df7a2ca61fd842d53611af6f96172ad8c2a2207
content_hash: 3a9f96e9f9fdda9aa9f00fb309be83c34319ddb45a4a14c48a87932a60572d93
open_questions: 0
---
# Student color role proposal

Student Figma file / node / read time: file `oivjXlQ6M8atCUHL4VLWw7` ("testing Airbnb UI Kit (Community) - Copy"), palette node `245:3518`, read 2026-12-15 by the AI with `pnpm ds:figma` (MCP `get_variable_defs`). 25 variables were read at that node: 20 colors, 2 text styles (`Body Copy/12pt Regular`, `Body Copy/18pt Semibold`) and 3 gradient variables whose values Figma did not send. Earlier part reads (`420:8330` Button Icon, `393:9507` Icon button) contributed `Shade 02`, `Shade 01`, `Neutral 02` and the four `--gradient-icon-button-*` tokens converted from the Icon button design. Revision 3 re-ran `pnpm ds:figma` on part node `418:3150` (Service tab) at 2026-12-15: Added `Body Copy/16pt Semibold`, `Body Copy/16pt Regular`; Changed none; Kept 23. Revision 4 re-ran `pnpm ds:figma` on `418:3150` and on `245:3518` at 2026-12-16 while planning the ListingCard part (`421:8479`): Added none, Changed none, Kept 45 and 24 — the palette still holds 22 colors, so the three Service tab fills are still not declared variables anywhere in the Figma file. Revision 5 (2026-12-16) adds one role while planning the SearchBar part (`418:8282`) and re-imports nothing: that part's read binds only variables the palette already holds (`Shade 01`, `Shade 02`, `Neutral 04`, `Neutral 07`, `Primary 02`), so `pnpm ds:figma` was not run again and no color was Added or Changed.

Basis for the role choices and what the student decides: the student's Figma file declares **primitive names only** (`Neutral 01…08`, `Shade 01/02`, `Primary 01/02`, `Accent 01/02`, `Error 01/02`, `Link`, `Discounts`). It declares **no semantic role collection**, so every row below is an AI proposal built from (a) the declared Figma names, (b) the exact colors measured in the parts already read in this chat, and (c) the kit's own lightness conventions for neutrals (bg/surface lightest, border ≈ 0.85, border-strong/disabled ≈ 0.65–0.72, secondary text ≈ 0.45, text darkest). The student decides all roles with one bundled choice per revision.

Known gaps the student should see before approving:
1. **No amber/orange is declared**, so `warning` has no true source color and is proposed as a reuse of `Error 02`. Adding a warning color in Figma and re-importing gives it a real value in a later revision.
2. **No third brand step is declared**, so `primary-active` reuses `Accent 02`. Revision 3 proposed the real third step (`#C72D65`, the Icon button pressed gradient's darkest stop) for a `service-tab-border-selected` role; revision 4 postpones that row (gap 4), so `primary-active` keeps its approved `accent-02` mapping and `#C72D65` stays out of the palette until it is declared in Figma.
3. `Shade 02 - 5%` and `Shade 02 - 30%` are declared in Figma but the generated tokens show them as solid `#222222`, i.e. their alpha is not visible in `src/tokens/tokens.css`. They are not proposed for any role (a translucent scrim cannot guarantee contrast); if a part needs them, the alpha has to be confirmed first. This is why the ListingCard heart picture (fill `#222222` at 30% + white 2px stroke) keeps its own SVG colors instead of taking a role.
4. Revision 2 left `#F2F2F2` (Icon button Disabled), `#000000` (Icon button Size S focus ring), `#FCEDED`, `#C72D65` and `#F1A4A433` (Service tab) unresolved. Revision 3 tried to resolve the three Service tab values with new primitives, but `pnpm ds:apply-token-plan --prepare` only accepts primitives that exist in the Figma import, and the re-imports of 2026-12-16 added none. **The student chose to postpone those three rows** (Q&A below), so revision 4's table does not contain them. They come back in a later revision once the student declares `#FCEDED`, `#C72D65` and `#F1A4A4` (20%) as Figma variables bound to the Service tab fills and the AI re-imports node `418:3150`. `#F2F2F2` and `#000000` stay unresolved until the Icon button Disabled / Size S focus states are requested.

Colors without a role are still usable as primitives (`neutral-04`, `neutral-05`, `accent-01`, `error-01`, `primary-01`, `shade-02-5`, `shade-02-30`). Revision 4 gives `neutral-08` its first role (`text-tertiary`) and adds a second role for `neutral-06` (`surface-media`), which already serves `text-disabled`; two roles on one primitive are kept apart on purpose because their meanings differ. Revision 5 adds a second role for `neutral-04` (`divider`), which already serves `icon-button-bg-hover`, for the same reason: a hairline that outlines a control and separates its fields is not an Icon button's hover fill, even though the value is identical.

<!-- token-mappings:start -->
| Role | Student primitive | Imported Figma node | Raw value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | Lightest declared color; page/screen background. The Service tab inner icon reads exactly #FFFFFF on its fill. |
| surface | neutral-01 | 245:3518 | #F7F7F7 | One step below white for sections/cards. The Icon button Disabled root background reads exactly #F7F7F7. |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | Raised surfaces (menus, modals, cards) sit white above the #F7F7F7 surface; nothing declared is lighter than white. |
| border | neutral-03 | 245:3518 | #DDDDDD | Hairline divider step (kit convention lightness ~0.85). The Icon button base state reads exactly #DDDDDD. |
| border-strong | shade-02 | 245:3518 | #222222 | The Icon button Focus state (Size L, Type Secondary and Type Primary) draws its ring border in exactly #222222; no other dark outline color is declared. |
| divider | neutral-04 | 245:3518 | #D3D3D3 | SearchBar (418:8282) draws its 1px outline and the 3 vertical separators between its fields in exactly #D3D3D3 (Figma variable Neutral 04, read 2026-12-16). The approved `border` role is #DDDDDD (neutral-03), a different color, and no near color may be substituted; `icon-button-bg-hover` has this exact value but means an Icon button's hover fill, so reusing it would couple this outline to that role. Second role on neutral-04, kept apart on purpose: a hairline separator, not a component hover fill. |
| text | shade-02 | 245:3518 | #222222 | Darkest declared color. Every icon stroke read in Button Icon, Icon button and Service tab is exactly #222222, and the ListingCard location, price, score and star are exactly #222222. |
| text-secondary | neutral-07 | 245:3518 | #717171 | Kit secondary-text lightness step (~0.45); Neutral 07 is the declared mid gray. No part read so far uses it, so this row rests on the name and lightness only. |
| text-tertiary | neutral-08 | 245:3518 | #5E5E5E | ListingCard (421:8479) layers 238:2501 "Yosemite National Park" and 238:2502 "Oct 23 - 28" read exactly #5E5E5E (Figma variable Neutral 08). No approved role has this value, and text-secondary (#717171) is a different color, so a near color may not be substituted. Third text step below text-secondary. |
| text-disabled | neutral-06 | 245:3518 | #B0B0B0 | Kit disabled-text lightness step (~0.65); disabled text is exempt from contrast. The ButtonIcon Disabled story already renders it. |
| surface-media | neutral-06 | 245:3518 | #B0B0B0 | ListingCard (421:8479) layer 238:2495 "image", the 303x287 picture block with 12px corners, reads exactly #B0B0B0 (Figma variable Neutral 06). It is a media/picture background, not disabled text, so text-disabled is not reused for it even though the value is the same: same value, different role. |
| primary | primary-02 | 245:3518 | #FF385C | Declared "Primary 02" is the Airbnb brand red and the most saturated declared brand color; the Icon button Primary gradients are built from this brand family. |
| primary-hover | accent-02 | 245:3518 | #D03660 | The Icon button hover/pressed gradients use the stop rgb(209,54,96) = #D13660; Accent 02 (#D03660) is the declared solid for that darker brand pink. |
| primary-active | accent-02 | 245:3518 | #D03660 | No third brand step is declared; the pressed gradient's darkest stop #C72D65 is not a declared variable, so pressed reuses Accent 02. |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White icon/text on the brand fill: the Service tab inner element reads #FFFFFF and the Icon button Primary icon sits white on the gradient. Contrast against primary is about 3.5:1, so it is for icons and large text. |
| danger | error-02 | 245:3518 | #C13515 | Declared "Error 02", the kit's alert red (hue ~11 degrees, inside the danger band). |
| success | discounts | 245:3518 | #008A05 | The only declared green (hue ~122 degrees); "Discounts" is the kit's positive/price-drop color. |
| warning | error-02 | 245:3518 | #C13515 | Gap: the palette declares no amber or orange. Error 02 is the only remaining declared alert color, so warning reuses it until a warning color exists in Figma. |
| info | link | 245:3518 | #004CC4 | Declared "Link" blue (hue ~217 degrees, inside the info band); informational text and links. |
| icon-button-bg | neutral-02 | 245:3518 | #EBEBEB | Icon button (393:9507) Default, Size L, Type Secondary: the inner fill layer is exactly #EBEBEB. Also the Size S Hover and Pressed circle fill. No standard role covers a component fill, so the student approved this extra role. |
| icon-button-bg-hover | neutral-04 | 245:3518 | #D3D3D3 | Icon button Hover, Size L, Type Secondary: root and inner fill are exactly #D3D3D3. |
| icon-button-bg-pressed | neutral-05 | 245:3518 | #C2C2C2 | Icon button Pressed, Size L, Type Secondary: root and inner fill are exactly #C2C2C2. |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-tertiary | bg | 6.48:1 | pass |
| text-tertiary | surface | 6.05:1 | pass |
| text-tertiary | surface-raised | 6.48:1 | pass |
| text-disabled | bg | 2.17:1 | disabled (exempt) |
| text-disabled | surface | 2.02:1 | disabled (exempt) |
| text-disabled | surface-raised | 2.17:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 4.80:1 | pass |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 5.54:1 | pass |
| warning | surface | 5.18:1 | pass |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Q&A and student review

- Q: Use these 16 role mappings as proposed (bg/surface/surface-raised/border/border-strong/text/text-secondary/text-disabled/primary/primary-hover/primary-active/on-primary/danger/success/warning/info)? → A: "Use these roles" (AI proposal, chosen in chat 2026-12-15).
- Student decision and reason for it: the student accepted the whole proposed table in one bundled choice, including the two declared gaps (`warning` reusing `error-02` because the palette has no amber, and `primary-active` reusing `accent-02` because no third brand step is declared) and `border-strong` = `#222222` for the Icon button focus ring.
- Revision 2 (2026-12-15) — Q: The Icon button needs fills that no approved role covers (`#EBEBEB`, `#D3D3D3`, `#C2C2C2` are declared primitives with no role; component CSS may only use semantic/layout tokens). How should I get them? → A: "Add 3 extra roles now" (AI proposal, chosen in chat): `icon-button-bg` = neutral-02 `#EBEBEB`, `icon-button-bg-hover` = neutral-04 `#D3D3D3`, `icon-button-bg-pressed` = neutral-05 `#C2C2C2`. The student chose this option knowing that `#F2F2F2` is not declared anywhere and that the Disabled state therefore stays out of scope until it exists in Figma.
- Revision 2 evidence: the extra roles come from the kit's own Figma read of node 393:9507 (Colors by state) plus the original Figma SVG assets downloaded from the local Figma asset server for the Size S variants (`#EBEBEB` circle on Hover and Pressed).
- Revision 3 (2026-12-15) — Q: The Service tab part (418:3150) needs the three fills that revision 2 left unresolved (`#FCEDED` hover tile, `#C72D65` selected stroke, `#F1A4A433` selected overlay). Component CSS may only use semantic/layout tokens and no near color may be substituted. How should I get them? → A: "Change some roles" (AI proposal, chosen in chat): only `service-tab-overlay-selected` changes, and only its name — the student picked `service-tab-tint-selected`. Final roles: `service-tab-bg-hover`, `service-tab-border-selected`, `service-tab-tint-selected`. Values and primitives are exactly as measured in Figma; no near color was substituted.
- Revision 3 — Q: `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` rejected the first draft ("there is no primitive rose-01 (new) in your Figma"): roles may only map to primitives declared as variables in the student's Figma file, and the three Service tab fills are plain design fills, not variables. How should the kit get them? → A: "I'll add them in Figma" (chosen in chat): the student declares three color variables and binds them to the Service tab fills; the AI then re-runs `pnpm ds:figma` on node 418:3150 and this table's primitive column is filled in with the imported names before `--prepare` runs again.
- Revision 4 (2026-12-16) — Q: The ListingCard part (421:8479) uses two colors that no approved role has: `#5E5E5E` on the park and dates lines and `#B0B0B0` on its 303x287 picture block. `text-secondary` is `#717171` and `text-disabled` is the same value as `#B0B0B0` but means disabled text, and a near color or a wrong role may not be substituted. How should I get them? → A: "2 new roles, pictures copied as-is" (AI proposal, chosen in chat): `text-tertiary` = neutral-08 `#5E5E5E` and `surface-media` = neutral-06 `#B0B0B0`. The same answer settled the card's three pictures: the multi-color heart (fill `#222222` at 30% + white 2px stroke) and the multi-color dots (white + `#DDDDDD`) are copied from their Figma SVG sources with their own colors and get no role, and the single-color star follows the existing `text` role through `currentColor`. No extra single-use role was created for them.
- Revision 4 (2026-12-16) — Q: `--prepare` validates every row of this table, and the three Service tab rows from revision 3 still name primitives that are not in the Figma import; the re-imports of node 418:3150 and node 245:3518 on 2026-12-16 both reported "Added: none, Changed: none" (22 colors). How should I unblock the table? → A: "Postpone the Service tab rows" (chosen in chat): `service-tab-bg-hover`, `service-tab-border-selected` and `service-tab-tint-selected` leave the table in revision 4 so that the two ListingCard roles can be prepared, approved and applied. Consequence the student accepted: the ServiceIcon part keeps waiting for those three colors, and they return to this table only after the student declares `#FCEDED`, `#C72D65` and `#F1A4A4` (20%) as Figma variables bound to the Service tab fills and the AI re-imports node 418:3150 in a later revision. Nothing was deleted silently — the revision 3 decisions above stay on record.
- Revision 5 (2026-12-16) — Q: The SearchBar part (`418:8282`) draws its 1px outline and the 3 vertical separators between its fields in `#D3D3D3` (Figma variable Neutral 04). No approved role carries that value with that meaning: `border` is `#DDDDDD`, a different color that may not be substituted as a near match, and `icon-button-bg-hover` is exactly `#D3D3D3` but means the Icon button Size-L hover background. How should the kit get it? → A: "New semantic token" (AI proposal, chosen in chat): one new role for both uses, instead of borrowing the Icon button hover role (which would couple this outline to that role's palette changes) or building the part without its outline and separators.
- Revision 5 (2026-12-16) — Q: What should that new role be called, given that it covers both the bar's 1px outline and the 3 inner separators, and that `#D3D3D3` is darker than `border` (`#DDDDDD`) but far lighter than `border-strong` (`#222222`)? → A: "`--color-divider`" (AI proposal, chosen in chat): the student chose `divider` over `border-hairline` (misleading next to the lighter `border`, which is also 1px) and over `border-field` (names only the outline, not the separators). Recorded row: `divider` = `neutral-04` `#D3D3D3`, imported node `245:3518`.
- Revision 5 scope: only that one row is added. The three postponed Service tab rows (gap 4) stay out of the table, and the 21 rows approved in revision 4 keep their exact mappings, so applying revision 5 adds `--color-divider` and changes no existing token value or role.
- `open_questions` is 0 because the student's real chat answers are recorded above. The AI did not answer for the student and did not delete a question.
- After that: `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` fixes the contrast table and the hashes (it does not approve). Then the AI summarizes role → color in chat and asks "Approve revision 5" / "Change something". Only after the student picks approval does the AI change the single `status:` line and run `pnpm ds:apply-token-plan docs/plans/tokens.md`.
- Any content change after approval needs a new revision and a new approval.
