---
kind: component
component: ListingCard
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=421-8479
facts_complete: true
open_questions: 0
---

# ListingCard implementation plan

> Facts, AI interpretations and the student's decisions are kept apart. No implementation file is touched before the student approves a revision.

## 1. 요청과 적용 규칙

- 요청한 작업: build the Figma frame "Card" (node `421:8479`, 303.5×387) as a **new** kit part named `ListingCard`. The node is a plain frame, not a Figma Component or Component Set, so the kit could not derive a part name; the student chose `ListingCard` in chat. The existing starter `Card` (a children-only surface box) is not touched.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` version 1.0, R01–R09. Applied here: R01 (every color checked by value **and** role, no near color), R02 (states described by difference and event, not by name), R03 (icons only from the read assets), R04 (the part really performs its role — here: display), R05 (existing parts inspected first, nested instances matched only by original name), R06 (real Storybook render and real iframe background), R07 (this plan records which decisions are common rules and which are this part's facts), R08 (no single-use or duplicate tokens), R09 (reads reused, no speculative drafts).
- 읽은 스펙: `docs/ai-design-system-spec.md` version 1.1 — G01–G07, C01–C12, V01–V05.
- Figma 파일·노드·조회 시점·캐시 여부: file `oivjXlQ6M8atCUHL4VLWw7`, node `421:8479`, read by the kit's prompt hook for the student message of 2026-12-16 (cached, no extra Figma call). Facts file: `node_modules/.cache/ds-figma/facts-oivjXlQ6M8atCUHL4VLWw7-421-8479.md`. Exactly one variant (`421:8479` "Card", base) and its details were read; no other state or size exists in the read.
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` as generated now (Figma source `b8898e035b1e986a`). Parts read for reuse and house style: `Card` (starter container), `Text`, `Icon`, `ButtonIcon` (SVG + `currentColor` + story/play pattern), `IconButton` (spacing and radius token pattern).

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma `421:8479`: a picture block, a heart picture, three text lines (location / park / dates), a price, a star + score, five dots. One variant only; no hover, focus, pressed or disabled specimen in the read. | A display-only summary card for one listing: it shows data and does nothing. | Confirmed in chat 2026-12-16: "Display only" (chosen in chat). |
| 누를 수 있는 영역 | No interaction state exists in the source; heart and dots are vector assets, not instances. | Nothing is clickable. The root is a plain `<div>` with no `tabIndex`, no `href`, no `onClick`. | Confirmed in chat 2026-12-16: "Display only" (chosen in chat). |
| 클릭/선택/열림 동작 | none in the source | No callbacks and no persistent-state props. A link and/or a working Save heart needs Figma states that do not exist yet, so it would be a new revision with new design input. | Confirmed in chat 2026-12-16 (chosen in chat). |
| 키보드·포커스 범위 | No focus specimen in Figma; the part has no interactive element. | No focus ring and no Tab stop, because nothing in the part is focusable. The three pictures are `aria-hidden`; all information is real text in DOM order. | Confirmed in chat 2026-12-16 (chosen in chat). |
| disabled 동작 | No disabled specimen in Figma. | No `disabled` prop and no disabled visual story (spec §3 "생략된 상태와 기본 기능", C05). | Confirmed in chat 2026-12-16 (chosen in chat). |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처:
  - `Card` — `import { Card } from "@/components/Card"`, props `children` + `HTMLAttributes<HTMLDivElement>`, `data-testid="ds-card"`. Role: "a surface that groups related content" (padding, border, shadow, `--color-surface-raised`). It has no picture block, no text roles, no rating, and its look is the opposite of this design (border + shadow vs. borderless transparent). Consumers: its own story and the kit check `scripts/verify-interactions.mjs` → `test("Card")`, which requires a visible border or shadow on `ds-card`.
  - `Text` — variants `body | body-sm | title`, tones `default | secondary`, mapped to `--text-body-*` / `--color-text(-secondary)`. It cannot render the Figma text styles `Body Copy/14pt Semibold` (weight 590) or the color `#5E5E5E`, so it is not nested.
  - `Icon` — names `add | close | search` only. No heart, star or dots, so it is not nested.
  - `ButtonIcon`, `IconButton` — different role (real buttons); used only as the house-style reference for SVG handling, spacing tokens and stories.
- 기존 props·stories에서 확인한 지원 범위: as listed above; nothing in the kit supports a media block, a rating row or a dot indicator.
- 기존 원본 수정 또는 새 부품이 필요한 이유: no kit part has this role. The student chose a new part instead of changing the shared starter `Card`; changing `Card` would alter a public API other work may use and would break the kit's own `Card` check (kit scripts may not be edited).
- 변경할 파일 (all new): `src/components/ListingCard/ListingCard.tsx`, `src/components/ListingCard/ListingCard.css`, `src/components/ListingCard/ListingCard.stories.tsx`, `src/components/ListingCard/index.ts`.
- Token input path (never the generated output by hand): `docs/plans/tokens.md` revision 4 adds the two roles `text-tertiary` and `surface-media`; `pnpm ds:apply-token-plan` regenerates `src/tokens/tokens.css`. See §11 for the precondition.
- 승인된 변경에서 영향받는 기존 사용처: none. `Card`, `Text`, `Icon` and every other part stay exactly as they are.

## 4. Nested parts

Confirmed absence of nested instances and evidence: the direct children of the requested node in the read are plain layers and vector assets, and the read reports **no** Figma instance and **no** original component/set name for any of them — `image` (`238:2495`, a rectangle), `heart` (`238:2496`, asset `imgHeart`), `Location / Dates` (`238:2498`) holding `Info` (`238:2499`) and `price` (`238:2503`), `star / price` (`238:2505`) holding asset `imgStar1`, and `ellipses` (`238:2508`) holding asset `imgGroup1`. Matching a kit part by appearance, size or icon is forbidden, so there is no row to write. No kit component is imported: the three pictures are drawn inside this part from their Figma SVG sources, and the text is plain markup styled with the Figma text-style tokens.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `421:8479` "Card" — the only variant, base state, 303.5×387 | facts file `facts-oivjXlQ6M8atCUHL4VLWw7-421-8479.md`: structure, colors by state, text styles, 3 SVG assets with their source paths, and the base code — all read | none: no event and no persistent state (display only, student decision) | the whole part | — (this row is the base) | heart, star and dots all present | root `<div class="ds-listingcard">` + 6 text props, no events | Confirmed by the student in chat 2026-12-16 |

Measured geometry (all values from the read of `421:8479`):

| Layer (node) | Position / size | Value |
|---|---|---|
| root frame (`421:8479`) | 303.5 × 387, no fill (transparent) | width used: 303px — the media block, the content column and the rating group all end at x = 303; height is content-driven (≈385–387px) |
| `image` (`238:2495`) | (0, 0) 303 × 287, corner radius 12px | background `#B0B0B0` |
| `heart` (`238:2496`) | (263, 16) 24 × 24 | 16px from the media block's top and right edges |
| `ellipses` (`238:2508`) | (127, 273) 49 × 6 | horizontally centered ((303 − 49) / 2 = 127), 8px above the media block's bottom edge |
| `Location / Dates` (`238:2498`) | top 303, left 0, column, gap 8 | 303 = media bottom 287 + 16px |
| `Info` (`238:2499`) | column, gap 4, three 14px lines | line 1 semibold, lines 2–3 regular |
| `price` (`238:2503`) | inside `Location / Dates`, after the 8px gap | one paragraph, two spans |
| `star / price` (`238:2505`) | (255, 303) row, gap 4, items centered, right edge 303 | same top as the content column → it sits on the location line, right-aligned |
| star box (`238:2506`) | 16 × 16, the SVG inside is inset 4.19% / 6.28% / 12.34% / 6.28% | the SVG itself is 13.9913 × 13.3556 |

- Focus 링이 감싸는 정확한 범위와 근거: none. No element in this part is focusable (display-only decision), so no ring is drawn and none is invented (C06, and spec §3: a new visual decision for accessibility needs a design source or an approved project rule).
- Figma에 실제로 없는 상태·조합: hover, active/pressed, focus, disabled, selected, any second size, any second card type. The read found exactly one variant, so nothing in scope was skipped. The generated base code mentions `cardType?: "Default Card"`, but the read contains no other card type and no variant property; no `cardType` prop is created from a single value (C05, C08).
- 미조회/실패/잘린 응답과 필요한 추가 조회: no failed or truncated read. One thing was not part of the read: the color of the Figma page canvas behind the frame. The frame root has no fill, so the part is transparent and the story preview uses the kit's standard decorator (`body`/wrapper `var(--color-bg)`), exactly as the `ButtonIcon`, `Icon` and `Text` stories do. That background stays in the story preview and never moves into component CSS (spec §3 "투명 배경과 미리보기"). If your Figma page canvas is a different color, say so and I will match it in the preview only.
- Typography facts and one recorded conflict: `Body Copy/14pt Semibold` (SF Pro, size 14, weight 590, lineHeight 100, letterSpacing 0) and `Body Copy/14pt Regular` (size 14, weight 400, lineHeight 100, letterSpacing 0) → the generated tokens `--font-type-body-copy-14pt-{semibold,regular}`, `--text-type-body-copy-14pt-{semibold,regular}` (14px), `--font-weight-type-body-copy-14pt-{semibold,regular}` (590 / 400), `--tracking-type-body-copy-14pt-{semibold,regular}` (0px). Conflict: the text styles say `lineHeight: 100` (= 1), while Figma's own code writes `leading-[normal]` on every text layer, and no leading token exists for these styles. The measured content height decides it: 387 − 303 = 84px for 3 lines + 2×4px gaps + 8px gap + 1 line → `line-height: normal` gives ≈82.5px, `1` gives 72px, `--leading-normal` (1.5) gives ≈100px. Resolution: `line-height: normal`, taken from the source's own code and confirmed by the measured geometry.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Media block background (base) | `#B0B0B0`, opaque — Figma variable `Neutral 06` | `neutral-06` | `surface-media` (**new role**, token plan revision 4) | `#B0B0B0` | value exact; role is new and was approved by the student in chat | The only semantic token with this value today is `text-disabled`, whose role is disabled text — same value, different role, so it is not reused (R01). Student decision: add the new role. |
| Location line, price (both spans), score | `#222222`, opaque — `Shade 02` | `shade-02` | `text` (existing) | `#222222` | value and role match | — |
| Park line and dates line | `#5E5E5E`, opaque — `Neutral 08` | `neutral-08` | `text-tertiary` (**new role**, token plan revision 4) | `#5E5E5E` | value exact; role is new and was approved by the student in chat | No semantic token has this value. `text-secondary` is `#717171` — a different value, and a near color is forbidden (R01, C04, spec §8 row 1). Student decision: add the new role. |
| Star icon fill | `#222222`, opaque — `Shade 02` | `shade-02` | `text` (existing), through `currentColor` | `#222222` | value and role match | Single-color icon, so it follows the parent's semantic color like `ButtonIcon` and `Icon` do. The token plan already records `#222222` as the color of every icon stroke read so far. |
| Heart icon | fill `#222222` at `fill-opacity 0.3` + stroke `#FFFFFF`, `stroke-width 2`, round cap/join | `shade-02-30` (alpha lost) / `shade-01` | none — the copied Figma SVG keeps its own two colors | not a CSS value | the asset is reproduced exactly | Multi-color asset: no flattening, no substitute and no `currentColor` (work card §4). `shade-02-30` cannot be used because the generated token holds solid `#222222` (token plan gap 3: its alpha is not visible in `tokens.css`). Student decision: "pictures copied as-is". Creating 2 single-use roles for one decoration would also break R08. |
| Dots (`ellipses`) | dot 1 `#FFFFFF`, dots 2–5 `#DDDDDD` — `Neutral 03` | `shade-01` / `neutral-03` | none — the copied Figma SVG keeps its own two colors | not a CSS value | the asset is reproduced exactly | Multi-color asset (one active dot + four inactive). `#DDDDDD` equals `border`'s value but its role is a hairline divider, and splitting one picture across two roles would flatten it. Student decision: "pictures copied as-is". |
| Root background | no fill on the frame root | — | none — the part stays transparent | `transparent` | matches the source | The story preview supplies the surrounding background, never the component CSS. |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: the only opaque surface belonging to the part is the media block (`#B0B0B0`). Everything else — the root, the area under the text, the space around the heart and the dots — has no fill; the parent canvas shows through. The white in the heart stroke and the first dot is part of those assets and sits on the `#B0B0B0` block, so it stays visible on any canvas.
- 같은 값의 후보가 여러 개일 때 선택 근거: `#222222` has two candidates (`text`, `border-strong`); `text` is chosen because the role is text and icon color, not a border. `#FFFFFF` has three (`bg`, `surface-raised`, `on-primary`); none is an icon-stroke role, so the SVG keeps its own value. `#DDDDDD` equals `border`; not used, same reason. `#B0B0B0` equals `text-disabled`; rejected as a role mismatch.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: `text-tertiary` → the park and dates lines (2 of 5 text lines); `surface-media` → the media block background. Neither value exists in any approved role, and no near color may be substituted.
- 토큰 생성 경로·검증 계획: rows added to the mapping table of `docs/plans/tokens.md` (revision 4) with primitive `neutral-08` / `neutral-06`, imported node `245:3518`, raw values `#5E5E5E` / `#B0B0B0` → `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` (computes contrasts and hashes) → student approval → `pnpm ds:apply-token-plan docs/plans/tokens.md` regenerates `src/tokens/tokens.css`. Then `pnpm ds:guard` (G2 alias, G5/G13 references exist, G7 required roles) and `pnpm ai:check ListingCard`.

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| `imgHeart` — `238:2496` (source hash `584f1590dc658dcaccd2424210ec5855c886369a`) | one path, copied verbatim: `M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z` | viewBox `0 0 24 24`, box 24×24, fill `#222222` at `fillOpacity 0.3`, stroke `#FFFFFF`, `strokeWidth 2`, round cap and join, no rotation | the base state (the only state) | none — there is no other state in the read | Confirmed: SVG source read in full |
| `imgStar1` — `238:2506` (source hash `4d10d5cdd6c73cf74bb75099cee0d893a802f2a4`) | one path, copied verbatim: `M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z` | viewBox `0 0 13.9913 13.3556`, drawn 13.9913 × 13.3556 inside a 16×16 box (inset 4.19% / 6.28% / 12.34% / 6.28%), fill `#222222` → `currentColor` + `color: var(--color-text)`, no stroke, no rotation | the base state | none | Confirmed: SVG source read in full |
| `imgGroup1` — `238:2508` (source hash `56eafb591a6cacff075c13d2f3b7c48814fd2345`) | five circles, copied verbatim: `(3,3) r3`, `(14,3) r3`, `(25,3) r3`, `(36,3) r3`, `(47,3) r2` | viewBox `0 0 49 6`, 49×6, first circle `#FFFFFF`, the other four `#DDDDDD`, no stroke, no rotation | the base state | none | Confirmed: SVG source read in full |

All three are decorative in this part (display-only decision): `aria-hidden="true"`, `focusable="false"`, no accessible name, because every fact they could carry (the score, the picture) is already real text or a real picture block. No icon is drawn by hand, no icon is substituted, and no icon is added to a state that was not read (R03). `my-assets/icons/` holds no SVG (only four PNGs), so it is not a source here.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `location: string` | Figma `238:2500` "Groveland, California", 14pt Semibold, `#222222` | required, any text | rendered as the first line | not focusable, no disabled | Confirmed in chat 2026-12-16 ("Text props, gray block") |
| `subtitle: string` | Figma `238:2501` "Yosemite National Park", 14pt Regular, `#5E5E5E` | required, any text | rendered as the second line | as above | Confirmed in chat 2026-12-16 |
| `dates: string` | Figma `238:2502` "Oct 23 - 28", 14pt Regular, `#5E5E5E` | required, any text | rendered as the third line | as above | Confirmed in chat 2026-12-16 |
| `price: string` | Figma `238:2504` span 1 "$289", 14pt Semibold, `#222222` | required, any text (the student's page passes the formatted price) | rendered as the semibold amount of the price paragraph | as above | Confirmed in chat 2026-12-16 |
| `priceUnit: string` | Figma `238:2504` span 2 " night", 14pt Regular, `#222222` | required; the source's leading space is rendered by the part, so the value is `night` | rendered after the amount, separated by one space | as above | Confirmed in chat 2026-12-16 |
| `rating: string` | Figma `238:2507` "4.91", 14pt Regular, `#222222`, next to the star | required, any text | rendered beside the star icon | as above | Confirmed in chat 2026-12-16 |
| `className?: string` | kit convention for documented page layout (`ButtonIcon`, `Card`) | optional | appended to `ds-listingcard`; layout only, it never restyles the part's internals | — | Confirmed in chat 2026-12-16 (part of "Text props") |

- All six text props are required because the only state read shows all six values. Optional or empty variants were not read, so no conditional rendering and no empty-state look is invented (G04, C05). If you want any of them optional, that is a revision.
- No event props, no `href`, no `cardType`, no `disabled`, no `image`: the student chose display only, the gray block and no photo. Adding any of them later needs its own design input and a new revision.
- Real behavior of this part = rendering the given data with the source's typography, colors and geometry, and exposing it as readable text. There is no callback to wire, so no click can be left unconnected (C07).
- Structure and class names: root `div.ds-listingcard` with `data-testid="ds-listingcard"`; children `__media` (holding `__heart` and `__dots`), `__body` (holding `__info` → `__lines` → `__location` / `__subtitle` / `__dates`, then `__price` → `__price-amount`; and `__rating` → `__star` + `__score`). Absolute positioning in the Figma code is reproduced with flexbox and the same measured gaps; the outer appearance and every measurement stay identical (an equivalent internal, so it needs no separate approval).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | The node `421:8479` is a plain frame, not a Figma Component, so the kit could not name the part; and the kit already has a starter `Card` with a different role. | (a) new part `ListingCard`; (b) new part `StayCard`; (c) change the starter `Card` (breaks the kit's own Card check, changes a shared API); (d) make it a Figma Component first and re-send the link | "New part: ListingCard" (chosen in chat 2026-12-16) | resolved |
| Q-02 | Only one state was read, so a click's meaning and the keyboard contract are unknown (R04: never decided from the picture alone). | (a) display only; (b) card is a link + heart is a Save button (needs a focus-ring decision, Figma has none); (c) card is a link, heart decorative (same focus-ring gap) | "Display only" (chosen in chat 2026-12-16) | resolved |
| Q-03 | `#5E5E5E` and `#B0B0B0` have no semantic role, and the heart and dots are multi-color assets no role covers (R01: no near color; `#717171` is a different value). | (a) 2 new roles `text-tertiary` + `surface-media`, pictures copied as-is, star uses `text`; (b) same with card-specific role names; (c) a new role for every color (4–6 single-use roles, R08); (d) declare the colors in Figma first and re-import | "2 new roles, pictures copied as-is" (chosen in chat 2026-12-16) | resolved |
| Q-04 | What the part takes as input: Figma shows five text values and a gray picture block with no photo in it. | (a) text props, gray block stays; (b) text props + optional photo from `my-assets/images`; (c) no props, fixed text | "Text props, gray block" (chosen in chat 2026-12-16) | resolved |

Recorded as the workflow requires: `Q-01 → ListingCard (chosen in chat)`, `Q-02 → display only (chosen in chat)`, `Q-03 → two new roles + pictures copied as-is (chosen in chat)`, `Q-04 → text props, gray block (chosen in chat)`. No answer was invented and no question was deleted. Two items in this plan are AI interpretations that the student can still correct at approval, both recorded with their evidence: `line-height: normal` (§5, from the source's own code plus the measured 84px) and the 303px width (§5, the frame reports 303.5 while every child ends at 303).

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | root 303px wide, transparent; media block 303×287, radius 12px, `rgb(176,176,176)`; the whole preview canvas carries the surrounding background, not a small card | real Storybook iframe + `toHaveStyle` computed values in `play`; the decorator sets `var(--color-bg)` on `body` and the wrapper | not run yet |
| 모든 상태·크기 | exactly one state exists; it must match the measured geometry table in §5 (gaps 16 / 8 / 4, heart 24×24 at 16px from top and right, dots 49×6 centered 8px above the media bottom, rating right-aligned on the location line) | `play` measurements + a screenshot next to the Figma facts; font rendering differences (SF Pro is not installed; the tokens fall back to `--font-sans`) are reported for human judgment, not hidden | not run yet |
| 아이콘과 노출 조건 | all three assets present in the only state, with their verbatim path data, sizes, fills, stroke width and the last dot's `r=2` | DOM assertions on each `d` attribute and on the five circles; `ai:check ListingCard` | not run yet |
| 클릭·입력·선택 등 기능 | nothing is clickable: no `<button>`, no `<a>`, no handler, so no callback can be missing | `play` asserts the root is a `div` with no `href`/`tabindex`; `ai:check` (its `<button>` rule cannot fire) | not run yet |
| disabled / Tab / Focus | no focus ring and no Tab stop, because nothing is focusable; no disabled look exists in the source | `play`: `userEvent.tab()` moves focus past the card (the card never receives focus) | not run yet |
| Nested parts identity | no kit part is imported, so no child `data-testid` may appear inside `ds-listingcard` (§4 confirmed absence) | DOM check in `play`: no `ds-text`, `ds-icon` or `ds-card` inside the root | not run yet |
| Nested part → composite callback | not applicable: there is no nested part and no callback | recorded as not applicable instead of being skipped silently | not applicable |
| 색·토큰 | every CSS color resolves to an approved semantic token: `--color-text` → `rgb(34,34,34)`, `--color-text-tertiary` → `rgb(94,94,94)`, `--color-surface-media` → `rgb(176,176,176)`; no literal color in `ListingCard.css` | computed styles in `play` + `pnpm ds:guard` (G1, G10, G13) | not run yet |
| 공통 규칙 및 기존 사용처 | the starter `Card`, `Text`, `Icon` and every other part are byte-for-byte unchanged; no new dependency; no kit file edited | `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:check ListingCard`, `pnpm ai:verify ListingCard`, plus `git status` limited to the four new files and the two plan files | not run yet |

Required commands: `pnpm ai:check ListingCard`, `pnpm ai:verify ListingCard`, `pnpm typecheck`, `pnpm ds:guard`. Command results and the visual comparison against the source are reported separately, and nothing not yet run is reported as passed (V04, V02).

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: the four answers in §9 (name `ListingCard`, display only, two new color roles with the pictures copied as-is, text props with the gray block). Nothing else has been decided by the student yet.
- 승인한 revision: none — this is revision 1, `status: review-required`, waiting for the student's explicit choice.
- 구현 전에 남은 조건 (one precondition, not a question): `ListingCard.css` may only use semantic tokens that already exist in the generated `src/tokens/tokens.css` (G13 / `ai:check`). `--color-text-tertiary` and `--color-surface-media` do not exist yet, so the token plan must land first: `docs/plans/tokens.md` revision 4 → `pnpm ds:apply-token-plan docs/plans/tokens.md --prepare` → the student approves it → `pnpm ds:apply-token-plan docs/plans/tokens.md`. That token plan is itself waiting on the student's revision-3 decision "I'll add them in Figma" (the three Service tab colors `#FCEDED`, `#C72D65`, `#F1A4A4` at 20%), because `--prepare` validates every row and `rose-01 (new)` / `rose-02 (new)` / `accent-03 (new)` are not imported primitives. Order of work: (1) those three variables exist in Figma → I re-run `pnpm ds:figma` on node `418:3150`, (2) token plan revision 4 with the imported primitive names plus the two new ListingCard roles, (3) student approves the token plan → tokens regenerate, (4) student approves this plan, (5) implementation and the checks in §10. Reporting status until then: `PLAN_REVIEW_REQUIRED` for this part, with the token step blocked on that Figma input.
