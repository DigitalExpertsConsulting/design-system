# Changelog

All notable changes to the DEX Consulting Design System.
버전 규칙: **major** = 컴포넌트 API·토큰 삭제 등 파괴적 변경 · **minor** = 컴포넌트/템플릿/토큰 추가 · **patch** = 버그·문서 수정.

## [1.4.0] — 2026-12-02

대시보드 고도화: 차트 색 체계 분리, 위젯 컴포넌트.

> **시각 변경 주의** — 이 버전부터 차트 색이 달라집니다. 코드 수정은 필요 없지만 `--chart-1`~`--chart-8`을 쓰는 모든 차트의 색이 바뀝니다.
> 기존 색을 유지해야 하는 프로젝트는 `1.3.3`에 버전을 고정하세요 (`npm i @digitalexpertsconsulting/design-system@1.3.3` 또는 서브모듈 태그 `v1.3.3`).

- **차트 색 토큰 분리 (시각 변경)** — `--chart-1`~`--chart-8`이 브랜드·액센트 램프 참조에서 차트 전용 값으로 바뀌었습니다. 기존 차트의 색이 달라집니다.
  `--chart-neutral`(비교 기간), `--chart-accent`(차트당 강조 1회), `--chart-seq-1`~`7`(순차), `--chart-div-1`~`7`(양방향) 추가.
- **컴포넌트 3종 추가** — `LineChart`(추이, 마지막 값 강조, 목표선, 비교 기간 점선), `Widget`(대시보드 위젯 컨테이너, 상태 5종), `DashboardGrid`(12컬럼, 컨테이너 폭 기준 재배치).
- **BarChart · StatCard** — 브랜드 틴트 대신 차트 토큰 사용 (브랜드 램프를 바꾸는 테마에서 차트가 브랜드 색으로 물드는 문제 수정). BarChart `tone`의 purple/teal/orange 색 값이 바뀝니다.
- **Gantt** — 이름 있는 `tone`(purple·teal·orange·pink·success)은 차트 순번 대신 해당 색 램프를 직접 참조합니다. 이 톤들의 색은 이전과 같습니다.
- **가이드 갱신** — `preview/colors-chart.html`을 새 차트 토큰 기준으로 재작성, `SKILL.md`에 차트 색 규칙 추가, README에 고객사 테마 작성 규칙 추가.
- **도구** — `scripts/build-bundle.js`(소스에서 번들 재생성, CI에서 일치 검사), `scripts/import-from-design.js`(디자인 워크스페이스 변경 가져오기, 저장소에서 고친 결함은 덮어쓰지 않음). 사용법은 CONTRIBUTING.md.
- **templates/dashboard 재작성** — 하드코딩 색 제거, 토큰·12컬럼·여백 규칙 기준. 글자 크기 12/14/16/24.
- **문서** — `preview/dashboard-layout.html`(여백·격자 가이드).

## [1.3.3] — 2026-08-13

회귀 방지 장치 + 엔트리에 섞여 들어간 비(非)컴포넌트 코드 제거.

- **npm 엔트리에서 `tailwind.preset.cjs` 제외 (버그)** — 디자인 도구가 저장소 루트 파일까지 번들에 인라인해,
  CJS(`module.exports`)가 ESM 엔트리 안에서 평가되며 로드 시 `module is not defined` 오류가 기록되고 있었습니다.
  preset은 `exports["./tailwind.preset.cjs"]`로 이미 원본 그대로 배포되므로 엔트리에서 제거.
  `scripts/build-entries.js`가 이제 `components/`·`slides/` 외 소스를 자동 제외합니다
- **`scripts/check-contracts.mjs` 신규 + CI(`.github/workflows/ci.yml`)** — 외부 라이브러리 없이
  ① 포커스 강탈 패턴 ② raw hex ③ Modal·Drawer·Card·AppShell 내부 스크롤 규약 ④ Table 가로 스크롤
  ⑤ 번들 로드 오류를 검사. 엔트리가 번들과 동기화됐는지도 확인. `npm run check`
  → **디자인 도구 zip 병합으로 과거 수정이 되돌아가면 CI에서 즉시 실패합니다**

## [1.3.2] — 2026-08-13

63종 전수 점검에서 발견된 나머지 스크롤 결함 수정. **기존 사용법은 그대로 동작합니다.**

- **Modal 긴 내용 잘림 수정 (기능 버그)** — 패널에 `maxHeight`가 없고 본문에 스크롤이 없어, 내용이 뷰포트보다
  길면 위아래가 화면 밖으로 나가 **푸터 버튼까지 누를 수 없었습니다.** 패널 `maxHeight: 100%` + 본문
  `flex:1 / minHeight:0 / overflowY:auto`로 수정 (헤더·푸터 고정, 본문만 스크롤)
- **Table 가로 스크롤 컨테이너 추가** — `<table>`을 `overflow-x: auto` 래퍼로 감싸 컬럼이 많아도 바깥 레이아웃을
  밀지 않음. 신규 prop `minWidth`(지정 시 컬럼이 눌리는 대신 스크롤), `wrapperStyle`
- **Modal·Drawer에 `bodyStyle` prop** 추가 (Card와 API 일관성), Drawer 본문에 `minHeight: 0` 보강

전수 점검 결과 controlled/uncontrolled 병합(10종), 아이콘 버튼 aria-label, 전역 리스너 정리는 이상 없음.

## [1.3.1] — 2026-07-26

소비 프로젝트에서 보고된 레이아웃·포커스 결함 수정. **기존 사용법은 그대로 동작합니다(하위호환).**

- **Modal·Drawer 포커스 강탈 수정 (기능 버그)** — `onClose`가 이펙트 의존성에 있어, 인라인 화살표
  함수(`onClose={() => setOpen(false)}`)를 쓰면 리렌더마다 패널로 포커스가 되돌아가 **내부 입력창에
  타이핑이 불가능**했습니다. 포커스는 열릴 때 한 번만 주고, Escape 핸들러는 ref로 최신 콜백을 참조하도록 분리
- **Card**: 본문 래퍼에 `minHeight: 0` + `bodyStyle` prop 추가 — 카드 안에 스크롤 영역을 만들 수 있음
  (`bodyStyle={{ overflow: 'auto' }}`)
- **AppShell**: `<main>`에 `minHeight: 0`·`minWidth: 0` 추가로 내부 overflow 동작. 신규 prop
  `fillViewport`(뷰포트 고정 + 내부 스크롤인 앱형 레이아웃, `100dvh`), `headerHeight`(기본 60 유지),
  `mainStyle`(main 스타일 덮어쓰기)

## [1.3.0] — 2026-07-26

거버넌스·컴플라이언스 화면 지원 + 가이드라인 카드 확충.

- Governance alias 토큰 21종 (`colors_and_type.css`) — 위험도(risk high/medium/low), SLA(overdue/duesoon/ontrack), 결정 상태(conditional·exempted·emergency·verify-pending·expired), diff(before/after/line). 전부 기존 원시 팔레트 별칭이라 파괴적 변경 없음
- Badge tone 5종 확장: `conditional` `exempted` `emergency` `verifyPending` `expired` (타입·번들 동기화)
- Guidelines 카드 8장 신규 (`preview/`) — 글로벌 헤더 · 목록→상세 · 빈 상태 · 로딩·지연 · 피드백 계층 · 선택·일괄 작업 · 폼 검증·레이아웃 · 키보드·단축키
- Product marks: DAOM (DEX AI OCR Manager) 로고 4종 (`assets/dex_DAOM*.svg`) + 카드 갱신

## [1.2.0] — 2026-07-19

`dex-ds` CLI (shadcn 방식 "복사해서 소유" 지원, 의존성 없음).

- `npx dex-ds add <이름 ...>` — 컴포넌트 소스+타입을 `src/components/dex/`로 복사, 전역 React 가정을 표준 `import React`로 자동 변환
- `npx dex-ds init` — 토큰 CSS·폰트 + Copilot instructions 원커맨드 셋업
- `npx dex-ds tokens` / `icons` / `list` — 토큰·폰트 복사, Fluent 아이콘 로컬 셋 복사(폐쇄망), 컴포넌트 목록
- 기존 파일은 기본 보호(`--force`로 덮어쓰기), 대상 경로는 `--dir`로 변경
- npm `bin: dex-ds` 등록, `copilot/` 패키지 동봉
- ImageViewer placeholder 패턴의 raw hex 2건을 navy 토큰으로 교체 — 이제 63종 전체 raw hex 0건

## [1.1.0] — 2026-07-19

바이브코딩(AI 빌더) 호환성 개선.

- 컴포넌트 63종 전부에 `'use client'` 배너 — Next.js App Router에서 즉시 사용 가능
- `.d.ts` 반환 타입 `JSX.Element` → `React.JSX.Element` (React 17/18/19 호환)
- `llms.txt` 추가 — AI 에이전트용 컴포넌트 63종 props + 핵심 규칙 요약 (패키지 동봉)
- `tailwind.preset.cjs` 추가 — 토큰을 Tailwind 팔레트로 노출 (`bg-brand-600` 등)
- npm `files`에 SKILL.md·_ds_manifest.json·llms.txt·tailwind.preset.cjs 포함, `sideEffects: ["*.css"]`
- README: 클라우드 AI 빌더(v0·Lovable·Bolt)에서는 복사 방식 사용 안내
- npm 엔트리(index.mjs/cjs/d.ts)에 `'use client'` 배너 — Next.js·Vite 양쪽 호환
- `copilot/dex-design-system.instructions.md` — 소비 프로젝트 `.github/instructions/`에 복사하는 Copilot 규칙 템플릿
- Fluent 아이콘 128종 로컬 동봉(`assets/icons/`, MIT) + `window.DEX_FLUENT_BASE`로 아이콘 소스 전환 가능 (폐쇄망/CSP 대응)
- 시스템 전체 미리보기를 `docs/preview.html`로 정리

## [1.0.0] — 2026-07-19

첫 표준 릴리스.

- 컴포넌트 63종 (`components/`) — 각 `<Name>.jsx` + `<Name>.d.ts` + 데모 카드
- 페이지 템플릿 16종 (`templates/`) — Login · Dashboard · List+Detail · Members · Settings · Form Wizard · Report · Kanban · Import Wizard · Bulk Data · Data Grid · Search+Filter · Mobile · Widget Editor · Audit Log · Landing
- 디자인 토큰 258개 (`colors_and_type.css`) — Primitive/Semantic/Component 3계층, 다크 테마 스코프 포함
- 가이드라인 카드 17종 — Do/Don't(폼·테이블·액션) · Inline edit 상태 머신 · 테이블 정의 규칙 · 차트 선택 · 컴포넌트 설정기 규칙 · 감사 로그 규칙 등
- 16:9 피치덱 템플릿 (`slides/`)
