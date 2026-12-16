---
kind: component
component: Login
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=418-3086
facts_complete: true
open_questions: 0
---

# Component implementation plan — Login

## 1. Request and applied rules

- Requested work: implement the Figma node the student linked (`node-id=418-3086`) as one kit part.
- Common rules read: `docs/ai/work-card.md` v1 (§§0–7). Details sources named there (`docs/ai-component-workflow.md` v1.0 §§1–5, `docs/ai-design-system-spec.md` v1.1, `.claude/rules/*`) were **not** preloaded; the work card was the entry point, and only component source plus the token list were read on top of it.
- Spec read: none from `my-docs/specs/` — this is a Figma component request, not a page.
- Figma file / node / read time / cache: file `oivjXlQ6M8atCUHL4VLWw7`, node **418:3086** ("Login"). Read by the prompt hook on 2026-12-16 in this chat; facts come from `node_modules/.cache/ds-figma/facts-oivjXlQ6M8atCUHL4VLWw7-418-3086.md` (cached read, 1 variant, details read, all 8 SVG assets copied inline). `ctx-*.json` and `.ds/*.json` were not read.
- Node kind: **instance** — the pre-analysis states it is not a Component or Component Set, so the kit had no name for it; the student named it (Q-01).
- Code/token baseline: `src/tokens/tokens.css` as generated in the working tree on 2026-12-16 (student palette, Figma source `339cb002a1c38c25`). Component source inspected: `IconButton.tsx`/`IconButton.css`, `Icon.tsx`, `Text.tsx`/`Text.css`, `SearchBar.tsx`/`SearchBar.css`, `src/lib/i18n.tsx`.
- No `pnpm ds:figma` run was needed: the prompt hook did not ask for one, and every color in this node already has candidate semantic tokens in `tokens.css`.

## 2. The part's role and the AI's interpretation

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Node 418:3086, 249×38, transparent root (no fill on the root div in the base code). Contains exactly three areas: a text label at x 0–104, a 16×16 globe glyph at x 128–144, and an 81×38 white pill at x 168–249 (hamburger + avatar with a pink dot). Both gaps measure 24px. | The right-hand cluster of a site header: a "Become a Host" action, a language action, and an account-menu action, laid out in one row. It is a composite, not a single control. | Confirmed in chat (Q-01 name `Login`, Q-02 three separate actions) |
| 누를 수 있는 영역 | Figma shows one base state and defines no action, no link, no target. | Three independent targets: the label, the globe, the pill. Each is its own element; the 24px gaps and the transparent root are not clickable. | Confirmed (Q-02) |
| 클릭/선택/열림 동작 | Nothing in the source: no hover/pressed/open specimen, no menu content, no destination. | Each target is a real `<button type="button">` that only reports its click (`onHostClick`, `onLanguageClick`, `onMenuClick`). Nothing opens or navigates, because Figma defines no action — the same convention the approved `SearchBar` (node 418:8282) uses. | Confirmed (Q-02) |
| 키보드·포커스 범위 | No focus specimen in the source. | Three Tab stops in visual order (label → globe → pill); Enter/Space activate through the native button. Focus keeps the browser's own ring on each button's own box; no `:focus-visible` rule and no shared ring around the group. | Confirmed (Q-04) |
| disabled 동작 | No disabled specimen in the source. | One `disabled?: boolean` forwarded natively to all three buttons: they leave the Tab order and fire no callback. No color change, because Figma defines no disabled look, and no disabled story. | Confirmed (Q-04, work-card §4 native-disabled rule) |

## 3. Existing parts and change scope

- Same-role existing component: none. No `Login` part exists; no other kit part is a header action cluster.
- Nearest precedent (structure only, not the same role): `SearchBar` — a composite from the same Figma file (node 418:8282), base state only, own SVGs drawn from Figma assets, one callback per target, `disabled` forwarded natively with no visual change, typography tokens used directly in its CSS.
- Checked public APIs:
  - `IconButton` (Figma "Icon button", node 393:9507, Size L adopted): props `variant: "primary"|"secondary"|"ghost"|"danger"`, `size: "sm"|"md"|"lg"`, `icon?: ReactNode`, `label: string` (required, becomes aria-label + title), `children?`, native button attrs. CSS: square boxes only — 28×28 (sm), 32×32 (md), 40×40 (lg); icon slot 16×16 (sm/md) or 20×20 (lg); radius `--radius-md` (sm/md) or `--radius-full` (lg); `secondary` = `--color-surface-raised` bg + `--color-border-strong` (#222222) border; `secondary`+`lg` = `--color-icon-button-bg` (#EBEBEB) **bg** + transparent border; `ghost` = transparent bg + `--color-text`; one icon slot per button.
  - `Icon`: `name` is limited to `add | close | search` — it has no globe and no hamburger glyph.
  - `Text`: `variant` `body | body-sm | title`, `tone` `default | secondary`. `body-sm` is 14px at `--font-weight-regular` (400) with `--leading-normal`; the label in this node is 14px at **590**. No existing variant matches.
  - `Link`: not used — Q-02 chose callbacks over an `<a href>`, and the source defines no destination.
- Why a new part: the requested node is a composite of three areas that no single existing part covers.
- Files to change (all new): `src/components/Login/Login.tsx`, `src/components/Login/Login.css`, `src/components/Login/Login.stories.tsx`.
- Shared parts changed: **none**. The student's first answer (Q-09) proposed the kit's `IconButton` for the globe and the pill; the mapping check showed no exact public mapping, and the student then chose (Q-12) to draw both inside `Login` instead, so `src/components/IconButton/*`, `src/components/Text/*`, `src/components/Icon/*` and `src/lib/i18n.tsx` stay untouched.
- Existing consumers affected: none — this plan adds three new files and imports nothing from the kit.

## 4. Nested parts

The facts read for 418:3086 give node ids for the inner elements but **no original component or component-set names** (the pre-analysis lists no variant/instance names, and `ctx-*.json` may not be read). Rows therefore cannot be matched by original name; the student was asked (Q-09) and answered that the globe and the pill come from the kit's `IconButton`. That answer is recorded, and the mapping check below is why the rows stay `ask`.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| `I418:3086;6:802` (pill group: 81×38 white bg `I418:3086;6:747`, hamburger `I418:3086;6:761`, avatar `I418:3086;6:789`) | not named in the facts read (no original component name is available for this instance id) | none named — the source node has no variant matrix | 418:3086 | `none — drawn inside this part from the Figma SVG`: one `<button class="ds-login__menu">` painting the 81×38 white pill with its 1px #EBEBEB border and 29px radius, holding the hamburger (`imgFrame17`) and the 30px avatar (`imgGroup3` disc, `imgGroup5` clip, `imgGroup6` figure) with the badge (`imgEllipse8`) | confirmed |
| `I418:3086;6:807` (globe group: circle `6:803`, ellipse `6:804`, equator `6:806`) | not named in the facts read (no original component name is available for this instance id) | none named | 418:3086 | `none — drawn inside this part from the Figma SVG`: one `<button class="ds-login__language">` holding the 16×16 globe drawn from `imgEllipse11`, `imgEllipse12` and `imgLine8` | confirmed |
| `I418:3086;8:187` (label "Become a Host") | not named in the facts read (no original component name is available for this instance id) | none named | 418:3086 | `none — drawn inside this part`: a `<button class="ds-login__host">` whose `<span class="ds-login__host-label">` is styled with the 14pt Semibold typography tokens, because the kit's `Text` has no 14px/590 variant and changing the shared `Text` part was not requested | confirmed |

- No other kit import is planned (no `Text`, no `Icon`, no `Link`, no `IconButton`). All three rows are `none — drawn inside this part`, so this part imports nothing from the kit and renders no child `data-testid`; only its own root `data-testid="ds-login"` exists.
- Confirmed absence of nested instances and evidence: the student confirmed all three rows in chat (Q-12) after Q-09's `IconButton` proposal was checked against that part's real public API and found to have no exact mapping (square 28/32/40 boxes only; no white-bg + #EBEBEB-border variant; radius 8px/full but not 29px; a single icon slot; no 16px bare-glyph size). Evidence that no kit match may be inferred: the facts read for 418:3086 name no original component for `I418:3086;6:802`, `I418:3086;6:807` or `I418:3086;8:187`.

## 5. Full list of Figma states and sizes

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 418:3086 · Login · 249×38 (base, the only variant) | facts file: "details read"; base code + all 8 assets copied inline | none — static base state | whole part | reference state | hamburger (3 lines), globe (circle+ellipse+equator), avatar (gray disc + white figure), badge dot | `.ds-login` root (`data-testid="ds-login"`), `.ds-login__host`, `.ds-login__language`, `.ds-login__menu` | 확정 |
| hover — not in Figma | no hover specimen exists for 418:3086 (single variant, read) | pointer over any of the three targets | all three buttons | no color/background change (Q-04) | unchanged | no `:hover` rule written | 확정 by Q-04 |
| pressed — not in Figma | no pressed specimen | pointer down | all three buttons | no change (Q-04) | unchanged | no `:active` rule written | 확정 by Q-04 |
| focus-visible — not in Figma | no focus specimen | Tab to each target | each button's own box | browser's own ring; no kit-drawn outline (Q-04) | unchanged | no `:focus-visible` rule written; each `<button>` keeps its own ring scope | 확정 by Q-04 |
| disabled — not in Figma | no disabled specimen | `disabled` prop | all three buttons | no visual change; native `disabled` only (Q-04 + work-card §4) | unchanged | `disabled` forwarded to all three `<button>`s; no disabled story | 확정 by Q-04 |

- Exact scope the focus ring wraps: each button's own border box, drawn by the browser — the label button (its 14px text box, 17px tall), the globe button (16×16; the glyph's 1.5px stroke overhangs 0.75px on all sides, as it does in the source asset), the pill button (81×38, radius 29px). No ring wraps the whole 249×38 group; the source shows no group-level focus.
- States/combinations that genuinely do not exist in Figma: every Size × Variant × State combination other than the single base node. The pre-analysis "Variants in Figma" list is empty and only 418:3086 was read, so nothing is unread or truncated.
- Failed / truncated / missing reads: none for this node. Missing by contract, not by read failure: the original component names of the three inner instances (Q-09).

## 6. Color, alpha and design-token mapping

All values are exact from the facts file; no alpha is used anywhere in this node (every fill/stroke is opaque). Approved by the student in Q-03 ("Use these roles").

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Label text (base) | #222222, alpha 1 / Shade 02 | `--color-shade-02` | `--color-text` | #222222 | value ✓ role ✓ | — |
| Hamburger strokes, globe strokes (base) | #222222, alpha 1 / Shade 02 | `--color-shade-02` | `--color-text` | #222222 | value ✓ role ✓ (icon foreground; the other same-value candidate `--color-border-strong` is a border role and is not used) | — |
| Pill background (base) | #FFFFFF, alpha 1 / Shade 01 | `--color-shade-01` | `--color-surface-raised` | #FFFFFF | value ✓ role ✓ (raised control surface; kit precedent `SearchBar`, `Chip`, `Card`) | — |
| Pill border 1px (base) | #EBEBEB, alpha 1 / Neutral 02 | `--color-neutral-02` | `--color-icon-button-bg` | #EBEBEB | value ✓ role ⚠ the only token with this value; its name says *background* | Approved by the student in Q-03 with the flag shown. The alternative (a new border-role token on Neutral 02 via `docs/plans/tokens.md` + `pnpm ds:apply-token-plan`) was offered and not chosen. |
| Avatar disc (base) | #717171, alpha 1 / Neutral 07 | `--color-neutral-07` | `--color-text-secondary` | #717171 | value ✓ role ⚠ the only token with this value; its name says *text* | Approved in Q-03 with the flag shown. No other token has #717171 (`--color-surface-media` is #B0B0B0 — a different value, so it is not a candidate). |
| Avatar person figure (base) | #FFFFFF, alpha 1 / Shade 01 | `--color-shade-01` | `--color-bg` | #FFFFFF | value ✓ role ⚠ no white-foreground role exists for a neutral surface | Approved in Q-03 with the flag shown. |
| Badge dot (base) | #FF385C, alpha 1 / Primary 02 | `--color-primary-02` | `--color-primary` | #FF385C | value ✓ role ✓ | — |
| Badge ring (1px stroke around the dot) | #FFFFFF, alpha 1 / Shade 01 | `--color-shade-01` | `--color-on-primary` | #FFFFFF | value ✓ role ✓ (white on a primary fill; kit precedent `SearchBar`'s glyph on the primary disc) | — |
| Mask disc in `imgGroup5` | #737373 | — | **not painted** | — | n/a | It is only the clipping mask that shapes the white figure; it never appears as a color, so no token is used for it. |
| Parent canvas behind the part | not recorded in the facts (the root node has no fill) | `--color-shade-01` | `--color-bg` | #FFFFFF | value ✓ role ✓ | Student answered Q-10: render the part on a white header canvas in Storybook. Set on the story/preview wrapper, never in `Login.css`. |

- Component fill vs. Figma parent background: the root of 418:3086 is transparent — only the pill paints white, and the avatar disc, badge and glyphs paint their own colors. The white canvas is the parent's, kept out of the component CSS.
- Basis for choosing among same-value candidates: #222222 → `--color-text` (foreground role, not the border-role twin); #FFFFFF → three different roles by usage (`--color-surface-raised` for the pill's own surface, `--color-on-primary` for white on the primary badge, `--color-bg` for the white figure on a neutral disc), all four #FFFFFF uses resolve to Shade 01 exactly.
- New tokens: none requested. Every value already exists in `tokens.css`; the two ⚠ rows reuse an existing token whose value is exact, approved by the student in Q-03.
- Token generation path / verification: no token regeneration is needed for this plan. Verification reads computed styles from the real iframe and compares them to the values in this table.
- Typography (not a color, recorded here because it is token-bound): label = Figma text style "Body Copy/14pt Semibold" → `--font-type-body-copy-14pt-semibold`, `--text-type-body-copy-14pt-semibold` (14px), `--font-weight-type-body-copy-14pt-semibold` (590), `--tracking-type-body-copy-14pt-semibold` (0px), `line-height: 1` (the style declares lineHeight 100). No typography plan is needed: these tokens already exist and the defaults are untouched.

## 7. Original icons and assets

All eight assets were read from the base variant and are copied inline in the facts file, so no download is needed. Only the base state exists, so "states where it does not appear" is every other state (none exist).

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgFrame17` / `I418:3086;6:761` (hamburger) | facts file inline SVG (asset `e461e6a9…svg`), viewBox `0 0 14 9.5` | 3 lines x 0→14 at y 0.75 / 4.75 / 8.75, stroke-width 1.5, `--color-text`, no rotation. Layout box 14×8 at pill-local (12, 15) → the three line centers land at pill-local y 15 / 19 / 23, so the middle line sits on the pill's 19px center line. | base 418:3086 | no other state exists | 확정 |
| `imgEllipse11` / `I418:3086;6:803` (globe outline) | inline SVG (asset `a3904f2c…svg`), viewBox `0 0 17.5 17.5` | circle r 8, stroke-width 1.5, `--color-text`, no fill, no rotation. In the 16×16 layout box: cx 8, cy 8, r 8 — the stroke overhangs the box by 0.75px on all sides, exactly as the source asset does (17.5 = 16 + 2×0.75). | base | — | 확정 |
| `imgEllipse12` / `I418:3086;6:804` (globe meridian) | inline SVG (asset `8d49ec30…svg`), viewBox `0 0 7.5 17.5` | ellipse rx 3, ry 8, stroke-width 1.5, `--color-text`, no fill, no rotation; centered at (8, 8) in the 16×16 box (layout box 6×16 at left 5, top 0). | base | — | 확정 |
| `imgLine8` / `I418:3086;6:806` (globe equator) | inline SVG (asset `83791420…svg`), viewBox `0 0 16 1.5` | line x 0→16, stroke-width 1.5, `--color-text`, no rotation. The wrapper node is zero-height at `top: 9px` inside the 16×16 group, so the equator is kept at y 9 — 1px below the circle's center, as measured in the source. Not "corrected" to y 8. | base | — | 확정 |
| `imgGroup3` / `I418:3086;6:790` (avatar disc) | inline SVG (asset `5cae5529…svg`), viewBox `0 0 30 30` | circle cx 15, cy 15, r 15, fill `--color-text-secondary` (#717171), no stroke, no rotation; 30×30 at pill-local (44, 4). | base | — | 확정 |
| `imgGroup5` / `I418:3086;6:793` (clip mask) | inline SVG (asset `d652e8e7…svg`), viewBox `0 0 24.375 24.375` | circle r 12.1875 filled #737373 — **used only as a clip/mask, never painted**. Concentric with the avatar disc at avatar-local (15, 15). Implemented as a `clipPath`, not as a colored circle. | base | — | 확정 |
| `imgGroup6` / `I418:3086;6:796` (person figure) | inline SVG (asset `deaef816…svg`), viewBox `0 0 22.5 33.75` | head circle r 6.5625 at avatar-local (15, 13.1225) + body circle r 11.25 at avatar-local (15, 29.0625), both filled `--color-bg` (#FFFFFF), no stroke, no rotation, clipped by the disc above. | base | — | 확정 |
| `imgEllipse8` / `I418:3086;6:792` (badge dot) | inline SVG (asset `b7532e05…svg`), viewBox `0 0 12 12` | circle cx 6, cy 6, r 5.5, fill `--color-primary` (#FF385C), stroke `--color-on-primary` (#FFFFFF) 1px, no rotation; 12×12 at pill-local (64, 0), i.e. its center is (70, 6) and it overlaps the avatar disc's top-right edge. Always drawn (Q-06). | base | — | 확정 |

- No asset is drawn by hand and none is substituted: every path, radius, stroke width and position above is copied from the facts file. No multicolor flattening, no `<img src>` with an SVG string, no `currentColor` (each glyph keeps its own approved semantic color).
- Internal spacing derived from the same measurements: pill = padding-left 12 + hamburger 14 + gap 18 + avatar disc 30 + 7 to the right edge = 81px. The badge overhangs the disc by 2px to the right (its asset reaches pill-local x 76, the disc ends at 74) and stays inside the pill's 81px width.

## 8. Public API and real functionality

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `hostLabel?: string` | Figma 418:3086 text `I418:3086;8:187` = "Become a Host" | default `"Become a Host"`; any string | Renders the label; it is also the button's accessible name (real text, so no aria-label) | native `<button>`: Enter/Space activate; `disabled` removes it from Tab | 확정 (Q-11) |
| `languageLabel: string` (required) | the globe has no visible text; `src/lib/i18n.tsx` has no "language" string, so nothing may be invented | required, non-empty | `aria-label` + `title` on the globe button | native button; `disabled` as above | 확정 (Q-05) |
| `menuLabel: string` (required) | the pill has no visible text; no "menu" string exists in the kit | required, non-empty | `aria-label` + `title` on the pill button | native button; `disabled` as above | 확정 (Q-05) |
| `onHostClick?: () => void` | Q-02 | — | Called when the label button is activated. Nothing else happens — Figma defines no destination. | not called while `disabled` | 확정 (Q-02) |
| `onLanguageClick?: () => void` | Q-02 | — | Called when the globe button is activated. No menu opens. | not called while `disabled` | 확정 (Q-02) |
| `onMenuClick?: () => void` | Q-02 | — | Called when the pill button is activated. No menu opens, because the source defines no menu. | not called while `disabled` | 확정 (Q-02) |
| `disabled?: boolean` | work-card §4 (native disabled required even without a specimen) | default `false` | Forwarded to all three buttons; **no visual change** (Figma defines none) and no disabled story | all three leave the Tab order and fire no callback | 확정 (Q-04) |
| `className?: string` | kit convention (`SearchBar`, `IconButton`) | — | Documented layout class on the `.ds-login` root only | — | 확정 (convention) |

- Root: `data-testid="ds-login"`, classes `ds-login`, elements `ds-login__host`, `ds-login__host-label`, `ds-login__language`, `ds-login__globe`, `ds-login__menu`, `ds-login__burger`, `ds-login__avatar`, `ds-login__badge`.
- Layout: root is a flex row, `align-items: center`, `gap: 24px` (both measured gaps are 24px), height fixed at 38px, width from content (Q-08). The pill is a fixed 81×38 with `border-radius: 29px`.
- No speculative props: no `href`, no `open`, no `avatarSrc`, no `hasNotification`, no `size`/`variant` — none of them has a source (Q-02, Q-06, Q-07).

## 9. Q&A and user decisions

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | The node is an instance, not a Component/Set, so the kit has no part name for it. | `Login` (Figma layer name) / `HeaderActions` / `AccountMenu` | Q: What should this part be called? → A: Login (chosen in chat) | resolved |
| Q-02 | The source defines no action for any of the three areas. | three callbacks / link + two callbacks / only the pill clickable | Q: What should the three areas do? → A: Three callbacks — `onHostClick`, `onLanguageClick`, `onMenuClick`, each a real button, nothing opens (chosen in chat) | resolved |
| Q-03 | Three of the eight colors have no semantic token whose role name matches (border #EBEBEB, avatar #717171, white figure). | use the proposed roles / add a new border token first / change some roles | Q: Do you accept the color role table? → A: Use these roles (AI proposal, chosen in chat) | resolved |
| Q-04 | No hover, pressed, focus or disabled specimen exists in Figma. | browser ring only / reuse IconButton Size L visuals / no states | Q: What should the interaction visuals be? → A: Browser focus ring only — no `:hover`/`:active` colors, no custom `:focus-visible` (chosen in chat) | resolved |
| Q-05 | The globe and the pill have no visible text and the kit has no matching string. | required props / add two strings to `src/lib/i18n.tsx` / reuse `t.more` | Q: Where should the accessible names come from? → A: Required props `languageLabel`, `menuLabel` (chosen in chat) | resolved |
| Q-06 | The pink dot appears in the base state; the source shows no state without it. | always drawn / `hasNotification` prop / leave it out | Q: Should the badge dot always be there? → A: Always drawn (chosen in chat) | resolved |
| Q-07 | The avatar is a gray disc with a white figure; the source shows no photo state. | exact Figma drawing / optional `avatarSrc`+`avatarAlt` | Q: Keep the drawing or allow a photo? → A: Exact Figma drawing, no photo prop (chosen in chat) | resolved |
| Q-08 | The node measures 249×38, which is a consequence of the label's text width. | 38px tall + content width / exactly 249×38 | Q: How should the part be sized? → A: 38px tall, width from content, measured 24px gaps kept (chosen in chat) | resolved |
| Q-09 | The facts read name no original Figma component for `I418:3086;6:802`, `I418:3086;6:807`, `I418:3086;8:187`, so no kit match may be inferred. | draw all three inside this part / the globe+pill are the kit's `IconButton` / the label uses the kit's `Text` | Q: Confirm the Nested parts rows → A: "Globe + pill are the kit's IconButton" (chosen in chat). Mapping check: `IconButton`'s public props cannot express either area (square 28/32/40 boxes only; no white+#EBEBEB-border variant; one icon slot; no 16px bare-glyph size), so both rows stay `ask` and Q-12 was opened. | resolved (answered; its unimplementable part was carried to Q-12) |
| Q-10 | The facts do not record the parent canvas color behind the transparent root. | white header canvas / default Storybook preview / student checks Figma | Q: What is behind this part? → A: White header — render on a `--color-bg` canvas in Storybook, never in `Login.css` (chosen in chat) | resolved |
| Q-11 | Whether the measured wording is fixed or data. | prop with the Figma default / fixed wording | Q: Should "Become a Host" be a prop? → A: `hostLabel?: string` defaulting to "Become a Host" (chosen in chat) | resolved |
| Q-12 | Q-09's answer could not be implemented as chosen: `IconButton` (Figma "Icon button" 393:9507, Size L adopted) has no exact public prop/value mapping for a bare 16×16 globe or an 81×38 white pill with a #EBEBEB border, 29px radius and two children. Per the plan rules both rows stayed `ask` and no substitute part was suggested. A parallel question covered the label row, which the kit's `Text` cannot render at 14px/590. | (a) First update the shared `IconButton` from its own Figma component to implement these variants, then re-plan this composite — needs that Figma link, its own plan, the student's `pnpm ds:review IconButton` scope, and affects every `IconButton` consumer; (b) the student gives the exact existing prop/value mapping for each area; (c) all three rows become `none — drawn inside this part from the Figma SVG`, which needs no shared-part change. For the label: draw it inside `Login` with the 14pt Semibold typography tokens, or change the shared `Text` part first. | Q: How should the globe and the pill be resolved? → A: Draw both inside Login (chosen in chat). Q: And the label row? → A: Draw the label inside Login (chosen in chat). All three §4 rows are now `confirmed`, and no shared kit part changes. | resolved |

`open_questions: 0`. Every question in this plan was answered by the student in chat; no fact or answer was invented, and Q-09's unimplementable proposal was resolved through Q-12 rather than by silently choosing a part.

## 10. Verification plan

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 249×38 cluster on a white canvas: label at x 0–104 / y 11–28, globe at 128–144, pill at 168–249; root itself transparent | real Storybook iframe, computed styles, screenshot vs. the facts' measurements | pending |
| 모든 상태·크기 | base only; hover/pressed add nothing; focus shows the browser's ring on the focused button's own box; disabled changes no color | real pointer hover/down (Playwright) + Tab, then computed-style comparison against §5 | pending |
| 아이콘과 노출 조건 | hamburger 3×1.5 lines at pill-local y 15/19/23; globe circle r 8 + ellipse rx 3 ry 8 + equator at y 9, all stroke 1.5; avatar disc r 15 #717171 with the white figure clipped to r 12.1875; badge 12px #FF385C with a 1px white ring at pill-local (64, 0) — all present in the base state, none conditional | DOM/SVG attribute comparison against §7 + screenshot | pending |
| 클릭·입력·선택 등 기능 | `onHostClick`, `onLanguageClick`, `onMenuClick` each fire exactly once for their own button and never for another area; nothing navigates or opens | Storybook `play` with `fn()` + `userEvent.click` and call assertions | pending |
| disabled / Tab / Focus | three Tab stops in visual order; with `disabled`, zero Tab stops and zero callbacks | `play` with real `userEvent.tab()` and click assertions on the disabled story | pending |
| Nested parts identity | All three §4 rows are `none — drawn inside this part from the Figma SVG`, so no kit child is rendered and no child `data-testid` may appear inside the root | `ai:verify` DOM check: the root carries `data-testid="ds-login"`, and no `ds-iconbutton` / `ds-icon` / `ds-text` testid or copied kit markup is present | pending |
| Nested part → composite callback | Not applicable — there is no kit child. Instead each of the three buttons inside the root reports through its own planned callback and never through another area's | Storybook `play` with `fn()`, `userEvent.click` and per-callback call assertions | pending |
| 공통 규칙 및 기존 사용처 | semantic/layout tokens only (no primitive, no literal color/spacing/radius/font), no change to any existing part or consumer, types clean | `pnpm ai:check Login`, `pnpm ai:verify Login`, `pnpm typecheck`, `pnpm ds:guard` (G1–G16) | pending |

Required commands: `pnpm ai:check Login`, `pnpm ai:verify Login`, `pnpm typecheck`, `pnpm ds:guard`. None has been run yet — no check is recorded as passed. Command results and the visual source comparison are reported separately.

## 11. User review

- User corrections/decisions on the plan content: Q-01 … Q-12 answered in chat (see §9). The student's Q-09 proposal (use the kit's `IconButton` for the globe and the pill) was checked against that part's real public API, found to have no exact mapping, and superseded by the student's Q-12 answer: all three inner areas are drawn inside `Login` from the Figma SVG geometry, and no shared kit part changes.
- Approved revision: none yet — `status: review-required`, revision 1.
- Conditions remaining before implementation: none. `facts_complete: true`, `open_questions: 0`, all three Nested parts rows `confirmed`, no `ask`/`open`/미확정 cell left. Waiting only on the student's "Approve revision 1" choice, after which the sole edit is that plan's `status:` line.
