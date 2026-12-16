---
kind: component
component: IconButton
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=393-9507&m=dev
scope_nodes: [393:9506, 393:9504, 393:9505, 393:9502, 414:1896, 414:1903, 414:1910, 414:1924]
facts_complete: true
open_questions: 0
---

# IconButton implementation plan (Figma "Icon button", node 393:9507)

## 1. Request and rules applied

- Requested work: "build the button for me and update the Storybook" — implement the Figma part `Icon button` (node 393:9507) in the kit's existing `IconButton` part and make sure it shows correctly in Storybook.
- Common rules read: `docs/ai/work-card.md` v1 (§0 student folders, §1 evidence, §2 plan→approval→implement, §3 tokens, §4 components, §6 verify). The detail documents (`docs/ai-component-workflow.md`, `docs/ai-design-system-spec.md`) were not preloaded, as QWEN.md requires; no unresolved question needed them.
- Spec read: `docs/templates/component-plan.md` (this structure) and `docs/plans/tokens.md` revision 2 (approved color roles).
- Figma file / node / read time / cache: file `oivjXlQ6M8atCUHL4VLWw7`, part node `393:9507`, read by the kit's prompt hook on 2026-12-15 (all 15 variants "details read"). Facts file: `node_modules/.cache/ds-figma/facts-oivjXlQ6M8atCUHL4VLWw7-393-9507.md`; variant files read: `414-1896`, `402-69`, `393-9502`, `414-1924`. Flattened Figma SVG assets downloaded from the local Figma asset server (`localhost:3845`) as the facts file instructs: `b3aad4f1`, `e5ebc124`, `1ab92d4c`, `cabfdf6e`, `23f74804`, `cb9b5166`, `1eac54b1`, `0965273`, `d5ef2fb9`.
- Target code / token baseline: `src/components/IconButton/*` as it exists today (starter baseline tier `core`), `src/tokens/tokens.css` after `pnpm ds:apply-token-plan docs/plans/tokens.md` (19 semantic color roles, 4 `--gradient-icon-button-*` tokens).

## 2. The part's role and the AI's interpretation

| Item | Confirmed facts and source | AI interpretation | Student confirmation |
|---|---|---|---|
| Role of the part | `IconButton.tsx` renders a real `<button type="button">` with `aria-label`/`title` from `label`; the Figma part is named "Icon button" and contains only an icon, no text layer | Icon-only action button; keep the native `<button>` and the existing public API | Confirmed — Q-02 (restyle the existing part) |
| Clickable area | The Figma root of every in-scope variant is one 40×40 frame (Focus: 44×44) holding the fill circle and the centered icon | The whole 40×40 circle is the hit area; no separate inner target | Confirmed — Q-02 |
| Click / select / open behavior | No navigation or menu in the Figma part; `IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>` | Plain `onClick` and all native button attributes are passed through; the part itself performs no action | Confirmed — existing adopted API, Q-02 |
| Keyboard and focus scope | Figma has one Focus variant per Type at Size L: root 44×44, 2px `#222222` border, white background, fill shrinks to 36×36 (variant files `393:9502`, `414:1924`) | Native button keyboard (Tab, Enter, Space). The ring belongs to this single button, not to a group — each Focus variant carries its own border | Confirmed — Q-06 (keep the 40px box, `outline` 2px `--color-border-strong`, `outline-offset` 2px) |
| Disabled behavior | Figma Disabled variants exist (`393:9503`, `414:1917`, `402:87`) but their visible fill `#F2F2F2` is not declared anywhere in the Figma file | Native `disabled` attribute; the state stays out of scope and keeps today's starter disabled styling, because no token can carry `#F2F2F2` and near colors are forbidden | Confirmed — Q-01 and Q-05 (Size L only, Disabled excluded) |

## 3. Existing part and change scope

- Same-role existing component: `src/components/IconButton/IconButton.tsx`, `IconButton.css`, `IconButton.stories.tsx`, `index.ts`. Public import: `import { IconButton } from "../IconButton"`. Consumers found by searching `src/`: only `src/components/Icon/Icon.stories.tsx` line 5 (a story, not a shipped screen). Catalog entry: `IconButton` (core), props `variant`, `size`, `icon`, `label`, `children`, states hover/active/focus, 5 stories, no Code Connect file.
- Support confirmed from the existing props and stories: `variant` primary｜secondary｜ghost｜danger, `size` sm｜md｜lg, `icon`/`children` as the icon slot, required `label` as the accessible name, and all native button attributes including `disabled` and `onClick`.
- Why the existing source is modified instead of creating a new part: the Figma part's code name is `IconButton` and its role (icon-only button) is identical; the work card forbids copies of an existing same-role part.
- Files to change: `src/components/IconButton/IconButton.css` (Size L shape, Secondary fills, Primary gradient fills, focus ring) and `src/components/IconButton/IconButton.tsx` (default icon SVG when no `icon`/`children` is given). `IconButton.stories.tsx` carries the kit's generator marker, so it is regenerated by the kit and not hand-edited: its `Matrix` story already renders every Variant × Size, and the file records that Figma state variants are CSS pseudo-classes rather than stories. `index.ts` is unchanged.
- Existing consumers affected by the approved change: `Icon.stories.tsx` passes its own `icon`, so only the Size L shape (circle) and the new primary/secondary fills change there; `ghost`, `danger`, `sm` and `md` keep today's styling.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the kit's facts for the part node and for the four variant files list only inner layers and raw vector assets — `Text` (the 40×40 fill layer), `Container`/`Group` (icon vectors), and for Size S `Background` (ellipse), `Chevron left` (frame), `Focus / outer ring`, `Focus / inner ring`. No layer is reported as an instance of another component or component set, so there is no nested kit part to import. The visible glyph resembles the Figma part "Button Icon" (420:8330), but identity is never decided by appearance and the facts report it as a plain vector group — so it is drawn inside this part from the Figma SVG (Q-04), not imported.

## 5. Full list of Figma states and sizes (in scope)

| Figma node ID / combination | Read evidence | Event or persistent state | Applied area | Values/structure differing from base | Icon present | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 393:9506 Default, Size L, Type Secondary (40×40) | Facts file base code plus inline asset `fad4f425` | Rest state | Whole button | Base: root 40×40 `rounded-[20px]` with a hidden `#DDDDDD` fill; inner `Text` layer 40×40 `rounded-[20px]` `#EBEBEB`; icon container 20×20 centered | Yes — profile glyph, stroke `#222222`, stroke-width 1.5 | `variant="secondary" size="lg"` → `.ds-iconbutton--secondary.ds-iconbutton--lg { background: var(--color-icon-button-bg); border-color: transparent }` | Confirmed |
| 393:9504 Hover, Size L, Type Secondary | Variant code plus the same asset `fad4f425` | `:hover` | Fill | Root and inner fill are both `#D3D3D3`; geometry unchanged | Yes — stroke `#222222` | `.ds-iconbutton--secondary.ds-iconbutton--lg:hover:not(:disabled) { background: var(--color-icon-button-bg-hover) }` | Confirmed |
| 393:9505 Pressed, Size L, Type Secondary | Variant code plus asset `1eac54b1` (same geometry) | `:active` | Fill | Root and inner fill are both `#C2C2C2`; geometry unchanged | Yes — stroke `#222222` | `.ds-iconbutton--secondary.ds-iconbutton--lg:active:not(:disabled) { background: var(--color-icon-button-bg-pressed) }` | Confirmed |
| 393:9502 Focus, Size L, Type Secondary (44×44) | Variant file `393-9502.tsx` plus asset `cabfdf6e` | `:focus-visible` | Ring around the button and fill size | Root 44×44, background `#FFFFFF`, 2px solid `#222222` border, `rounded-[100px]`; inner fill 36×36 at 2,2 in `#EBEBEB` | Yes — profile glyph in a 20×20 viewBox, stroke `#222222`, the same absolute radius 8.75 | `.ds-iconbutton--lg:focus-visible { outline: var(--border-width-thick) solid var(--color-border-strong); outline-offset: var(--border-width-thick) }` — the box stays 40×40 per Q-06, so the fill does not shrink to 36 | Confirmed |
| 414:1896 Default, Size L, Type Primary | Variant file `414-1896.tsx` plus asset `b3aad4f1` | Rest state | Fill | Inner `Text` layer 40×40 with `background-image: var(--gradient-icon-button-1)`; hidden root `#DDDDDD` | Yes — profile glyph, stroke `white` | `.ds-iconbutton--primary.ds-iconbutton--lg { background-image: var(--gradient-icon-button-1); color: var(--color-on-primary); border-color: transparent }` | Confirmed |
| 414:1903 Hover, Size L, Type Primary | Facts gradient table (root and `Text` → gradient 2) | `:hover` | Fill | `var(--gradient-icon-button-2)` | Yes — stroke `white` | `.ds-iconbutton--primary.ds-iconbutton--lg:hover:not(:disabled) { background-image: var(--gradient-icon-button-2) }` | Confirmed |
| 414:1910 Pressed, Size L, Type Primary | Facts gradient table plus asset `0965273` | `:active` | Fill | `var(--gradient-icon-button-3)` — a linear `rgb(235,76,96)` layer over the radial brand gradient | Yes — stroke `white` | `.ds-iconbutton--primary.ds-iconbutton--lg:active:not(:disabled) { background-image: var(--gradient-icon-button-3) }` | Confirmed |
| 414:1924 Focus, Size L, Type Primary (44×44) | Variant file `414-1924.tsx` plus asset `d5ef2fb9` | `:focus-visible` | Ring and fill | Root 44×44 white with a 2px `#222222` border; inner fill 36×36 with `var(--gradient-icon-button-4)` | Yes — stroke `white` | The same focus ring rule as 393:9502. The fill keeps `--gradient-icon-button-1`, because gradient 4 is the same brand gradient re-fitted to Figma's 36×36 focus fill and this implementation keeps the 40×40 box (Q-06) | Confirmed |

- Exact scope of the focus ring and its evidence: the ring surrounds this one button only. Each Focus variant is a single 44×44 root carrying its own 2px `#222222` border; there is no shared parent frame around several buttons, so `:focus-visible` on the button itself is correct and no group rule such as `:has(:focus-visible)` is needed.
- States and combinations that genuinely do not exist in Figma: Size L has no Selected, Loading or Visited variant, and Size S exists only with Type Secondary (the part has no S Primary variant).
- Out of scope for this revision (student decision Q-05): `393:9503` and `414:1917` (Disabled, Size L) and all five Size S variants `402:69`, `402:73`, `402:77`, `402:81`, `402:87`. Reason: they need `#F2F2F2` (the S circle fill in Default and Focus, and the Disabled inner fill) and `#000000` (the S focus outer ring), which are not declared anywhere in the Figma file, and a near color must not be substituted.
- Unread, failed or truncated responses: none for the eight in-scope variants. One kit inconsistency was resolved with the original assets: the facts gradient table lists `--gradient-icon-button-1` on the Size S Secondary variants, but the downloaded S assets show solid circles (`#F2F2F2` default, `#EBEBEB` hover at 30×30, `#EBEBEB` pressed at radius 13.3) with no gradient. The gradient belongs to the Size L Primary branch that the merged variant code also contains. Size S is out of scope, so this does not affect the implementation.

## 6. Color, alpha and design-token mapping

| Element / state | Figma source value and alpha | Primitive | Semantic role | Interpreted value in generated CSS | Value and role match | Note |
|---|---|---|---|---|---|---|
| Secondary fill, Default (393:9506) | `#EBEBEB`, alpha 1 | `neutral-02` | `icon-button-bg` | `var(--color-icon-button-bg)` → `#EBEBEB` | Exact | Role approved in `docs/plans/tokens.md` revision 2 |
| Secondary fill, Hover (393:9504) | `#D3D3D3`, alpha 1 | `neutral-04` | `icon-button-bg-hover` | `#D3D3D3` | Exact | Revision 2 role |
| Secondary fill, Pressed (393:9505) | `#C2C2C2`, alpha 1 | `neutral-05` | `icon-button-bg-pressed` | `#C2C2C2` | Exact | Revision 2 role |
| Secondary icon stroke (all four states) | `#222222`, alpha 1 | `shade-02` | `text` | `var(--color-text)` → `#222222` | Exact | Drawn with `stroke="currentColor"`; the variant sets `color` |
| Primary fill, Default (414:1896) | Radial gradient stops `rgba(211,55,83,1)` → `rgba(209,54,96,1)` → `rgba(199,45,101,1)` | none — kit gradient token | layout token | `background-image: var(--gradient-icon-button-1)` | Exact, kit-converted from the design | The gradient value is never written by hand |
| Primary fill, Hover (414:1903) | Radial gradient `rgba(199,45,101,1)` → `rgba(210,55,96,1)` → `rgba(210,55,85,1)` | none | layout token | `var(--gradient-icon-button-2)` | Exact | — |
| Primary fill, Pressed (414:1910) | `linear-gradient(90deg, rgb(235,76,96), rgb(235,76,96))` over the radial gradient | none | layout token | `var(--gradient-icon-button-3)` | Exact | — |
| Primary fill, Focus (414:1924) | Radial gradient fitted to a 36×36 fill | none | layout token | Not applied — `--gradient-icon-button-1` is kept | Deviation, recorded | The box stays 40×40 (Q-06), so gradient 1 is the correctly scaled token; gradient 4 is the same stops re-fitted to 36×36 |
| Primary icon stroke (all four states) | `white` = `#FFFFFF`, alpha 1 | `shade-01` | `on-primary` | `var(--color-on-primary)` → `#FFFFFF` | Exact | `stroke="currentColor"` |
| Focus ring (393:9502, 414:1924) | `#222222`, alpha 1, 2px wide | `shade-02` | `border-strong` | `outline: var(--border-width-thick) solid var(--color-border-strong)` | Exact value, and 2px matches the source | Approved role from revision 1 |
| Focus gap between ring and fill | Root background `#FFFFFF` | `shade-01` | `bg` | Not painted — the 2px `outline-offset` gap stays transparent | Deviation, recorded | Student chose the outline implementation (Q-06); on a white page the result is identical |
| Hidden root fill (Default states) | `#DDDDDD`, alpha 1 | `neutral-03` | `border` | Not implemented | Not needed | The inner fill layer is also 40×40 with the same 20px radius, so the root fill is never visible in any in-scope variant |
| Disabled fill (out of scope) | `#F2F2F2` inner, `#F7F7F7` root | not declared in Figma | none | Starter rule kept: `background: var(--color-surface)` | Out of scope | Q-01 and Q-05; `#F7F7F7` equals `surface`, `#F2F2F2` has no source |

- Component fill separated from the Figma parent background: every value above belongs to the part's own layers. The Figma canvas behind the part is white and is not part of the component; stories render on the Storybook background, and the recorded focus-gap deviation is only visible on a non-white page background.
- Choice between several candidates with the same value: `#222222` matches both `text` (shade-02) and `border-strong` (shade-02). The icon stroke uses `text` because it is foreground content, and the focus ring uses `border-strong` because it is an outline, so each use gets the role that matches its purpose and not merely its value.
- New tokens: the three `icon-button-*` roles were added in color plan revision 2 because the design's Secondary fills have no standard role and component CSS may reference only semantic and layout tokens (guard G1 and the rule stated in the header of `IconButton.css`).
- Token generation path and verification: `pnpm ds:apply-token-plan docs/plans/tokens.md` already regenerated `src/tokens/tokens.css` with 19 semantic color roles. Verification reads the computed style of the rendered button and compares it with the values in this table.

## 7. Source icons and assets

| Asset / Figma node | Source file, vector path or hash | Size, color, stroke, rotation | States where it appears | States where it does not appear | Confirmed |
|---|---|---|---|---|---|
| `fad4f425f3f458e040d1fcfae890a2bae8ae226a.svg` (393:9506, 393:9504) | Inline SVG in the facts file: a group with two paths — circle `M18.25 9.5C18.25 14.3325 …` and person `M16.0375 15.5125C15.05 13.7563 …` — `viewBox="0 0 19 19"` | 19×19 inside a 20×20 container, `stroke-width="1.5"`, `stroke="#222222"`, `fill="none"`, no rotation | Default and Hover, Size L, Type Secondary | Primary variants, which use the white copy | Confirmed |
| `b3aad4f127f146793e184d23d33a3ba699ebc3de.svg` (414:1896 and the other Primary variants) | Downloaded with `curl -s` from `localhost:3845`; identical path data with `stroke="white"` | 19×19, `stroke-width="1.5"`, `stroke="white"`, no rotation | Default, Hover, Pressed and Focus at Size L, Type Primary | Secondary variants | Confirmed |
| `1eac54b1fcd0f1042a208827262617c006ef8158.svg` (393:9505) and `096527314e22c67a6d0f8f70a1eea74cb4686364.svg` (414:1910) | Downloaded; the same two paths, `#222222` for Secondary and `white` for Primary | 19×19, stroke-width 1.5, no rotation | Pressed, Size L | Other states | Confirmed |
| `cabfdf6e3671dd89c02d41f691977f96dc3c08d8.svg` (393:9502) and `d5ef2fb946816ae19257aac0240fd7bcc137a1b7.svg` (414:1924) | Downloaded; the same glyph drawn in a `viewBox="0 0 20 20"` (circle centre 10,10, radius 8.75), which is the same absolute geometry as the 19×19 version shifted by 0.5 | 20×20, stroke-width 1.5, `#222222` or `white`, no rotation | Focus, Size L | Other states | Confirmed |
| Implementation of the glyph | One inline `<svg viewBox="0 0 20 20" width="20" height="20" fill="none">` with both paths copied exactly, `stroke="currentColor"`, `strokeWidth={1.5}`, hidden from assistive technology | Rendered inside `.ds-iconbutton__icon`, which the existing CSS sizes to 20×20 at `lg` | Every in-scope variant whenever the consumer passes no `icon` and no `children` | Whenever `icon` or `children` is given, because the consumer's node wins | Confirmed (Q-04) |

- The icon is monochrome in every in-scope state (one stroke color, no fills), so `currentColor` reproduces the source exactly: `#222222` for Secondary through `color: var(--color-text)` and `white` for Primary through `color: var(--color-on-primary)`. There is no multicolor flattening and no SVG string inside an image source attribute.

## 8. Public API and real behavior

| Prop / event | Evidence | Default and allowed values | Real behavior / result | Keyboard and disabled handling | Student confirmation |
|---|---|---|---|---|---|
| `variant` | Existing starter API; the Figma property `Type` is Primary or Secondary | Default `"primary"`; allowed `primary`, `secondary`, `ghost`, `danger` | Chooses the fill: `primary` the brand gradient set, `secondary` the three `icon-button-*` grays at `lg`; `ghost` and `danger` unchanged | No effect on keyboard handling | Confirmed (Q-02, Q-03) |
| `size` | Existing starter API; the Figma property `Size` is L or S | Default `"md"`; allowed `sm`, `md`, `lg` | `lg` becomes the 40×40 circle with a 20×20 icon box per Figma; `sm` (28px) and `md` (32px) keep today's styling because Size S is out of scope | No effect on keyboard handling | Confirmed (Q-03, Q-05) |
| `icon` | Existing starter API | `ReactNode`, optional | Rendered inside `.ds-iconbutton__icon` | — | Confirmed, unchanged |
| `children` | Existing starter API | `ReactNode`, optional | Used as the icon when `icon` is absent | — | Confirmed, unchanged |
| Default icon fallback | Q-04 and the Figma assets in §7 | none | When neither `icon` nor `children` is given, the component renders the Figma profile glyph itself so the part matches the design out of the box | — | Confirmed (Q-04) |
| `label` | Existing starter API | `string`, required | Becomes `aria-label` and `title`, because the button has no visible text | A screen reader announces the name | Confirmed, unchanged |
| `onClick` and every native button attribute | `IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>` | — | Passed to the real `<button>`; one click calls the handler exactly once | Native `Enter` and `Space` activation; `disabled` blocks clicks natively | Confirmed, unchanged |
| Shape at `lg` | Figma uses a 20px radius on a 40×40 frame | — | `border-radius: var(--radius-full)` for every variant at `lg` | — | Confirmed (Q-07, all `lg` become circular) |

- No prop is added or removed; the change is visual plus the default-icon fallback.

## 9. Q&A and student decisions

| Question ID | Undecided item and evidence | Choices and the effect of each | Student answer | Resolution |
|---|---|---|---|---|
| Q-01 | The Secondary fills `#EBEBEB`, `#D3D3D3` and `#C2C2C2` are declared primitives with no role and component CSS may not use primitives, while `#F2F2F2` is not declared at all | (a) add three extra roles now, (b) add the colors in Figma first, (c) build Type Primary only, (d) instructor | "Add 3 extra roles now" (chosen in chat) — color plan revision 2, approved | Resolved |
| Q-02 | The Figma part has the same name as the starter `IconButton` | (a) restyle the existing part, (b) create a new part | "Restyle the existing IconButton" (chosen in chat) | Resolved |
| Q-03 | Figma has only Type Primary/Secondary and Size L/S, while the starter also has ghost, danger and md | (a) keep them unchanged, (b) remove them, (c) restyle md too | "Keep them unchanged" (chosen in chat) | Resolved |
| Q-04 | The design shows a profile glyph inside the button | (a) keep the `icon` prop and draw the Figma SVG as the default, (b) prop only, (c) draw the Figma icon only | "Prop + Figma SVG as default" (chosen in chat) | Resolved |
| Q-05 | Size S needs `#F2F2F2` and `#000000`, and Disabled needs `#F2F2F2`; none is declared in Figma | (a) build Size L only now, (b) add the two colors in Figma first, (c) instructor | "Build Size L only now" (chosen in chat) — `scope_nodes` lists the eight Size L variants | Resolved |
| Q-06 | Figma's Focus frame is 44×44 with a 2px ring, a 2px white gap and the fill shrunk to 36×36 | (a) keep 40px and draw the outline outside, (b) shrink to 36px on focus, (c) keep 40px and paint the gap with a box-shadow | "Keep 40px, outline outside" (chosen in chat) | Resolved |
| Q-07 | Figma Size L is a full circle while the starter uses 8px corners, and ghost and danger also exist at `lg` | (a) every `lg` button becomes circular, (b) only primary and secondary | "All lg become circular" (chosen in chat) | Resolved |

## 10. Verification plan

| Checked item | Expected result from the source | Check method | Evidence of completion |
|---|---|---|---|
| Base state and canvas background | A 40×40 circle; the Secondary fill computes to `rgb(235, 235, 235)`; the Primary fill is `--gradient-icon-button-1`; the icon box is 20×20 | Real Storybook iframe, computed style, screenshot at source dimensions on the Storybook background | Filled in after the run |
| All in-scope states and sizes | Hover `rgb(211, 211, 211)` and gradient 2; Pressed `rgb(194, 194, 194)` and gradient 3; Focus ring 2px `rgb(34, 34, 34)` with a 2px offset | Playwright real pointer hover and press, then real `Tab` focus after transitions, with computed style comparison | Filled in after the run |
| Icon and its exposure condition | The profile glyph with two paths, stroke-width 1.5, stroke `rgb(34, 34, 34)` for Secondary and `rgb(255, 255, 255)` for Primary; a consumer `icon` replaces it | DOM inspection and screenshot compared with the downloaded source SVG | Filled in after the run |
| Click behavior | One click calls `onClick` exactly once | Storybook `play` with `fn()` and `userEvent.click`, as in the existing `Primary` story | Filled in after the run |
| Disabled, Tab and Focus | `disabled` blocks the click and keeps the starter disabled look; Tab reaches the button once; the ring appears only on keyboard focus | Real keyboard interaction in `play` plus a disabled assertion | Filled in after the run |
| Nested parts identity | No nested kit part is imported, so no child test id is expected inside `ds-iconbutton` | DOM check during `ai:verify` | Filled in after the run |
| Nested part to composite callback | Not applicable, because this part has no confirmed nested part | Not applicable | Not applicable |
| Common rules and existing consumers | `Icon.stories.tsx` still renders; no primitive or literal color in `IconButton.css`; only `ds-iconbutton*` classes in the TSX | `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:check IconButton` | Filled in after the run |

Required commands, run by the AI: `pnpm ai:check IconButton`, `pnpm ai:verify IconButton`, `pnpm typecheck`, `pnpm ds:guard`. Command results and the visual comparison against the Figma source are reported separately, and nothing is reported as passed before it has run. Known limitation to report: `ai:check` compares CSS colors with the kit's last analyzed request (`node_modules/.cache/ds-figma/last.json`), which currently belongs to a different part, so that design-comparison section may be skipped for `IconButton`; the value-by-value comparison in §6 is then done manually against the facts file and the downloaded assets.

## 11. Student review

- Student corrections and decisions on the plan content: Q-01 to Q-07 above, all answered in chat on 2026-12-15; the color roles they depend on are approved in `docs/plans/tokens.md` revision 2.
- Approved revision: recorded when the student chooses "Approve revision 1".
- Conditions remaining before implementation: none — the facts for all eight in-scope variants are read and there is no unanswered question.
