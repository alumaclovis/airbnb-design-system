---
kind: component
component: ButtonIcon
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=420-8330
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma 세트 "Button Icon"(노드 420:8330)의 6개 Type 변형을 키트 부품 `ButtonIcon`(실제 `<button>`)으로 구현.
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0 / `docs/ai/work-card.md` §§1-6
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점·캐시 여부: fileKey `oivjXlQ6M8atCUHL4VLWw7`, 파트 노드 420:8330, prompt hook 사전 읽기 2026-12-15 10:29, 캐시 파일 `node_modules/.cache/ds-figma/facts-oivjXlQ6M8atCUHL4VLWw7-420-8330.md` + 변형 코드 파일 `-420-8306/8307/8308/8309/8310.tsx`. Next(420:8306) SVG만 facts에 URL만 있어 로컬 asset 서버에서 curl로 다운로드함(경로 데이터 그대로 복사).
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css`(현재 작업트리), 기존 부품 관습은 `src/components/Icon/Icon.tsx|.css`, `src/components/IconButton/IconButton.tsx|.css|.stories.tsx`에서 확인.

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma 세트 이름 "Button Icon", 6개 Type(Profile/Menu/Search/Redirect/Previous/Next), 모두 24×24 outline glyph, 배경 레이어 없음(facts 변형 코드) | 아이콘만 보여주는 소형 버튼(헤더/내비게이션 동작 버튼) | 새 부품 `ButtonIcon`, 실제 `<button>` (Q-01 chosen in chat) |
| 누를 수 있는 영역 | 각 변형 루트 24×24(facts "Base size: 24×24", 변형 코드 `size-[24px]`) | 버튼 박스 = 24×24 전체, 패딩 없음 | 24×24 유지 (Q-01 문맥에서 확정) |
| 클릭/선택/열림 동작 | Figma에 동작 정의 없음(정적 glyph 세트) | 네이티브 button 클릭 = 부모가 넘기는 `onClick` 콜백만 호출, 내부 동작 없음 | 확정: 콜백 위임 (Q-01) |
| 키보드·포커스 범위 | Figma에 focus 변형 없음 | 네이티브 button: Tab 포커스, Enter/Space 클릭. `:focus-visible` 링만 추가 | 링 = outline 2px `var(--color-primary)`, offset 2px (Q-05 chosen in chat) |
| disabled 동작 | Figma에 disabled 변형 없음 | 네이티브 `disabled` 속성 + glyph 색만 흐리게 | `:disabled { color: var(--color-text-disabled) }` (Q-07 chosen in chat) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `Icon`(starter-spec 채택, 16×16 viewBox, add/close/search — glyph만, 클릭 없음), `IconButton`(Figma 393:9507, 배경/gradient/size 변형 있음). 둘 다 이 세트(24×24 outline 6종, 배경 없음)와 역할·출처가 다름. 기존 사용처grep: `ButtonIcon` 이름은 저장소에 없음(충돌 없음).
- 기존 props·stories에서 확인한 지원 범위: Icon은 name 3종·viewBox 16 고정(24 기반 glyph 6종을 넣으면 채택 plan revision 필요); IconButton은 variant/size 기반 배경 버튼(이 세트의 투명 glyph 개념 없음).
- 기존 원본 수정 또는 새 부품이 필요한 이유: 학생 선택(Q-01) = 새 부품. Icon 확장은 채택 starter-spec의 source_kind를 바꾸고 viewBox 16/24 혼재가 발생해 기각.
- 변경할 파일(신규 4): `src/components/ButtonIcon/ButtonIcon.tsx`, `ButtonIcon.css`, `ButtonIcon.stories.tsx`, `index.ts`. 기존 파일 수정 없음. 토큰 추가 없음(§6).
- stories 소유 근거: `scripts/ds.mjs`의 `loadBaseline`은 `components.baseline.json`의 tier만 생성 대상으로 읽고 ButtonIcon은 거기에 없으므로 `pnpm ds:gen`은 이 부품 stories를 만들지 않음 → `Icon.stories.tsx` 방식의 수기 stories(autodocs + play). 생성기 헤더가 없는 학생 소유 파일로 유지.
- 승인된 변경에서 영향받는 기존 사용처: 없음(새 부품, 기존 파일 비수정).

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| — (없음) | — | — | 6개 변형 모두 | none — drawn inside this part from the Figma SVG | confirmed |

- Confirmed absence of nested instances and evidence: facts 변형 코드 6개 전부 `<div>`/`<img>` 벡터 레이어(Group, Container, Vector)만 포함하고 Figma instance 노드 없음. glyph 6종은 facts의 원본 SVG 경로 데이터를 그대로 JSX로 옮김(Q-04 chosen in chat).
- `my-assets/icons/`에는 globe PNG 3개(Default/Hover/Selected)만 있고 이 세트와 형태·색이 달라 증거로 사용하지 않음(학생 첨부 README 확인).

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 420:8311 Type=Profile · 24×24 | facts base 코드 | 지속(정적) | 루트 버튼 박스 | — (기본) | glyph 21.5×21.5 @ (1.25,1.25) | `type="profile"`(기본) | 확정 |
| 420:8309 Type=Menu · 24×24 | facts 변형 코드 | 지속(정적) | 루트 버튼 박스 | glyph만 다름 | glyph 20×12.9286 @ (2,5.25) | `type="menu"` | 확정 |
| 420:8310 Type=Search · 24×24 | facts 변형 코드 | 지속(정적) | 루트 버튼 박스 | glyph만 다름 | glyph 20×20 @ (2,2) | `type="search"` | 확정 |
| 420:8308 Type=Redirect · 24×24 | facts 변형 코드 | 지속(정적) | 루트 버튼 박스 | glyph만 다름 | glyph 24×24 viewBox, 내용 20×18 @ (2,3) | `type="redirect"` | 확정 |
| 420:8307 Type=Previous · 24×24 | facts 변형 코드 | 지속(정적) | 루트 버튼 박스 | glyph만 다름 | glyph 24×24 viewBox, 내용 10×20 @ (6.5,2) | `type="previous"` | 확정 |
| 420:8306 Type=Next · 24×24 | facts 변형 코드 + curl SVG | 지속(정적) | 루트 버튼 박스 | glyph만 다름 | glyph 24×24 viewBox, 내용 11×20 @ (6,2) | `type="next"` | 확정 |
| hover / active | Figma에 변형 없음(facts Variants 목록 = Type 6종뿐) | — | — | 시각 변화 없음 | — | CSS 규칙 없음 | 확정 (Q-06 chosen in chat) |
| focus-visible | Figma에 변형 없음 | 키보드 Tab 포커스 | 24×24 버튼 박스 바깥 outline | outline 2px primary, offset 2px | glyph 불변 | `:focus-visible` | 확정 (Q-05) |
| disabled | Figma에 변형 없음 | 지속 | glyph 색 | color text-disabled | glyph 불변 | `:disabled` + 네이티브 속성 | 확정 (Q-07) |

- Focus 링이 감싸는 정확한 범위와 근거: Figma에는 focus specimen이 없음. 사전분석의 "extra layers"(Search의 Container 20×20, Redirect/Previous/Next의 Vector)는 SVG 원본 대조 결과 glyph 자신의 벡터 프레임(돋보기·화살표·체브론 경로와 일치, `surrounds the part=false`)이며 링이 아님. 구현 링은 버튼 박스(24×24) 주위 outline offset 2px — 키트 IconButton.css의 `:focus-visible` 관습을 학생이 선택(Q-05).
- Figma에 실제로 없는 상태·조합: hover, active(pressed), focus, disabled, selected, Size 변형 전부 없음. facts "Colors by state" 섹션 빈 값 = 상태간 색 차이 없음(상태 자체가 없음).
- 미조회/실패/잘린 응답과 필요한 추가 조회: Next SVG 본문만 facts에 없어 curl로 보완(성공). Figma 부모 캔버스 배경색은 facts에 기록되지 않음 → 미조회로 기록, stories 미리보기 배경은 키트 관습 `var(--color-bg)`(Icon.stories.tsx와 동일)로 고정하고 검증 시 glyph 색만 원본 대조.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| glyph stroke (6종 전체, 기본) | #222222 alpha 1, 변수 "Shade 02" | `--color-shade-02` | `--color-text` (역할 학생 선택) | `.ds-buttonicon { color: var(--color-text) }` + `stroke="currentColor"` → #222222 | 일치 | — |
| glyph stroke (disabled) | Figma 값 없음 | — | `--color-text-disabled` | `:disabled { color: var(--color-text-disabled) }` → #B0B0B0 | 키트 관습(IconButton:disabled) | 학생 선택 Q-07 |
| focus 링 | Figma 값 없음 | — | `--color-primary` + `--border-width-thick` | `:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px }` | 키트 관습(IconButton 기본 링) | 학생 선택 Q-05 |
| 버튼 배경 | fill 레이어 없음(투명) | — | 없음 | `background: transparent` | 일치(원본 투명) | — |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 6개 변형 모두 배경 fill 레이어 없음 → 부품 fill = 투명. 부모 캔버스 색은 facts 미기록(§5).
- 같은 값의 후보가 여러 개일 때 선택 근거: #222222 semantic 후보는 `--color-text`와 `--color-border-strong` 둘 다 shade-02. glyph는 foreground 아이콘 색 역할이고 채택 Icon(`.ds-icon--default`)·IconButton(`--ghost/--secondary` color)이 glyph 색에 `--color-text`를 쓰는 관습 확인 → `--color-text` 선택, 학생 확정(Q-02). border-strong은 border 역할로 유지.
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 신규 token 없음. 기존 semantic 3종(text, text-disabled, primary) + layout 2종(spacing, border-width-thick)으로 충분.
- 토큰 생성 경로·검증 계획: `pnpm ds:figma` 불필요(hook이 변수 "Shade 02"를 이미 읽었고 tokens.css primitive와 값 일치). 검증은 computed style #222222 대조(§10).

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| imgGroup (Profile) 389:7758 | facts SVG 본문, asset 1578f2fd… | viewBox 0 0 21.5 21.5, stroke #222222→currentColor, width 1.5, 회전 없음, 24박스 내 translate(1.25 1.25) | Type=Profile | 나머지 5종 | 확인 |
| imgGroup1 (Menu) 389:7763 | facts SVG 본문, asset 73af68d3… | viewBox 0 0 20 12.9286, 동일 stroke, translate(2 5.25) | Type=Menu | 나머지 | 확인 |
| imgContainer (Search) 414:2062 | facts SVG 본문, asset 56e1a2a6… | viewBox 0 0 20 20, 동일 stroke, translate(2 2) | Type=Search | 나머지 | 확인 |
| imgTypeRedirect (Redirect) | facts SVG 본문, asset 61067617… | viewBox 0 0 24 24, 동일 stroke, translate 없음 | Type=Redirect | 나머지 | 확인 |
| imgTypePrevious (Previous) | facts SVG 본문, asset ee31c5de… | viewBox 0 0 24 24, 동일 stroke, translate 없음 | Type=Previous | 나머지 | 확인 |
| imgTypeNext (Next) | curl 다운로드 SVG 본문, asset 8cdab286… | viewBox 0 0 24 24, 동일 stroke, translate 없음 | Type=Next | 나머지 | 확인 |

- 배치 근거: facts 변형 코드의 inset 퍼센트(8.33% = 2px, -3.75% = -0.75px, top 1/4 + bottom 27.38% + inset -6.56% 0 = y 5.25)를 24px 기준으로 환산. 경로 `d`·stroke-width는 원본 그대로, translate만 사용(스케일 없음).
- 구현 형태: 타입별 `<svg viewBox="0 0 24 24">` 하나 + 내부 `<g transform="translate(x y)">`에 원본 경로. CSS `.ds-buttonicon > svg { width:100%; height:100% }`, 버튼 박스 `calc(var(--spacing) * 6)` = 24px.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| `type` | Figma variant Type 6종 | `"profile"` 기본, 6값 union | 해당 glyph 렌더 | — | Q-01 |
| `label` (required) | 버튼 접근성 이름 필요 | 비어 있지 않은 string | `aria-label` + `title` 설정, glyph svg는 `aria-hidden` | — | Q-08 (Q-03 대체) |
| `onClick` 등 네이티브 button 속성 | `ButtonHTMLAttributes` 확장 | — | 네이티브 클릭 이벤트 전달 | Tab 포커스, Enter/Space 네이티브 활성화 | Q-01 |
| `disabled` | 네이티브 | boolean | 클릭/포커스 불가 + glyph 흐림 | 네이티브 | Q-07 |
| `ref`, `className` | 키트 관습(IconButton) | — | forwardRef, 루트 class 병합 | — | 관습 |
| 루트 `data-testid="ds-buttonicon"` | work-card §4 | — | 검증 셀렉터 | — | 관습 |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 부품 형태·이름(사전분석 name check) | 새 부품 glyph-only / 새 부품 실버튼 / Icon 확장 | 새 부품 `ButtonIcon`, 실제 `<button>` (chosen in chat) | solved |
| Q-02 | stroke #222222의 semantic 역할 | `--color-text` / currentColor only / 새 token | `color: var(--color-text)` + currentColor (chosen in chat) | solved |
| Q-03 | 라벨 기본값(glyph-only 가정) | decorative 기본+선택 label / label 필수 | decorative 기본, 선택 label (chosen in chat) — Q-08로 대체 | solved |
| Q-04 | 아이콘 geometry 출처 | facts의 Figma SVG / 학생 my-assets SVG export | facts의 Figma SVG 원본 그대로 (chosen in chat) | solved |
| Q-05 | focus 링(Figma specimen 없음) | primary outline / border-strong outline / 브라우저 기본 | outline 2px `var(--color-primary)`, offset 2px (chosen in chat) | solved |
| Q-06 | hover/active 시각(Figma specimen 없음) | 없음 / IconButton ghost 피드백 | 시각 변화 없음 (chosen in chat) | solved |
| Q-07 | disabled 시각(Figma specimen 없음) | text-disabled 흐림 / 시각 변화 없음 | glyph를 `--color-text-disabled`로 흐림 (chosen in chat) | solved |
| Q-08 | 실버튼 확정 후 라벨 규칙 재확인 | label 필수+glyph aria-hidden / label 선택(이름 없음 허용) | label 필수, glyph 항상 aria-hidden (chosen in chat) | solved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | glyph stroke #222222, 배경 투명, 미리보기 배경 `--color-bg` | Storybook decorator + computed style | 스크린샷/computed 값 기록 |
| 모든 상태·크기 | 24×24 6종, hover/active 변화 없음, focus 링 2px primary, disabled #B0B0B0 | `ai:verify` render + Playwright 실제 Tab/포인터 | play 통과 로그 |
| 아이콘과 노출 조건 | 타입별 glyph 경로·배치(§7 translate) 일치 | DOM svg path `d` 대조 + 스크린샷 | 대조 결과 |
| 클릭 기능 | `onClick` 1회 호출 | story play `fn()` + `userEvent.click` | play assertion |
| disabled / Tab / Focus | disabled 클릭 0회, Tab 포커스 시 링 | play `userEvent.tab()`/click | play assertion |
| Nested parts identity | 없음(glyph 내장) | DOM 확인 | `ai:verify` |
| 공통 규칙 및 기존 사용처 | 토큰 semantic만, 클래스 `ds-buttonicon*`, 회귀 없음 | `pnpm ai:check ButtonIcon`, `pnpm ai:verify ButtonIcon`, `pnpm typecheck`, `pnpm ds:guard` | 명령 출력 |

- 필수 명령: `pnpm ai:check ButtonIcon`, `pnpm ai:verify ButtonIcon`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01~Q-08 답변 반영됨.
- 승인한 revision: (없음)
- 구현 전에 남은 조건: 학생이 revision 1 승인 선택.
