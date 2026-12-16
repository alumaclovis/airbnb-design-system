---
kind: component
component: ServiceIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=418-3128&m=dev
facts_complete: true
open_questions: 0
---

# ServiceIcon plan (Figma "Service Icon", node 418:3128) — CLOSED: no component is built

> Outcome of Q-01: node `418:3128` is **five bitmap pictures**, not an icon part. No component file was created
> and none will be. The pictures live in `my-assets/images/` and are used only through a future **page** plan's
> `{id, image, alt}` items. This plan is the evidence record for that decision. It is not approved and approval
> is not requested, because there is no implementation scope to authorise.

## 1. Request and rules applied

- Requested work: "Implement this design from Figma" with the part link for node `418:3128` (Figma name `Service Icon`), following the earlier request "Use my-assets/icons/1.svg for the service button".
- Common rules read: `docs/ai/work-card.md` v1 — §0 student folders, §1 evidence, §2 plan→approval→implement, §3 tokens, §4 components, §6 verify/report. The detail documents (`docs/ai-component-workflow.md`, `docs/ai-design-system-spec.md`, `.claude/rules/*`) were not preloaded, as `QWEN.md` requires; no unresolved question needed them.
- Template read: `docs/templates/component-plan.md` (this structure).
- Figma file / node / read time / cache: file `oivjXlQ6M8atCUHL4VLWw7`, part node `418:3128`, base size 48×48, read by the kit's prompt hook at **2026-12-15 10:31**; the hook reports all five variants as "details read". Facts file: `node_modules/.cache/ds-figma/facts-oivjXlQ6M8atCUHL4VLWw7-418-3128.md`. Named variant files read: `…-418-3125.tsx` (All), `…-418-3123.tsx` (Homes), `…-418-3124.tsx` (Hotels), `…-418-3126.tsx` (Experiences). `418:3127` (Services) is the base code inside the facts file itself. No `ctx-*.json`, no `.ds/*.json` and no other part's plan was read.
- `pnpm ds:figma` was **not** run: the hook did not report missing or changed cached Figma variables for this link, and this part declares no color at all (§6), so there was nothing to import.
- Kit command run by the AI: `pnpm assets` (exit code 0) — see §7.
- Target code / token baseline: `src/tokens/tokens.css` as it exists now (19 semantic color roles; layout tokens include `--spacing: 4px`). Existing part inspected for the hook's name check: `src/components/Icon/Icon.tsx` (approved `starter-spec` revision 2, closed registry `IconName = "add" | "close" | "search"`, monochrome 16×16 vector glyphs, `currentColor`).
- No file under `src/`, no story, no token, no setting and no package was created or changed by this plan.

## 2. The part's role and the AI's interpretation

| Item | Confirmed facts and source | AI interpretation | Student confirmation |
|---|---|---|---|
| Role of the part | Facts file: a 48×48 frame whose only child is one `<img>`; the five variants differ only by `Type` (All, Homes, Hotels, Experiences, Services). No text layer, no fill, no stroke, no state variants | Five cropped **pictures** (category illustrations), not glyphs, and not a component | **Confirmed — Q-01 "Five page pictures, no component" (chosen in chat)** |
| Clickable area | No `onClick`, no link, no button semantics in the base or variant code; the inner wrapper is `pointer-events-none` | The source is not clickable. Any click target belongs to a parent part or a page container and may not be invented here | Not applicable — no component is built (Q-01) |
| Click / select / open behavior | Absent from the source; `Type` is a Figma variant property, not a runtime state | No behavior exists to implement. If these are category tabs on a screen, that behavior belongs to the page plan or to a separate approved part | Not applicable — no component is built (Q-01) |
| Keyboard and focus scope | No Focus variant in the set; no focusable element in the code | No focus ring belongs to this source. A page picture must not become a Tab stop | Confirmed by absence (all five variants read; none is a focus state) |
| Disabled behavior | No Disabled variant in the set | Out of scope; may not be invented | Confirmed by absence |
| Accessibility | The Figma-generated code uses `<img alt="">` | `alt=""` is Figma's default, not a student decision. `alt` is required for every page image item; `""` is allowed only for a picture the student confirms as decorative | Deferred to the page plan (§11) — not decided here and not invented |

## 3. Existing part and change scope

- Same-role existing component: `src/components/Icon` (`Icon.tsx`, `Icon.css`, `Icon.stories.tsx`, `index.ts`), public import `import { Icon } from "../Icon"`. Its approved spec (`docs/plans/components/Icon.md`, `starter-spec`, revision 2) allows only **monochrome vector** assets; asset policy 6 states that a student original which is multicolor / gradient / **image** / mask and cannot be preserved with `currentColor` is `BLOCKED_INPUT` / `BLOCKED_POLICY` for a human decision, never an arbitrary conversion.
- Consumers of `Icon` found by searching `src/`: none outside its own story file. `Icon` is **unchanged** by this plan.
- The hook's name check ("does `Service Icon` mean a `service` kind of the existing `Icon`, or a new part?") is answered by Q-01: **neither**. Both routes needed the same missing input — a vector asset — and the source has none, so the artwork is handled as page pictures instead.
- Files that change: **none**. `src/components/ServiceIcon/` does not exist and was not created.
- Existing consumers affected: none.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the facts file and all four variant files list exactly one child layer per variant — a picture layer named `imgTypeAll` / `imgTypeHomes` / `imgTypeHotels` / `imgTypeExperiences` / `imgTypeServices`, rendered as `<img>`. No layer is reported as an instance of another component or component set, so there is no nested kit part to import. The usual wording `none — drawn inside this part from the Figma SVG` cannot be used, because there is **no Figma SVG**: every source asset is a PNG. With Q-01 answered, no row is needed and no kit part is imported.

## 5. Full list of Figma states and sizes (in scope)

All five variants were read; none is unread, failed or truncated.

| Figma node ID / combination | Read evidence | Event or persistent state | Applied area | Values/structure differing from base | Icon present | Code API/CSS connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 418:3127 Type=Services · 48×48 | Facts file base code | Rest state only | Whole 48×48 frame | `<img>` = `8add91f8eb8ade3d7cf7991ab2c17d7b86dfe2ee.png`, `w-166.67% h-150%`, `left -33.33%`, `top -25%`, inside an `overflow-hidden` inset-0 wrapper | Picture, not a vector icon | None — no component is built (Q-01); becomes a page image item | Facts read; outcome confirmed |
| 418:3126 Type=Experiences · 48×48 | Variant file `…-418-3126.tsx` | Rest state only | Whole frame | `<img>` = `d56c9b11dab980d0c242ad99b484fe99b4b1afbb.png`, `left -33.33%`, `top -25%` | Picture | None — page image item (Q-01) | Facts read; outcome confirmed |
| 418:3124 Type=Hotels · 48×48 | Variant file `…-418-3124.tsx` | Rest state only | Whole frame | `<img>` = `0da55eb851659c827a1f62f42c599f8ca0fef9d5.png`, `left -33.33%`, `top -25%` | Picture | None — page image item (Q-01) | Facts read; outcome confirmed |
| 418:3123 Type=Homes · 48×48 | Variant file `…-418-3123.tsx` | Rest state only | Whole frame | `<img>` = `336951fbef7d550969fdc6d91c99b5a8776420dd.png`, `left -38.88%`, `top -21.67%` (the only variant with its own crop) | Picture | None — page image item (Q-01) | Facts read; outcome confirmed |
| 418:3125 Type=All · 48×48 | Variant file `…-418-3125.tsx` | Rest state only | Whole frame | `<img>` = `f0fb639d82ceba20ce7d44a2a66b17f65f1c347e.png`, `left -31.3%`, `top -23.85%` | Picture | None — page image item (Q-01) | Facts read; outcome confirmed |

- Focus ring scope and evidence: **none**. The set contains no Focus variant and no focusable element; the hook confirms all five variants were read, so this is a confirmed absence, not an unread gap.
- States and combinations that genuinely do not exist in Figma: no Hover, Pressed, Focus, Disabled, Selected or Loading variant; no `Size` property (48×48 only); no text layer; no color property. The single variant property is `Type` with the five values above.
- Background transparency and parent canvas: no variant paints a background — the facts file's "Colors by state" table is empty and neither the base nor any variant code carries a background/border/text class. The frame is transparent, the inner wrapper crops the picture with `overflow-hidden`, and any transparent pixel in the PNG shows whatever is behind it. The Figma canvas behind the part is not part of the artwork and was not recorded as a fill. Because the student exported the **48×48 frame** (§7), the crop is baked into each PNG and no separate background question arises on the page.
- Unread, failed or truncated responses: none. No asset was downloaded from `http://localhost:3845/...`: the facts file's `curl` instruction applies to **SVG** assets whose paths must be copied, these are PNGs with no paths to copy, and downloading or re-hosting pictures is forbidden ("never invent, download or placeholder images"). The student supplied the pictures instead (Q-02).

## 6. Color, alpha and design-token mapping

| Element / state | Figma source value and alpha / variable ID | Primitive | Semantic role | Interpreted value in generated CSS | Value and role match | Note |
|---|---|---|---|---|---|---|
| Frame fill, all five variants | none — the facts file's "Colors by state" table is empty and no variant code sets a background | none | none | no `background` declaration | Exact (nothing to paint) | Confirmed absence, not undecided |
| Border / stroke / shadow | none in any variant | none | none | none | Exact | Confirmed absence |
| Text color | no text layer exists | none | none | none | Exact | Confirmed absence |
| Picture colors | inside the five PNG bitmaps; not declared as Figma variables and not readable as RGB/alpha values | none | none | cannot be expressed as a token | **Not mappable** | A bitmap's pixels are not design tokens. No token was created from them and no near color was substituted |
| Frame size 48×48 | `size-[48px]` in every variant | none | layout | not generated — no component CSS exists | Not applicable | Q-01: no component. A page plan sizes the picture with its own layout tokens |
| Picture crop 166.67% × 150% and the negative offsets | `w-[166.67%] h-[150%]`, `left/top` per variant | none | layout | not generated — baked into the exported 48×48 PNGs | Exact, preserved by the export | Nothing to tokenise; the crop is now part of each picture file |

- Component fill separated from the Figma parent background: the part has **no** fill of its own, so nothing needed separating. The white Figma canvas behind it is not part of the artwork and was not recorded as `bg`/`surface`.
- Choice between candidates with the same value: not applicable — no color value exists in this part.
- New tokens: none proposed, none created, and none may be derived from bitmap pixels.
- Token generation path / verification: not applicable — no component and no CSS. A page picture needs no color token.
- Cross-check against `docs/plans/tokens.md` (approved, revision 2): that plan records `#FCEDED`, `#C72D65` and `#F1A4A433` as colors used by a **"Service tab"** part and not declared anywhere in the Figma file. None of those values appears in node `418:3128`'s facts, so this part is **not** the color plan's "Service tab" and inherits none of its unresolved colors. Whether a separate "Service tab" part exists is outside this plan's scope and was not assumed.

## 7. Source icons and assets

| Asset / Figma node | Source file, vector path or hash | Size, color, stroke, rotation | States where it appears | States where it does not appear | Confirmed |
|---|---|---|---|---|---|
| `imgTypeAll` (418:3125) | PNG on Figma's transient asset server, `…/f0fb639d82ceba20ce7d44a2a66b17f65f1c347e.png` (not downloaded) | Shown at 166.67% × 150% of a 48×48 frame, offset `-31.3% / -23.85%`, cropped; no rotation; colors live in the bitmap | Type=All | The other four Types | Facts read; picture, not a component icon |
| `imgTypeHomes` (418:3123) | PNG `…/336951fbef7d550969fdc6d91c99b5a8776420dd.png` | 166.67% × 150%, offset `-38.88% / -21.67%` | Type=Homes | Other Types | Facts read |
| `imgTypeHotels` (418:3124) | PNG `…/0da55eb851659c827a1f62f42c599f8ca0fef9d5.png` | 166.67% × 150%, offset `-33.33% / -25%` | Type=Hotels | Other Types | Facts read |
| `imgTypeExperiences` (418:3126) | PNG `…/d56c9b11dab980d0c242ad99b484fe99b4b1afbb.png` | 166.67% × 150%, offset `-33.33% / -25%` | Type=Experiences | Other Types | Facts read |
| `imgTypeServices` (418:3127) | PNG `…/8add91f8eb8ade3d7cf7991ab2c17d7b86dfe2ee.png` | 166.67% × 150%, offset `-33.33% / -25%` | Type=Services | Other Types | Facts read |
| `my-assets/icons/1.svg` (**deleted by the student**) | SVG wrapper with **no vector content**: one `<rect fill="url(#pattern0_418_3125)">` whose pattern held a base64 PNG, `<image width="240" height="216">`, `transform="translate(-0.313027 -0.238458) scale(0.00694444)"` | `scale(0.00694444)` = 1/144, so 240/144 = **166.67%** and 216/144 = **150%**; the translate is **-31.3% / -23.85%** — the exact crop of node 418:3125 | Type=All | The other four Types | **Identity was proven** by the crop arithmetic and by the pattern id `pattern0_418_3125` = node 418:3125. Recorded as evidence; the file no longer exists |

Student-supplied assets now in the project (Q-02 "Export all five as PNG into my-assets/", chosen in chat):

| File (after `pnpm assets`) | Measured facts | Figma Type | Confirmed |
|---|---|---|---|
| `my-assets/images/1.png` | 48 × 48 px, 5 KB (IHDR read before sorting: 48×48, 4.6 KB) | **Not confirmed** | Unconfirmed — see below |
| `my-assets/images/2.png` | 48 × 48 px, 4 KB (4.0 KB) | **Not confirmed** | Unconfirmed |
| `my-assets/images/3.png` | 48 × 48 px, 4 KB (4.5 KB) | **Not confirmed** | Unconfirmed |
| `my-assets/images/4.png` | 48 × 48 px, 3 KB (3.2 KB) | **Not confirmed** | Unconfirmed |
| `my-assets/images/5.png` | 48 × 48 px, 3 KB (2.9 KB) | **Not confirmed** | Unconfirmed |

- All five are 48×48, i.e. the student exported the **variant frames**, so each PNG shows exactly what its Figma frame shows, with the 166.67% × 150% crop already applied. This is the correct source for a page picture.
- **Which file is which `Type` is deliberately not recorded.** The only prior evidence was that the deleted `1.svg` carried node `418:3125` (Type=All), but those SVGs are gone and the PNG numbering cannot be assumed to follow the same order — Figma's variant list order is Services, Experiences, Hotels, Homes, All, which is not `1…5` = All…Services either. Guessing from the picture's appearance is forbidden (identity is never decided by appearance), so the student confirms the mapping in the page plan.
- `pnpm assets` output (run by the AI, exit code 0): moved `icons/1.png … icons/5.png` → `images/1.png … images/5.png`; then `Icons (my-assets/icons): (none yet)`, `Images: ✓ 1.png (5 KB) … ✓ 5.png (3 KB)`, summary `All good. Icons: 0 · Images: 5 · Fonts: 0 file(s)`. Names were already kebab-valid, so none was renamed.
- Names `1…5` are valid for a page plan (`scripts/lib/page-plan.mjs:9` accepts `^[a-z0-9]+(-[a-z0-9]+)*$`) but not descriptive. Renaming is the student's action — `my-assets/` is read-only for the AI — after which the AI re-runs `pnpm assets`. Suggested names: `service-all.png`, `service-homes.png`, `service-hotels.png`, `service-experiences.png`, `service-services.png`.
- There is **no vector icon** anywhere in this part, so the rule "copy the named file's exact geometry; never draw one" had nothing to copy: the five former SVGs contained zero `<path>` elements (`findstr /m /c:"<image"` matched all five). Tracing, redrawing, vectorising or monochrome-flattening these pictures is forbidden and was not done. `my-assets/icons/` is now empty.
- Kit observation worth reporting: `pnpm assets` sorts "small, square SVGs" into `my-assets/icons/`, so a bitmap wrapped in a 48×48 SVG was filed as an icon even though it had no vector geometry. `scripts/assets.mjs` does detect this after the fact (`classifySvg` → `! <name> looks like a picture …`), and a PNG export is filed correctly, which is what happened here.
- Unrelated notice from the same run, recorded only so it is not lost: `! SF Pro — no font file yet`, so the two `--font-type-*` text styles fall back to another font. Typography defaults stay unchanged and no typography plan was started (§3 of the work card).

## 8. Public API and real behavior

| Prop / event | Evidence | Default and allowed values | Real behavior / result | Keyboard and disabled handling | Student confirmation |
|---|---|---|---|---|---|
| `type` | The only variant property in the source: `Type` = All, Homes, Hotels, Experiences, Services; Figma's generated code defaults to `"All"` | Not created | No component exists, so no prop exists. On a page, the five pictures are five separate `{id, image, alt}` items, not one prop | none | **Q-01: no component (chosen in chat)** |
| Accessible name | Figma's generated code uses `alt=""` | Not created | `alt` is required for every page image item and is written by the student; `""` only if the student confirms the picture is decorative | A page picture is not a Tab stop | Deferred to the page plan — not invented here |
| `onClick` / selection / navigation | **Absent from the source** | Not created | Nothing was implemented. If these five pictures are category tabs on a screen, the click target, the selected state and the navigation belong to the page plan or to a separate approved part | none | Not applicable — no component (Q-01) |

- No prop was added anywhere and no speculative API was written: §4 of the work card forbids speculative props and actions, and the source defines no behavior.

## 9. Q&A and student decisions

| Question ID | Undecided item and evidence | Choices and the effect of each | Student answer | Resolution |
|---|---|---|---|---|
| Q-01 | The hook's name check plus the asset conflict: all five variants are bitmaps, `Icon`'s approved spec allows only monochrome vectors, and `my-assets/images/` pictures may be used **only by a page** through an approved `{id, image, alt}` item validated by `pnpm ds:page` (`scripts/lib/page-plan.mjs:9,91-92`). No kit mechanism puts a picture inside a component | (a) record this as five page pictures and build no component; (b) build a new `ServiceIcon` component with the bitmaps inside — needs an exception to the component-asset rule; (c) add the five as names in the existing `Icon` — needs the same exception plus an `Icon` revision | "Five page pictures, no component" (chosen in chat) | Resolved |
| Q-02 | Only the Type=All picture existed in the project at the time (`my-assets/icons/1.svg`, an SVG-wrapped bitmap in the wrong folder); `my-assets/images/` held only its `README.md`. The other four pictures existed solely on Figma's local asset server, which is not a committable source | (a) export all five as PNG into `my-assets/` and let the AI run `pnpm assets`; (b) keep only the "All" one already exported; (c) leave the pictures out for now | "Export all five as PNG into my-assets/" (chosen in chat) — the student then replaced `icons/1.svg…5.svg` with `1.png…5.png` (48×48 each) and the AI ran `pnpm assets` | Resolved |

Earlier decisions in this chat that led here:
- `Q: Which part is "the service button"? → A: The Figma "Service tab" part (chosen in chat)`. The link the student then sent is node `418:3128` `Service Icon`; §6 records that this node is not the color plan's "Service tab".
- `Q: 1.svg has no vector geometry — how should I get the icon? → A: Re-export it from Figma as a vector SVG (chosen in chat)`, superseded by `Q: it is a bitmap in Figma → A: Keep the PNG for a website page (chosen in chat)`, which Q-01 and Q-02 then made concrete.

No answer was invented, and no AI interpretation was marked as confirmed by the AI.

## 10. Verification plan

No component check applies, because no component was built. Nothing below was run, and nothing is reported as passed.

| Checked item | Expected result from the source | Check method | Evidence of completion |
|---|---|---|---|
| Base state and canvas background | Not applicable — no component, no CSS, no Storybook story exists for this part | Not applicable | Not applicable (Q-01) |
| All states and sizes | Not applicable — the source has one rest state per Type and no size property | Not applicable | Not applicable (Q-01) |
| Icon and its exposure condition | No vector icon exists in the source; each variant is one PNG | Not applicable | Not applicable (Q-01) |
| Click behavior | None in the source; nothing was implemented | Not applicable | Not applicable (Q-01) |
| Disabled / Tab / Focus | No focus variant and no focusable element; nothing was implemented | Not applicable | Not applicable (Q-01) |
| Nested parts identity | No nested kit part exists and none was imported | Confirmed by §4 evidence | Done — no import, no markup written |
| Nested part → composite callback | Not applicable — no confirmed nested part and no composite | Not applicable | Not applicable |
| Assets actually sorted and present | The five PNGs exist in `my-assets/images/`, are 48×48, and the icons folder is empty | `pnpm assets` (run by the AI) | **Done — exit code 0, `All good. Icons: 0 · Images: 5 · Fonts: 0 file(s)`** |
| Common rules and existing consumers | No file under `src/` changed; `Icon` and its stories untouched; no token created; no picture downloaded, invented or flattened | Working-tree inspection; `pnpm typecheck` and `pnpm ds:guard` are not applicable to a plan-only change but were not run | Not run — no code change to verify |

Commands that would be required if a component ever follows from a later revision: `pnpm ai:check <Name>`, `pnpm ai:verify <Name>`, `pnpm typecheck`, `pnpm ds:guard`. The applicable gate for the chosen outcome is the **page** flow: an approved page plan, then `pnpm ds:page <plan>` and `pnpm ai:check-page <Name>`, with each image name validated against `my-assets/images`.

## 11. Student review

- Outcome: **CLOSED — no component**. Revision 1, `status: review-required`, `facts_complete: true`, `open_questions: 0`. The kit reports this plan ready, so the student is asked to approve revision 1. **What approval means here:** it confirms the decision that node `418:3128` is five page pictures and that no component is built. It authorises no code — there is none to write — and it is not permission to create `src/components/ServiceIcon/`.
- Blocking cause that led to the decision, in one line: the source artwork of all five variants is a bitmap; the kit allows bitmaps only as page pictures (`{id, image, alt}`), and component icons must be vector SVG copied from `my-assets/icons/`, which held five bitmaps and no vectors.
- Established and needing no further work: all five variants read; per-variant asset hash and exact crop recorded; the deleted `my-assets/icons/1.svg` proven to be node 418:3125 (Type=All); the part confirmed to have no color, no text, no states, no nested instances and no behavior; five 48×48 PNGs now correctly filed in `my-assets/images/`.
- Carried to the future page plan (deliberately not decided here, and not to be invented): which of `1.png…5.png` is which `Type`; the `alt` text for each picture, or the student's confirmation that one is decorative; which page and section shows them; their layout and size tokens; and whether anything clickable sits behind them.
- Optional student action: rename `1.png…5.png` to descriptive kebab-case names (§7), then ask the AI to re-run `pnpm assets`.
- Approval record: none yet. No `status: approved` line has been written; it will be written only after the student chooses "Approve revision 1" (or types it) for this plan as it stands now.
