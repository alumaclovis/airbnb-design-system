---
kind: component
component: Chip
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/oivjXlQ6M8atCUHL4VLWw7/testing-Airbnb-UI-Kit--Community---Copy-?node-id=422-10540
facts_complete: true
open_questions: 0
---

# 컴포넌트 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma "Chips" 프레임(node 422:10540)을 새 부품 `Chip`으로 구현 (사용자 메시지: "Implement this design from Figma." + 링크)
- 읽은 공통 규칙: `docs/ai/work-card.md` v1 (§§0–7); 카드가 인용하는 `docs/ai-component-workflow.md` v1.0, `docs/ai-design-system-spec.md` v1.1 (원본 미열람 — 카드 §7에 따라 카드/버전/섹션 ID 기록)
- Figma 파일·노드·조회 시점·캐시 여부: 파일 oivjXlQ6M8atCUHL4VLWw7, part node 422:10540 ("Chips", 78×40). 프롬프트 훅이 이번 메시지에서 사전 읽기 완료(2026-12-16), facts 파일 `node_modules/.cache/ds-figma/facts-oivjXlQ6M8atCUHL4VLWw7-422-10540.md` 사용. `ctx-*.json`/`.ds/*.json`/다른 부품 계획 미열람.
- 대상 코드·토큰 기준 버전: `src/tokens/tokens.css` (학생 Figma / source 339cb002a1c38c25); 기존 부품 `src/components/` (Tag = starter baseline, components.baseline.json:533)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma에 상태 1개(base)만 존재(사전 분석 "Variants in Figma": 422:10540 하나). 라벨 텍스트 "Motel" = 카테고리 이름 형태 | 화면에 카테고리 이름을 보여주는 정적 라벨(표시 전용) | confirmed — "Static label" (Q-02, chosen in chat) |
| 누를 수 있는 영역 | base 코드에 버튼/링크/이벤트 요소 없음(facts 파일 base variant code: div + p 하나) | 누를 수 있는 영역 없음 — 클릭 불가 | confirmed (Q-02, chosen in chat) |
| 클릭/선택/열림 동작 | Figma에 hover/pressed/selected 변형 없음(사전 분석 변형 목록 = base 1개) | 클릭/선택 동작 없음 — 콜백 prop 없음 | confirmed (Q-02, chosen in chat) |
| 키보드·포커스 범위 | 정적 라벨(위 확정) + 내부에 포커스 가능 요소 없음 | Tab 정지 없음, 포커스 링 없음, ARIA 불필요(텍스트 콘텐츠로 읽힘) | confirmed (Q-02에 포함, chosen in chat) |
| disabled 동작 | Figma에 disabled 상태 없음(변형 목록 확인) | disabled prop 없음(정적 라벨이라 비활성 개념 없음) | confirmed (Q-02에 포함, chosen in chat) |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트 / 공개 import / 사용처: `Tag`(starter baseline)가 가장 가까운 역할("Category or filter label", src/components/Tag/Tag.tsx). 공개 import: 기존 코드에 Tag import 존재(사용처 변경 없음 — Tag는 수정하지 않음).
- 기존 props·stories에서 확인한 지원 범위: Tag = tone(neutral/info/success/warning/danger)·size(sm/md)·dismissible·icon·onDismiss. Tag neutral의 시각: min-height 24px, font-weight 500(medium), 배경 --color-surface-raised, 테두리 --color-border-strong(#222222) (Tag.css).
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma "Chips"(422:10540)는 높이 40px, 14px Regular(400), 테두리 #DDDDDD(--color-border), 패딩 20/10px로 Tag의 어떤 tone/size 변형과도 시각이 일치하지 않는다(Tag neutral은 #222222 테두리·24px·weight 500). Tag를 고치면 starter 원본/사용처가 바뀌므로, 새 부품 `Chip`을 만든다.
- 변경할 파일: `src/components/Chip/Chip.tsx`, `src/components/Chip/Chip.css`, `src/components/Chip/Chip.stories.tsx` (신규 3개; 기존 파일 수정 없음)
- 승인된 변경에서 영향받는 기존 사용처: 없음 (새 파일만 추가)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| (없음) | — | — | — | none — 라벨은 루트 안의 일반 텍스트 요소로 직접 렌더 (kit import 없음) | confirmed |

- Confirmed absence of nested instances and evidence: facts 파일의 base variant code(422:10540)는 div(Chips) + p(텍스트 레이어 I422:10540;169:1567) 두 노드뿐이고 SVG/인스턴스 없음. 사전 분석 "SVGs found in each state": 422:10540 = no SVG found. 사전 분석 "Source assets read": 없음. 텍스트 레이어는 kit의 Text 부품 인스턴스가 아니므로(원본 컴포넌트 이름 매칭 없음) import 없이 자체 렌더한다.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 422:10540 · Chips · base (78×40, 유일 변형) | facts 파일 "Variants": read · base (code) — 훅 사전 읽기 2026-12-16 | 없음 (정적 라벨, 이벤트 없음) | 부품 전체 (루트 + 라벨) | — (이 상태가 기본 상태) | 없음 (base 코드에 SVG 없음) | `<Chip>{label}</Chip>` → `.ds-chip` 루트 + 라벨 텍스트 | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: 포커스 링 없음 — 정적 라벨이라 포커스 가능 요소가 없다(Q-02 확정; base 코드에 interactive 요소 없음).
- Figma에 실제로 없는 상태·조합: hover, active/pressed, focus, selected, disabled, 다른 size 변형 — 사전 분석 변형 목록에 422:10540 하나만 있으므로 CSS에 해당 규칙을 만들지 않는다.
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음 — 유일 변형이 "details read"로 완전 읽힘.

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| 루트 배경 · base | #FFFFFF 불투명 (Shade 01; base 코드 `bg-white`) | --color-shade-01 | --color-surface-raised / 페이지 배경 위에 올라간 부품 fill | rgb(255, 255, 255) | 일치 (값·역할 모두) | 없음 — Q-03에서 사용자 확정; 동일 값 후보 --color-bg는 역할이 페이지 캔버스라 배제, starter Tag의 pill 배경도 surface-raised 사용(선례) |
| 루트 테두리 색 · base | #DDDDDD 불투명 (Neutral 03; 사전 분석 semantic 후보 명시) | --color-neutral-03 | --color-border / 일반 테두리 | rgb(221, 221, 221) | 일치 (값·역할 모두) | 없음 — 사전 분석이 동일 값·역할 후보로 --color-border 제시 |
| 라벨 텍스트 색 · base | #222222 불투명 (Shade 02; 사전 분석 semantic 후보 2개) | --color-shade-02 | --color-text / 본문 텍스트 | rgb(34, 34, 34) | 일치 (값·역할 모두) | 없음 — 동일 값 후보 --color-border-strong은 역할이 강한 테두리라 배제(역할 개별 확인), 이 요소는 텍스트 |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 칩 fill은 자체 불투명 흰색(base 코드 `bg-white`, alpha 없음). 부모 캔버스는 프레임에 포함되지 않아 별도; Storybook 스토리는 기본 캔버스에서 렌더하고, 흰 배경 위에서도 #DDDDDD 테두리로 형태가 구분된다(스토리 미리보기 배경을 인위적으로 바꾸지 않음).
- 같은 값의 후보가 여러 개일 때 선택 근거: #222222 → --color-text(요소 역할 = 텍스트); #FFFFFF → --color-surface-raised(요소 역할 = 부품 fill, Q-03 확정, Tag 선례). #DDDDDD → --color-border(유일 후보이자 역할 일치).
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 신규 토큰 없음 — 색·타이포·레이아웃 모두 기존 토큰으로 매핑된다.
- 토큰 생성 경로·검증 계획: 해당 없음(신규 토큰 없음). 비색 매핑(기존 layout/typography 토큰): 테두리 두께 1px → --border-width-thin; 모서리 50px(높이 40px에서 pill) → --radius-full(9999px, 렌더 동일 — Tag 선례); 패딩 좌우 20px → calc(var(--spacing) * 5), 위아래 10px → calc(var(--spacing) * 2.5); 텍스트 스타일 "Body Copy/14pt Regular" → --font-type-body-copy-14pt-regular / --text-type-body-copy-14pt-regular(14px) / --font-weight-type-body-copy-14pt-regular(400) / --tracking-type-body-copy-14pt-regular(0px); line-height: normal — 텍스트 스타일은 lineHeight 100을 보고하지만 Figma base 코드가 leading-normal을 쓰고, 실측 높이 40px = 패딩 10+10 + 텍스트 20px은 normal일 때만 맞음(ListingCard.css와 동일한 판단 근거).

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| (없음) | — | — | — | base(422:10540) 포함 모든 상태에 아이콘 없음 | confirmed |

- 근거: facts 파일 "SVGs found in each state": 422:10540 = no SVG found; base variant code에 img/svg/vector 노드 없음(텍스트 p 하나). "Source assets read": 없음.

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| children (라벨 텍스트) | base 코드의 텍스트 "Motel"(facts 파일) | ReactNode, 필수(기본값 없음) | 루트 안에 라벨로 렌더 | 키보드/disabled 없음(정적) | confirmed (Q-02, chosen in chat) |
| className (전달만) | kit 관습(Tag 등 HTMLAttributes 확장) | string, 선택 | 루트 클래스 뒤에 붙여 전달(레이아웃용) | 해당 없음 | confirmed (Q-02의 정적 범위 내) |
| 이벤트 없음 | Q-02 확정: 정적 라벨, Figma에 이벤트 상태 없음 | — | onClick 등 콜백 prop 없음 | Tab 정지 없음, 포커스 링 없음 | confirmed (Q-02, chosen in chat) |

- 루트 요소: `<span>` (인라인 pill, 정적 라벨 — button/a 아님), 클래스 `ds-chip`, `data-testid="ds-chip"`. 나머지 span 속성은 HTMLAttributes로 전달(rest props).

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | 부품 이름 — 노드가 Component Set/Component가 아니라 이름 미정(사전 분석 "Name check") | "Chip"(kit 단수 관습: Button, Tag, Badge, ListingCard) / "Chips"(Figma 레이어명 그대로) — 파일·클래스·testid 이름이 따라 바뀜 | Q: What should this part be called? → A: Chip (chosen in chat) | resolved |
| Q-02 | 역할·클릭·키보드 — 그림만으로 결정 금지(사전 분석); Figma에 상태 1개뿐 | "Static label"(표시 전용, 클릭·포커스 불가 — Figma 단일 상태와 일치) / "Clickable filter button"(real <button>+onClick, 시각은 단일 상태 유지) | Q: What is its role? → A: Static label (chosen in chat) | resolved |
| Q-03 | 배경 토큰 역할 — #FFFFFF 동일 값 후보 2개(--color-surface-raised / --color-bg) | "--color-surface-raised"(부품 fill 역할, Tag 선례) / "--color-bg"(페이지 캔버스 역할) | Q: Which role fits the chip background? → A: --color-surface-raised (chosen in chat) | resolved |

답을 받으면 사실·상태·토큰·API 표도 함께 갱신한다. 모든 필요한 질문이 해결된 경우에만 `open_questions: 0`을 기록한다. → 세 답 모두 §2·§5·§6·§8 표에 반영 완료. open_questions: 0.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| 기본 상태와 캔버스 배경 | 높이 40px(내용 기준), pill 형태, 배경 rgb(255,255,255), 테두리 1px rgb(221,221,221), 패딩 20/10px, 텍스트 14px/400 rgb(34,34,34), line-height normal; 기본 캔버스에서 테두리로 구분됨 | 실제 iframe 렌더 + computed style + 스크린샷 (원본 치수·복사본 기준) | (구현 후 기록) |
| 모든 상태·크기 | 상태·크기는 base 1개뿐(§5) — 그 하나만 렌더, 없는 상태 이야기 만들기 금지 | 스토리 1개(기본) 렌더 확인 | (구현 후 기록) |
| 아이콘과 노출 조건 | 아이콘 없음 — DOM에 svg/img 없어야 함(§7) | DOM 검사 | (구현 후 기록) |
| 클릭·입력·선택 등 기능 | 기능 없음(정적 라벨) — 라벨 텍스트가 그대로 렌더되는지만 확인 | 스토리 렌더 + 텍스트 내용 확인 | (구현 후 기록) |
| disabled / Tab / Focus | Tab 정지 없음(포커스 가능 요소 0개) | 실제 키보드 Tab으로 포커스 안 멈추는 것 확인(play) | (구현 후 기록) |
| Nested parts identity | 해당 없음 — nested kit part 없음(§4 confirmed absence) | N/A (검증 대상 없음) | N/A |
| Nested part → composite callback | 해당 없음 — nested kit part 없음(§4 confirmed absence) | N/A (검증 대상 없음) | N/A |
| 공통 규칙 및 기존 사용처 | 토큰 규칙(G1 등) 통과, 기존 파일 수정 없음 | `pnpm ai:check Chip`, `pnpm ai:verify Chip`, `pnpm typecheck`, `pnpm ds:guard` | (구현 후 기록) |

필수 명령: `pnpm ai:check Chip`, `pnpm ai:verify Chip`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정: Q-01 이름 Chip / Q-02 정적 라벨 / Q-03 배경 --color-surface-raised (모두 chosen in chat)
- 승인한 revision: (대기 중 — revision 1)
- 구현 전에 남은 조건: 사용자가 채팅에서 "Approve revision 1" 선택 → AI가 `status: approved` 한 줄만 수정
