---
kind: component
component: Callout
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=424-10809
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: implement the Figma node `424:10809` ("Callouts", a frame — not a Component Set or Component) as one new Storybook part. Component work (G01). The part name is `Callout` (Q-01).
- 읽은 공통 규칙: `docs/ai-component-workflow.md` 버전 1.0 (§§1–5) — R01, R02, R03, R04, R05, R06, R07, R08, R09 applied. Entry card read first: `docs/ai/work-card.md` v1 (§§0–7).
- 읽은 스펙: `docs/ai-design-system-spec.md` 버전 1.1 (§§2–6, 9) — G01–G07, C01–C12, V01–V05.
- Figma 파일·노드·조회 시점·캐시 여부: file `oivjXlQ6M8atCUHL4VLWw7` ("testing Airbnb UI Kit (Community) - Copy"), node `424:10809`, pre-read by the kit's prompt hook for this message on 2026-12-16. Evidence used: `node_modules/.cache/ds-figma/facts-oivjXlQ6M8atCUHL4VLWw7-424-10809.md` (one variant, marked "details read") and the hook's pre-analysis in this message. No `ctx-*.json`, no `.ds/*.json`, no other part's plan was used as design evidence. I made no Figma MCP design call myself, and `pnpm ds:figma` was not needed: the hook reported the node's colour variables and requested no colour import.
- 대상 코드·토큰 기준 버전: generated `src/tokens/tokens.css` as it stands today (header: 학생 팔레트, Figma source `339cb002a1c38c25`). Existing parts read for same-role/API/CSS precedent: `src/components/Card/Card.tsx`, `src/components/Notification/Notification.tsx`, `src/components/ListingCard/ListingCard.tsx`, `ListingCard.css`, `index.ts`. Command names from `package.json`: `ai:check`, `ai:verify`, `typecheck`, `ds:guard`.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma `424:10809` is one 361×165 frame: a title line, a 108×72 rounded block, a status word, a listing name and a reservation-code line (facts file, base code nodes `235:2639`…`232:2138`). Only one variant value exists in the read node: `property1: "Cancelation"`. | A reservation-status panel: it reports one reservation's state and its details. It carries no control. | 확정 — name `Callout`, display panel (Q-01, Q-02, chosen in chat) |
| 누를 수 있는 영역 | The base code contains only `div` and `p` layers; no `button`, `a`, `input` or instance; no hover/pressed/focus/disabled specimen was read. | No part of it is pressable. | 확정 — display only, nothing is clickable (Q-02, chosen in chat) |
| 클릭/선택/열림 동작 | No event, callback or state node exists in the read data. | No click, select, expand or navigation behaviour; therefore no callback props (C07/C08 — nothing to fulfil, nothing invented). | 확정 — no callbacks (Q-02, chosen in chat) |
| 키보드·포커스 범위 | Nothing in the source is focusable; the frame reports one state only. | No Tab stop inside the part and no focus ring. A plain `div` root with `data-testid="ds-callout"`. | 확정 — display only (Q-02, chosen in chat) |
| disabled 동작 | Figma defines no disabled look and the part has no interactive element. | No `disabled` prop and no disabled story (spec §3 "생략된 상태와 기본 기능": no invented disabled visual). | 확정 — not applicable, no interactive element (Q-02, chosen in chat) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `Card` (`@/components/Card`, `children` only, generic container), `Notification` (`@/components/Notification`, `tone`/`variant`/`dismissible`/`title`/`onDismiss`, a live-region message), `Tile`, `ListingCard` (`@/components/ListingCard`, display-only Figma frame "Card" `421:8479` with a media block and listing lines). Read directly: `Card.tsx`, `Notification.tsx`, `ListingCard.tsx`/`.css`/`index.ts`.
- 기존 props·stories에서 확인한 지원 범위: `Card` accepts only `children` + HTML div attributes, so it cannot express the title / status / listing / code structure or their four text styles. `Notification` is a live-region alert with a mark, a close button and four tones — a different role and a different visual contract. `ListingCard` is a different Figma node with its own fixed props (location/subtitle/dates/price/rating) and its own media block colour (`--color-surface-media` `#B0B0B0`, not this node's `#DDDDDD`).
- 기존 원본 수정 또는 새 부품이 필요한 이유: no existing part's public API covers this node, and stretching `Card` or `Notification` would mean new internal CSS for one specific layout (R05/C03 forbids copies; reusing them would change their contracts). A new part is required.
- 변경할 파일 (all new, nothing existing is edited): `src/components/Callout/Callout.tsx`, `src/components/Callout/Callout.css`, `src/components/Callout/Callout.stories.tsx`, `src/components/Callout/index.ts`, plus this plan file. No token input, no settings, no package, no kit file (`scripts/`, `.qwen/`, `docs/ai/`, `docs/templates/`, `src/tokens/`, `src/docs/`, `.ds/`, `components.baseline.json`) is touched. There is no barrel file in `src/components/`, so no registry edit is needed.
- 승인된 변경에서 영향받는 기존 사용처: none — the four files are new and no existing part, page or story imports them.

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|

- Confirmed absence of nested instances and evidence: the base variant code for `424:10809` in the facts file is built only from `div` and `p` layers (`235:2639`, `232:2130`, `232:2131`, `232:2132`, `232:2133`, `232:2134`, `232:2135`, `232:2136`, `232:2137`, `232:2138`); no layer is reported as an instance and no original component/set name appears anywhere in the read data. The hook's "Source assets read" section is empty and its SVG scan found none.
- No other kit part is imported either: the four text nodes take their own typography tokens in `Callout.css` (the same approach as `ListingCard.css`), so `Text` is not used and the table above stays empty. Confirmed by the student's answers in §9 (display-only part, four text props).

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| `424:10809` "Callouts", `property1="Cancelation"`, 361×165, base — the only combination in the read node | facts file `facts-oivjXlQ6M8atCUHL4VLWw7-424-10809.md` ("details read") + hook pre-analysis, 2026-12-16 | none — no event and no second persistent state exists in the source | the whole part | this *is* the base state | none | `Callout` root `div[data-testid="ds-callout"]`; four required text props (§8); `Callout.css` classes `ds-callout`, `__content`, `__title`, `__details`, `__media`, `__summary`, `__status`, `__body`, `__listing`, `__code` | 확정 |

Structure and measured values of that one state (from the base code, node ids in brackets):

| Layer | Values as read |
|---|---|
| root `235:2639` | width 361, total height 165, padding 24 on all four sides, border 1px solid `#DDDDDD`, corner radius 12, background `#FFFFFF`, `display:flex; align-items:flex-start` |
| content column `232:2130` | `flex: 1 0 0; min-width: 1px`, column, gap 24, items start |
| title `232:2131` | "Your reservation", 18px, weight 590, SF Pro Semibold, `#222222`, `line-height: normal`, `word-break: break-word`, width 100% |
| details row `232:2132` | row, gap 16, items start, width 100% |
| media block `232:2133` | 108×72, corner radius 12, background `#DDDDDD`, `flex: none` |
| summary column `232:2134` | `flex: 1 0 0; min-width: 1px`, column, gap 2, items start, `white-space: nowrap`, `line-height: normal` |
| status `232:2135` | "CANCELED", 12px, weight 590, SF Pro Semibold, `#C13515` |
| body column `232:2136` | column, gap 8, items start, text colour `#222222` |
| listing `232:2137` | "tiny house, tiny farm", 16px, weight 590, SF Pro Semibold, inherits `#222222` |
| code `232:2138` | "Reservation code: XMPQKAPZ6D", 12px, weight 400, SF Pro Regular, inherits `#222222` |

Height check: 24 (top padding) + ≈21.5 (18px title at `line-height: normal`) + 24 (gap) + 72 (media block) + 24 (bottom padding) ≈ 165.5, which matches the measured 165 only with `line-height: normal`. The text styles report `lineHeight: 100` while Figma's own export writes `leading-normal`/`leading-[normal]` on every text layer, so `line-height: normal` is used and `--leading-*` tokens are not (same reasoning as `ListingCard.css`).

- Focus 링이 감싸는 정확한 범위와 근거: no focus ring at all. The source contains no focusable element and no focus specimen, and the student confirmed the part is display only (Q-02), so nothing in it is a Tab stop (C06 — nothing to split, R04 — the confirmed role needs no keyboard contract).
- Figma에 실제로 없는 상태·조합: hover, pressed/active, focus, focus-visible, disabled, loading, selected, any second `property1` value (only `"Cancelation"` exists in the read node), any second size, and any dark or tinted background version. No such rule will be written and no such story will be added (C05, R02).
- 미조회/실패/잘린 응답과 필요한 추가 조회: none — the single node in scope was read in full and nothing was truncated. One recorded conflict, resolved without a design change: the hook's colour list contains a second `#DDDDDD` **border** on an inner element, while the base code (Figma's own export) gives a border only to the root `235:2639` and a `#DDDDDD` **fill** to the media block `232:2133`. Both readings carry the identical value `#DDDDDD` and map to the identical token `--color-border`, so the implementation follows the base code, and §10 measures the rendered borders and fills to confirm no extra outline appears.
- Parent canvas: the read data does not state the background behind `424:10809`. No preview background is invented for the story (G04); it is not needed because the part's own fill is opaque `#FFFFFF` (C12 — nothing can be hidden by a white canvas), and the `#DDDDDD` border is checked by computed style rather than by eye alone.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| root background (base, `235:2639`) | `#FFFFFF`, alpha 1 / variable "Shade 01" | `--color-shade-01` | `--color-surface-raised` — the raised surface of a bordered card on a page | `#FFFFFF` | 일치 (value and role) | none — the student chose this role over `--color-bg` (Q-05); `--color-on-primary` has the same value but is a foreground-on-primary role and is rejected |
| root border 1px (base, `235:2639`) | `#DDDDDD`, alpha 1 / variable "Neutral 03" | `--color-neutral-03` | `--color-border` — a hairline outline around a surface | `#DDDDDD` | 일치 (value and role) | none — the only token with this exact value, and it is used as a border |
| media block background (base, `232:2133`) | `#DDDDDD`, alpha 1 / variable "Neutral 03" | `--color-neutral-03` | `--color-border` — used as a fill here | `#DDDDDD` | 값 일치, 역할은 차용 — a border-role token used as a fill | none left — `--color-border` is the **only** token in `tokens.css` whose value is exactly `#DDDDDD`; `--color-surface-media` is `#B0B0B0` and `--color-surface` is `#F7F7F7`, and a near colour is forbidden (R01, C04, C10). The student confirmed the block stays exactly as drawn with this token (Q-03), so no new token is created for a single use (R08) |
| title / listing / code text (base, `232:2131`, `232:2136`→`232:2137`, `232:2138`) | `#222222`, alpha 1 / variable "Shade 02" | `--color-shade-02` | `--color-text` — primary text | `#222222` | 일치 (value and role) | none — `--color-border-strong` has the same value but is a border role, so it is rejected for text (R01: same value, different role) |
| status text (base, `232:2135`) | `#C13515`, alpha 1 / variable "Error 02" | `--color-error-02` | `--color-danger` — the cancelled/negative state of a reservation | `#C13515` | 일치 (value and role) | none — the student chose `--color-danger` over `--color-warning`, which has the identical value (Q-04) |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: the part's own fills are `#FFFFFF` (root) and `#DDDDDD` (media block); both are opaque, alpha 1, and neither depends on the parent canvas, which was not read and is not needed (§5).
- 같은 값의 후보가 여러 개일 때 선택 근거: three same-value collisions exist in `tokens.css` and each is settled by role, not by value — `#FFFFFF`: `--color-surface-raised` (surface) over `--color-bg` (page) and `--color-on-primary` (foreground), confirmed in Q-05; `#222222`: `--color-text` over `--color-border-strong` because the layers are text; `#C13515`: `--color-danger` over `--color-warning`, confirmed in Q-04. `#DDDDDD` has a single candidate (`--color-border`).
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: no new token is needed. Every colour, radius, spacing, border-width and typography value used by this part already exists in the generated `tokens.css`, so no token-plan step and no `.ds` input change is required (R08, C09, C10).
- 토큰 생성 경로·검증 계획: none (no generation). Verification = computed styles in the story `play` + `pnpm ds:guard` (G1/G10/G13: semantic/layout tokens only, no literal colour/spacing/radius/font value, every reference defined) + `pnpm ai:check Callout`.

Non-colour mappings (all exact, all existing tokens; the Figma value is in the middle column):

| Property | Figma value | Token / CSS expression |
|---|---|---|
| root padding | 24 | `var(--spacing-var-sds-size-space-600)` (24px) |
| content column gap | 24 | `var(--spacing-var-sds-size-space-600)` (24px) |
| details row gap | 16 | `var(--spacing-var-sds-size-space-400)` (16px) |
| body column gap | 8 | `var(--spacing-var-sds-size-space-200)` (8px) |
| summary column gap | 2 | `calc(var(--spacing) * 0.5)` — `--spacing` is 4px; no 2px layout token exists and inventing one for a single use is refused (R08) |
| root + media corner radius | 12 | `var(--radius-corner-medium)` (12px). `--radius-lg` holds the same value; `--radius-corner-medium` is the Figma-named radius and is what `ListingCard.css` already uses for this kit's 12px Figma corners |
| root border width | 1 | `var(--border-width-thin)` (1px) |
| root width | 361 | `calc(var(--spacing) * 90.25)` — the frame's own measured width, written as an exact multiple of the spacing token (same approach as `ListingCard.css`) |
| media block size | 108 × 72 | `calc(var(--spacing) * 27)` × `calc(var(--spacing) * 18)` |
| title type | Body Copy/18pt Semibold | `--font-type-body-copy-18pt-semibold`, `--text-type-body-copy-18pt-semibold` (18px), `--font-weight-type-body-copy-18pt-semibold` (590), `--tracking-type-body-copy-18pt-semibold` (0px) |
| status type | Body Copy/12pt Semibold | `--font-type-body-copy-12pt-semibold`, `--text-type-body-copy-12pt-semibold` (12px), `--font-weight-type-body-copy-12pt-semibold` (590), `--tracking-type-body-copy-12pt-semibold` (0px) |
| listing type | Body Copy/16pt Semibold | `--font-type-body-copy-16pt-semibold`, `--text-type-body-copy-16pt-semibold` (16px), `--font-weight-type-body-copy-16pt-semibold` (590), `--tracking-type-body-copy-16pt-semibold` (0px) |
| code type | Body Copy/12pt Regular | `--font-type-body-copy-12pt-regular`, `--text-type-body-copy-12pt-regular` (12px), `--font-weight-type-body-copy-12pt-regular` (400), `--tracking-type-body-copy-12pt-regular` (0px) |
| every text layer's line height | `leading-normal` in Figma's own export, `lineHeight: 100` in the text style | `line-height: normal` (see the height check in §5) |

Typography defaults are unchanged and no typography plan is involved: the four text styles are already generated tokens in `tokens.css`. `"SF Pro"` is not installed on this machine, and each token falls back to `var(--font-sans)` (system-ui / Segoe UI), so rendered letterforms will differ from Figma while size, weight, tracking and line-height match. That is an environment difference for the reviewer's judgement, not a mismatch to "fix" (V02).

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| none — no icon, image or vector asset exists in `424:10809` | the hook's SVG scan reports "424:10809: no SVG found" and its "Source assets read" list is empty; the base code contains no `<svg>`, no `<img>` and no image fill — the 108×72 block `232:2133` is an empty `div` with a solid `#DDDDDD` fill | not applicable | not applicable | all of them: the single state has no icon | 확정 |

No asset is drawn, substituted or placeholdered (R03). The student confirmed the 108×72 block stays a plain gray block exactly as drawn, not a picture slot (Q-03), so no file from `my-assets/images/` is used and no `image`/`alt` prop exists.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `title: string` | Figma `232:2131` "Your reservation", 18px/590, `--color-text` | required, no default | renders as the first line in `.ds-callout__title` | not focusable; no disabled look exists in the source | 확정 (Q-06) |
| `status: string` | Figma `232:2135` "CANCELED", 12px/590, `#C13515` | required, no default | renders in `.ds-callout__status` with `--color-danger` | same | 확정 (Q-04, Q-06) |
| `listing: string` | Figma `232:2137` "tiny house, tiny farm", 16px/590 | required, no default | renders in `.ds-callout__listing` | same | 확정 (Q-06) |
| `code: string` | Figma `232:2138` "Reservation code: XMPQKAPZ6D", 12px/400 | required, no default; the prop holds the whole line as one text node, exactly as the source does | renders in `.ds-callout__code` | same | 확정 (Q-06) |
| `className?: string` | kit convention (`Card`, `ListingCard`) | optional | documented page-layout hook only; it never restyles the part's internals | not applicable | 확정 (Q-06) |
| `ref` | kit convention: `forwardRef<HTMLDivElement>` as in `ListingCard`/`Card` | optional | forwards to the root `div` | not applicable | 확정 (Q-06) |

- Root element: `div` with `data-testid="ds-callout"` and class `ds-callout`; inner classes `ds-callout__content`, `__title`, `__details`, `__media`, `__summary`, `__status`, `__body`, `__listing`, `__code`. No `ds-callout--<variant>` modifier class exists, because Figma defines only one look (C05).
- No callback, no `href`, no `role`, no `aria-*`, no live region, no `tabIndex`: the part is display only (Q-02). `Notification`'s `role="status"/"alert"` is deliberately **not** copied — this part is not a notification and its source defines no announcement behaviour (R05: no borrowing another part's contract).
- No prop is added beyond the table (C08): no `tone`, no `image`, no `dismissible`, no `size`.

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Part name — `424:10809` is a frame, not a Component Set or Component, so the kit name was not fixed by the source (hook "Name check") | "Callout" (singular, kit convention: Card, Chip, Notification) / "Callouts" (exact Figma layer name) / "ReservationCallout" — the folder, `ds-*` classes and `data-testid` follow the choice | Q: What should this part be called in the kit? → A: Callout (chosen in chat) | resolved |
| Q-02 | Role and interaction — the source has one state, plain `div`/`p` layers, no button/link and no hover/focus/disabled specimen, so the behaviour could not be derived from the picture (hook question list; R04, C07) | "Display only" (no click, no Tab stop) / "Whole card clickable" (real `button` + `onSelect`, but Figma defines no hover/pressed/focus look) / "Card links somewhere" (real `a href`, no destination in the source) | Q: What is this part allowed to do? → A: Display only (chosen in chat) | resolved |
| Q-03 | The 108×72 rounded block `232:2133` — an empty rectangle filled `#DDDDDD`, no picture and no SVG inside; `#DDDDDD` exists in `tokens.css` only as `--color-border` | "Gray block as drawn" (background from `--color-border`, exact value, border role borrowed) / "Picture slot" (an image prop using `my-assets/images/1…5.png` + alt text) / "Leave it out for now" | Q: What should the 108×72 block be? → A: Gray block as drawn (chosen in chat) | resolved |
| Q-04 | Role of the `#C13515` status colour — two semantic tokens carry exactly this value, so the value alone cannot pick one (R01) | `--color-danger` (negative/cancelled reading) / `--color-warning` (caution reading) — identical value `#C13515`, different meaning | Q: Which role does the "CANCELED" colour have? → A: --color-danger (chosen in chat) | resolved |
| Q-05 | Role of the root `#FFFFFF` fill — `--color-bg`, `--color-surface-raised` and `--color-on-primary` all resolve to `#FFFFFF` (R01) | `--color-surface-raised` (a raised surface on the page) / `--color-bg` (the page's own background, shared role with the canvas) | Q: Which role is the card's white background? → A: --color-surface-raised (chosen in chat) | resolved |
| Q-06 | Public API — the source has four text nodes with four different text styles; the prop shape is a code contract, not a visual fact (C08) | "Four text props" (`title`, `status`, `listing`, `code`, all required, one per text node + the documented `className`) / "Fixed content" (no text props) / "Slots" (`title` + `children`, inner text styles not enforced) | Q: What should the public API be? → A: Four text props (chosen in chat) | resolved |

Every question the hook listed is settled: the part's role and click/keyboard behaviour (Q-02), background transparency and the parent canvas (§5 — the part's fills are opaque, the parent background is not read and not needed), the icon in each state (§7 — there is none), API and token roles (Q-04, Q-05, Q-06, §6, §8), and unread combinations (§5 — none; the only node in scope was read in full). `open_questions: 0`.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | root computed style: background `rgb(255,255,255)`, border `1px solid rgb(221,221,221)`, radius `12px`, padding `24px`, width `361px`, height ≈`165px` with the source copy; fills are opaque, so the default story canvas needs no invented background | real Storybook iframe + `getComputedStyle` assertions in `play`; `pnpm ai:verify Callout` | not run yet |
| 모든 상태·크기 | exactly one state (`424:10809`, 361×165); no hover/pressed/focus/disabled rule exists in `Callout.css`; no second size or variant is rendered | source review of `Callout.css` + DOM/computed-style assertions in `play` + real pointer hover in the browser to confirm nothing changes | not run yet |
| 아이콘과 노출 조건 | no icon or picture in any state: no `<svg>` and no `<img>` inside the root; the media block is a filled `div` of 108×72 with radius 12 and background `rgb(221,221,221)` | DOM assertions in `play` (`querySelector("svg, img")` is null) + computed styles | not run yet |
| 클릭·입력·선택 등 기능 | none exists: display only, so no callback props and no interactive element; clicking the card does nothing and must not create a Tab stop | DOM assertion that `button, a, input, select, textarea, [tabindex]` is absent inside the root; API review (no callback in `CalloutProps`) | not run yet |
| disabled / Tab / Focus | not applicable — nothing in the part is focusable and Figma defines no disabled look; Tab must move past the part without stopping inside it, and no focus ring may be painted | real keyboard Tab in the browser + the absence assertions above; no disabled story is written | not run yet |
| Nested parts identity | no kit part is imported (§4 confirmed absence), so no child `data-testid` (`ds-card`, `ds-text`, `ds-icon`, `ds-notification`) may appear inside `ds-callout` | DOM check in `play` | not run yet |
| Nested part → composite callback | not applicable — the part has no nested kit part and no callback at all (§4, §8); recorded as not applicable instead of a fabricated check | API + DOM review | not applicable, reason recorded |
| 색·토큰 | every colour resolves through an approved semantic token: `--color-surface-raised` → `rgb(255,255,255)`, `--color-border` → `rgb(221,221,221)`, `--color-text` → `rgb(34,34,34)`, `--color-danger` → `rgb(193,53,21)`; no literal colour, spacing, radius or font value anywhere in `Callout.css` | computed styles in `play`; `pnpm ds:guard` (G1, G10, G13); `pnpm ai:check Callout` | not run yet |
| 타이포그래피 | title 18px/590, status 12px/590, listing 16px/590, code 12px/400, letter-spacing 0, `line-height: normal`, families from the four `--font-type-body-copy-*` tokens | computed styles in `play` | not run yet |
| 레이아웃·간격 | content gap 24, details gap 16, body gap 8, summary gap 2; media block `flex: none`; summary and content columns `flex: 1 0 0` with `min-width: 1px`; title `word-break: break-word`; status/listing/code `white-space: nowrap` as in the source export | computed styles in `play` + measured DOM boxes | not run yet |
| 원본 시각 대조 (V02) | the rendered part at 361×165 with the source copy matches the read structure: title above a row, block on the left, three text lines on the right, `#C13515` on the status word only | screenshot of the story next to the measured values in §5 (no pixel-diff, no similarity score); the SF Pro → system-ui substitution is reported as an environment difference for the reviewer | not run yet |
| 공통 규칙 및 기존 사용처 | `Card`, `Notification`, `ListingCard`, `Text`, `Icon` and every other part stay byte-for-byte unchanged; no token, kit file, setting or dependency is touched | `pnpm typecheck`, `pnpm ds:guard`, `pnpm ai:check Callout`, `pnpm ai:verify Callout`, plus `git status` limited to the four new files and this plan | not run yet |

필수 명령: `pnpm ai:check Callout`, `pnpm ai:verify Callout`, `pnpm typecheck`, `pnpm ds:guard`. Command results and the visual comparison against the source are reported separately, and nothing that has not been run is reported as passed (V04, V02). Result: `READY_FOR_REVIEW` after these pass — the student's own visual and behaviour review in Storybook (`Components/Callout`) is still pending, and only that review makes the part eligible for a page (§4 of the spec).

Stories planned (usage examples, not new visual states): `Cancelation` with the exact source copy ("Your reservation", "CANCELED", "tiny house, tiny farm", "Reservation code: XMPQKAPZ6D") and one story with different copy to show the four props are real, plus a `play` function carrying the assertions above. No matrix of invented states, no fake static hover/focus/disabled cell (R02, C05).

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·정정: the six answers in §9 (name `Callout`; display only; the 108×72 block stays a plain gray block on `--color-border`; `--color-danger` for the status colour; `--color-surface-raised` for the card fill; four required text props). Nothing else has been decided by the student.
- 승인한 revision: none yet — this file is `revision: 1`, `status: review-required`.
- 구현 전에 남은 조건: none outstanding. No token plan, no typography plan, no missing asset and no unread state blocks this part: every token it needs already exists in the generated `src/tokens/tokens.css`, so implementation can start immediately after the student approves revision 1.
