# DEX Consulting Design System

A design system for **DEX Consulting (덱스컨설팅 주식회사)**, a Microsoft Solutions Partner specializing in Azure AI, Power Platform, and Copilot Studio. This system encodes a **bright, light SaaS visual identity** (white canvases, vivid brand blue, colorful supporting accents — in the spirit of modern work-OS/CRM products) with a professional Korean tech-consulting tone, and reusable UI components for web services, app services, marketing, and presentation surfaces.

---

## Company Context

**DEX Consulting** is a Seoul-based enterprise AI and digital transformation consultancy. They are certified across three Microsoft Solutions Partner pillars: **Data & AI**, **Infrastructure**, and **Digital App Innovation** — a credential they lead with on their homepage.

### Products & Solutions

DEX positions itself around two layers:

**1. DEX AI Solutions** — proprietary generative-AI products built on top of Microsoft technology:

| Solution | Korean tagline (translated) |
|---|---|
| **DIAGPT** | A custom enterprise generative-AI chatbot trained on internal company data |
| **DADAM** | Next-gen AI meeting-minute solution optimized for global meeting environments |
| **DARUDA** | Side-by-side document comparison preserving original layouts |

**2. DEX Services** — consulting & implementation around the Microsoft stack:

- Microsoft Dynamics 365 (Sales / Marketing / Service)
- Copilot Studio (workflow chatbots)
- Power Automate (process automation)
- Power Apps (low-code business apps)
- Power BI (analytics & visualization)
- Power Pages (enterprise web)
- Microsoft Fabric (unified AI data platform)
- Corporate Education (citizen-developer training on M365 + Power Platform)

### Audience & Positioning

The audience is **Korean enterprise IT decision-makers**: CIOs, IT directors, digital transformation leads, and business-unit owners evaluating AI/Power Platform adoption. The brand voice is **trustworthy, technically credible, and conservative-but-modern** — closer to a Big-4 consulting tone than a startup.

### Sources

- **Company website:** https://www.dexconsulting.net/  *(primary visual + content reference for this system)*
- **YouTube:** https://www.youtube.com/channel/UClJJvS4yi2TKfefTH95P3uQ
- **LinkedIn:** https://www.linkedin.com/company/dongaexperts/
- **Naver Blog:** https://blog.naver.com/dex_ai
- **Headquarters:** 서울 종로구 경희궁길 28, 4층 (Donggwarami Foundation Building)

> ℹ Official product/logo assets now in `assets/`: DEX logos, DIAGPT/DADAM/DARUDA marks (user-attached originals), plus `ms_Microsoft.svg`, `ms_Azure.svg`, `ms_PowerBI.svg`, `ms_Dynamics365.svg` and the Power Platform set. UI icons load from Fluent UI System Icons at runtime (기본 CDN); 자주 쓰는 128종은 `assets/icons/`에 로컬 동봉 — 폐쇄망은 `window.DEX_FLUENT_BASE`로 전환.

---

## Design Principles

Rules for making decisions, not slogans. When two options both "look fine," these decide:

1. **명확성 우선 (Clarity first).** One primary action per screen — one primary Button, everything else secondary/tinted/ghost. If a screen needs two primary buttons, the screen is doing two jobs.
2. **접근성은 기본값 (Accessibility is the default).** 4.5:1 body contrast, visible focus ring, 44px touch targets, keyboard operability. These are pass/fail criteria, not enhancements.
3. **예측 가능한 인터랙션 (Predictable interaction).** Same shape → same behavior. Destructive actions are always danger-colored and always confirmed. Nothing important happens on hover alone.
4. **밀도보다 위계 (Hierarchy over density).** Max 3 emphasized metrics per screen. Adding data is easy; deciding what matters is the design work.
5. **브랜드 ↔ 사용성 균형 (Brand serves usability).** Brand blue marks *actions and state*, never body text or headings. Colorful accents categorize; they never compete with semantic status colors.
6. **반응형 기본 지원 (Responsive by default).** Components are validated at 640px first. Desktop is the expansion, not the baseline.

Practical test: "버튼 모서리 몇 px?"는 토큰이 답한다(--radius-sm). 원칙이 답할 질문은 "이 상황에서 강조 버튼을 쓸 것인가"다.

---

## Content Fundamentals

### Language

- **Primary: Korean (한국어).** All product copy, navigation, CTAs, and form labels are Korean.
- **English** appears for **brand names, product names, technology names, and section headers** (e.g. *Solutions*, *Services*, *Microsoft Dynamics 365*, *Copilot Studio*). This bilingual rhythm is a defining feature of the brand voice — keep proper nouns in English even inside Korean sentences.
- Section labels are typically a **single English word** (Home, Solutions, Services, Contents) with Korean sub-items underneath.

### Tone

- **Trustworthy and declarative.** Sentences end in `~합니다 / ~입니다` polite-formal style, never casual `~해요` or banmal.
- **Credential-forward.** Copy leans on certifications and partnerships ("Microsoft 솔루션 파트너 인증을 획득하여 전문성을 입증하였습니다").
- **Outcome-oriented.** Product taglines describe a concrete benefit, not a feature ("쉽고 빠른 업무 자동화", "다양한 데이터 분석 및 시각화").
- **Concise.** Hero descriptions are one sentence. Product cards are one short phrase.
- **No jokes, no slang, no exclamation points** in product copy. CTAs are restrained ("DEX 문의하기", "제출하기").

### Casing & punctuation

- English headers and product names: **Title Case** ("About DEX", "Microsoft Fabric").
- Korean headers: no capitalization concept; treat them with consistent weight and size.
- No emoji in product/marketing surfaces. The site uses **unicode dingbats sparingly** in the footer (`☎` for phone, `🖷` for fax) — keep this restrained, footer-only usage.
- Periods are usually omitted from short Korean taglines and bullets; full sentences in body copy use `.` (period) not `。` (Asian full-stop).

### Voice — "we" vs "you"

- The brand refers to itself as **DEX Consulting / 덱스컨설팅** in third person on marketing pages, switching to **저희 / 당사** ("we") only in formal contact and policy text.
- Customers are addressed politely: **귀하** in legal/policy, **고객** ("customer") in product copy. Never `너` or casual `you`.
- Imperative CTAs are softened: "아이콘을 클릭하시면 해당 서비스 페이지로 이동합니다" (rather than "Click here").

### Examples lifted from the site

> "내부 데이터로 학습된 DEX Custom 생성형 AI ChatBot" — DIAGPT one-liner
> "글로벌 회의 환경에 최적화된 차세대 AI 회의록 솔루션" — DADAM one-liner
> "Microsoft Azure Data&AI, Infrastructure, Digital App Innovation 핵심 3개 영역의 Solutions Partner 인증을 획득하여 전문성을 입증하였습니다." — full credential sentence
> "아래 양식을 제출해 주시면, 확인 후 빠른 시간 내 답변 드리겠습니다." — contact form intro

### Content writing rules

- **버튼 문구**: 구체적 행동 동사로 — "초대 보내기" (O) / "확인" (X). 파괴적 액션은 대상 명시("프로젝트 삭제").
- **오류 메시지**: 원인 + 해결책 각 한 문장. "파일이 10MB를 초과합니다. 압축 후 다시 시도해 주세요." 사용자 탓 화법 금지.
- **날짜·숫자**: 날짜 `2026.07.19(일)`, 시간 24h `14:00`, 숫자는 천 단위 콤마 + `tabular-nums`, 통화 "1,200만 원".
- **빈 상태**: "없음"으로 끝내지 않는다 — 다음 행동 한 문장 + CTA 1개 (EmptyState 컴포넌트).
- **확인·경고**: 되돌릴 수 없는 작업만 모달 확인. 제목=행동, 본문=결과, 확인 버튼=행동 반복("삭제하기").

---

## Visual Foundations

### Color philosophy

- **Bright brand blue is the primary** (`--brand-600` `#1F6FEB`) — Microsoft-aligned, vivid, friendly. Used for primary buttons, active nav, links, focus rings, key accents. Headlines are near-black (`--neutral-900`), not blue.
- **White is the canvas.** Product surfaces are white cards on `--neutral-50`/white; marketing sections alternate white with `--brand-50` (`#F0F6FF`) tints. No dark sections — the footer is light too.
- **Content palette (12 hues)** — brand, indigo `#6172F3`, purple `#7A5AF8`, pink `#EE46BC`, orange `#FB6514`, gold `#EAAA08`, lime `#66C61C`, green `#12B76A`, teal `#06AED4`, sky `#0BA5EC` (+ warning/danger, 상태 전용) — for tags, chart series, avatars, and category coding. Each hue ships 700(text-on-tint) / 600(base) / 100(tint), tuned to the brand blue's chroma/lightness band. Never as primary button colors. Chart order: `--chart-1`…`--chart-8`.
- **Legacy ink navy** (`--navy-800` `#0E2A57`) is retained for heritage/print surfaces and deep text, but is no longer the primary.
- **Neutrals are cool gray**, biased slightly toward blue.
- Imagery is **bright, airy, professional** — light backgrounds, cool-toned technology/collaboration photography.

- **Chart series** use `--chart-1`…`--chart-6` in order (blue → purple → teal → orange → pink → green).
- **Dark theme**: apply `data-theme="dark"` — semantic tokens swap; components must reference semantic tokens only.

See `colors_and_type.css` for tokens.

### Type

- **Korean: Pretendard** (variable weight 400/500/600/700).
- **English: Pretendard** also handles Latin glyphs — single-family stack keeps Korean and English visually aligned.
- **Numerics: tabular** for data tables and metrics; default elsewhere.
- Display sizes are **bold (700)**, body is **regular (400)**, button labels are **medium (500)**, micro-labels are **semibold (600)** uppercase.
- Generous line-height for Korean: 1.55–1.65 for body, 1.25 for display.

### Spacing

- **8 px base grid.** Tokens: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96.
- Section vertical padding on marketing site: 96–120 px desktop, 56–72 px mobile.
- Card padding: 24 px (compact) / 32 px (spacious).

### Borders & corners

- **Radius scale: 6 / 10 / 14 / 20 / 28 px.** 10 px is the default for buttons & inputs; 14–20 px for cards & panels; 28 px reserved for hero containers. Rounded = friendly.
- Borders are **1 px hairline** in `#E4E8EF` (border-default) or `#D6DCE6` (border-strong). Never use 2 px borders.

### Shadows & elevation

- Five-level shadow system. All shadows are **soft, wide, and blue-tinted** (`rgba(16,63,145,…)`, never pure black, never harsh).
  - `--shadow-sm`: resting cards / subtle hover lift.
  - `--shadow-md`: floating panels, dropdowns.
  - `--shadow-lg` / `--shadow-xl`: modals, spotlight surfaces.
- Marketing surfaces lean on shadows over borders; product (admin) surfaces lean on borders over shadows.

### Backgrounds & imagery

- **Gradients are allowed in two places only:** hero backgrounds (`--gradient-hero`: white → `#F0F6FF`) and CTA buttons (`--gradient-cta`: blue → purple). All other surfaces stay flat white.
- **Full-bleed photography** is used in the marketing hero — cool, blue-cast, depicting collaboration / abstract data / modern offices.
- **No hand-drawn illustrations.** The brand now reads "friendly enterprise SaaS" — bright and approachable, but still credible and restrained.
- **Repeating textures: none.** Surfaces are flat.

### Iconography

See [ICONOGRAPHY](#iconography) section below.

### Animation

- **Subtle and restrained.** Hover transitions are 150–200 ms `cubic-bezier(0.4, 0, 0.2, 1)`.
- Cards lift `translateY(-2px)` and gain `--shadow-md` on hover.
- Buttons darken `~6%` on hover, scale `0.98` on press.
- Page transitions: simple fade-in + 12 px upward translate, 240 ms.
- **No bounces, no spring physics, no parallax.** This is a consulting brand — calm motion only.

### Hover & press states

- **Primary button hover:** background darkens from `#1F6FEB` → `#145AD0`.
- **Secondary button hover:** background fills with `#F0F6FF`.
- **Link hover:** underline appears (no color change).
- **Press:** 1 % brightness drop and `scale(0.98)` (98%).

### Transparency & blur

- Header on marketing site uses `backdrop-filter: blur(12px)` over `rgba(255,255,255,0.85)` when scrolled.
- Modal scrims: `rgba(16, 63, 145, 0.35)` (blue-tinted, not pure black).

### Layout

- **Container max-width: 1200 px** for marketing, **1440 px** for admin.
- 12-column grid, 24 px gutters.
- **Sticky header** (64 px desktop, 56 px mobile).
- Content is comfortably **center-aligned** — no edge-to-edge density. White space is part of the credibility signal.

### Cards

- White surface, 1 px `--border-default`, `--radius-md` (14 px), `--shadow-sm`.
- Hover: gain `--shadow-md`, lift 2 px.
- Product-icon cards: 80 × 80 px icon centered, 16 px gap, then the English product name (semibold), then the one-line Korean tagline.

---

## CRUD Patterns

How screens handle create / read / update / delete (see the "CRUD patterns" guideline card and the **List + Detail** template's mode tweak for the living reference):

- **Read is the default.** Records open as a read-only record home: KPI summary → related-items table → deliverables gallery → activity.
- **Create stays in context** — a Drawer over the list, ≤5 required fields, Toast on save.
- **Update is an explicit mode switch** on the same screen, with unsaved-changes warning; inline cell editing only for single table fields.
- **Delete lives farthest away** — danger zone inside edit mode, target named, confirm Modal, never one-click from a list row.

## Consuming this system (다른 프로젝트에서 가져다 쓰기)

새 프로젝트는 이 저장소를 **직접 수정하지 않고** 아래 방식으로 소비합니다:

1. **복사 시작 (기본)** — CLI로 자동화됨: `npx dex-ds add button card table` 하면 컴포넌트 소스(+타입)가 `src/components/dex/`로 복사되고 전역 React 가정이 표준 `import React`로 변환됩니다 (shadcn 방식 "복사해서 소유"). 토큰·폰트는 `npx dex-ds tokens`. 수동으로 하려면 `colors_and_type.css` + `fonts/` + 필요한 `components/<name>/` 복사, 페이지는 `templates/<slug>/`에서 시작.
2. **Git 서브모듈 / subtree** — 장기 프로젝트는 저장소를 서브모듈로 걸고 태그 버전에 고정 (`git submodule add … && git checkout v1.0.0`). 업그레이드는 태그 이동 + CHANGELOG 확인.
3. **npm 패키지 (GitHub Packages)** — `@digitalexpertsconsulting/design-system`. 설치:
   ```bash
   # 프로젝트 .npmrc 에 한 줄 (조직 공통, 커밋해도 되는 내용)
   @digitalexpertsconsulting:registry=https://npm.pkg.github.com
   npm install @digitalexpertsconsulting/design-system
   ```
   인증은 **[아래 "설치 인증" 절](#설치-인증-pat-발급-불필요)** 참고 — 대부분의 환경에서 PAT 발급이 필요 없습니다.
   사용 (peer dependency로 `react` >=17 필요):
   ```js
   import '@digitalexpertsconsulting/design-system/tokens.css';
   import { Button, Modal, Table } from '@digitalexpertsconsulting/design-system'; // ESM/CJS/SSR, Vite·Next.js 모두 지원
   ```
   빌드 도구 없는 정적 페이지는 `<script>`용 브라우저 번들 사용: `@digitalexpertsconsulting/design-system/bundle` (전역 `React` 로드 후 삽입, `window.DEXConsultingDesignSystem_019de4`에 노출). 개별 컴포넌트 소스가 필요하면 raw `.jsx` 딥임포트(`…/components/button/Button.jsx`)가 아니라 **`npx dex-ds add button`으로 복사해서 쓰세요(권장)** — Next.js·webpack 등 대부분의 기본 설정은 node_modules 안의 JSX를 트랜스파일하지 않아 딥임포트는 빌드가 깨집니다. 배포는 릴리스 시 `npm publish` (package.json에 GitHub Packages registry 설정됨). 번들 재생성 시 `npm run build`로 엔트리(index.mjs/cjs/d.ts)도 함께 재생성할 것.

   ⚠ **클라우드 AI 빌더(v0·Lovable·Bolt 등)에서는 npm 설치가 실패합니다** — GitHub Packages는 인증이 필요한데 샌드박스엔 자격증명이 없음. 그 환경에서는 **방식 1(복사)** 사용: `colors_and_type.css` + 필요한 `components/<name>/` 폴더를 프로젝트에 붙여넣고, AI에게는 `llms.txt` 내용을 프롬프트로 전달하세요. 사내 Cursor/Claude Code는 아래 인증만 하면 정상 설치됩니다.

### 설치 인증 (PAT 발급 불필요)

우선순위대로 시도하세요. **대부분 1번으로 끝나며, PAT는 최후 수단입니다.**

1. **개발자 로컬 — GitHub CLI 토큰 (권장)**
   ```bash
   gh auth refresh -s read:packages          # 최초 1회, 스코프만 추가
   npm config set //npm.pkg.github.com/:_authToken "$(gh auth token)"
   ```
   이미 쓰는 `gh` 로그인을 그대로 활용합니다. 토큰을 직접 만들거나 만료를 관리할 필요가 없고,
   자격증명이 파일에 평문으로 남지 않습니다. 조직에 SSO가 걸려도 gh 로그인에 따라갑니다.

2. **CI (GitHub Actions) — 소비 저장소가 `DigitalExpertsConsulting` 조직에 있을 때만 시크릿 불필요**
   ```yaml
   - uses: actions/setup-node@v4
     with: { node-version: 20, registry-url: https://npm.pkg.github.com }
   - run: npm ci
     env:
       NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}   # 자동 발급 토큰, 등록할 시크릿 없음
   ```
   사전 준비 1회: 패키지 페이지 → Package settings → **Manage Actions access** 에서 해당 저장소를 추가.

   ⚠ **소비 저장소가 개인 계정이나 다른 조직에 있으면 이 방법은 불가능합니다.** `GITHUB_TOKEN`은
   자기 저장소 범위의 권한만 가지며, Manage Actions access 목록에는 **같은 조직의 저장소만** 등록할 수
   있습니다. 이 경우 선택지는 셋뿐입니다:
   - (A) 소비 저장소를 `DigitalExpertsConsulting` 조직으로 이전 → 위 구성 그대로 시크릿 0개 (권장)
   - (B) **classic PAT**(`read:packages`)를 소비 저장소 시크릿에 등록 → `NODE_AUTH_TOKEN: ${{ secrets.DEX_PACKAGES_TOKEN }}`
   - (C) 레지스트리를 아예 쓰지 않기 — `npx dex-ds add …`로 컴포넌트를 복사해 커밋하면 CI에 인증 단계가 필요 없음

   ❗ **fine-grained PAT는 동작하지 않습니다.** GitHub Packages npm 레지스트리는 공식적으로
   personal access token **(classic)** 만 지원합니다. (B)를 택한다면 반드시 classic으로 발급하세요.

3. **gh CLI를 못 쓰는 환경 — git URL 설치 (npm 토큰 0개)**
   ```bash
   npm install github:DigitalExpertsConsulting/design-system#v1.3.0
   ```
   평소 `git clone` 하는 자격증명(SSH 키 등)을 그대로 사용합니다. 태그로 버전 고정도 가능합니다.

4. **위가 모두 불가할 때만 — classic PAT** (fine-grained PAT는 npm 레지스트리 미지원)
   GitHub → Settings → Developer settings → Personal access tokens (classic) → `read:packages`만 체크.
   발급한 토큰은 **프로젝트가 아니라 홈 디렉토리(`~/.npmrc`)** 에 두고, 프로젝트 `.npmrc`에는
   registry 한 줄만 남기세요. 토큰이 저장소에 커밋되면 유출입니다.

   > GitHub App 설치 토큰은 npm 레지스트리(`npm.pkg.github.com`)에서 지원되지 않습니다.
   > 자동화는 1·2번으로 해결하고, App 토큰을 쓰려 하지 마세요.

**AI 에이전트 지원 파일** (패키지 포함): `llms.txt`(컴포넌트 63종 props + 핵심 규칙 요약), `SKILL.md`, `_ds_manifest.json`, `tailwind.preset.cjs`(Tailwind 프로젝트에서 시스템 팔레트 강제 — `presets: [require('…/tailwind.preset.cjs')]`). 모든 컴포넌트는 `'use client'` 선언되어 Next.js App Router에서 바로 임포트 가능, 타입은 React 17/18/19 호환(`React.JSX.Element`).

공통 규칙: 소비 프로젝트에서 토큰 값을 덮어쓰지 말 것(테마는 `data-theme` 스코프로) · 컴포넌트 수정이 필요하면 fork가 아니라 이 저장소에 PR (CONTRIBUTING.md).

### GitHub Copilot 온보딩 (새 프로젝트 셋업 3파일)

바이브코딩(Copilot 에이전트)이 이 시스템을 따르게 하려면 새 프로젝트에서 이 세 가지만 하면 됩니다:

1. 인증 1회 — `gh auth refresh -s read:packages` 후
   `npm config set //npm.pkg.github.com/:_authToken "$(gh auth token)"` (자세히는 [설치 인증](#설치-인증-pat-발급-불필요))
   그리고 프로젝트 `.npmrc`에 `@digitalexpertsconsulting:registry=https://npm.pkg.github.com` 한 줄
2. `npm install @digitalexpertsconsulting/design-system`
3. `npx dex-ds init` — 토큰 CSS·폰트가 `src/styles/`로, Copilot instructions가 `.github/instructions/`로
   자동 셋업됩니다. 이후 Copilot이 규칙을 자동으로 읽고 토큰·컴포넌트·카피 규칙을 따릅니다.

CLI 명령 전체: `npx dex-ds <list|add|tokens|icons|init> [--dir=경로] [--force]`

### 폐쇄망/CSP 환경의 아이콘

Icon/IconButton은 기본적으로 Fluent 아이콘을 CDN(unpkg)에서 가져옵니다. 외부 CDN이 막힌 환경에서는:
패키지의 `assets/icons/`(자주 쓰는 128종 × regular/filled × 16/20/24 동봉, MIT)를 `public/icons/`로 복사하고
앱 시작 시 `window.DEX_FLUENT_BASE = '/icons/';`를 설정하면 로컬에서 로드됩니다. 동봉되지 않은 아이콘이 필요하면
`@fluentui/svg-icons` 패키지에서 같은 파일명 규칙(`{name}_{size}_{variant}.svg`)으로 추가 복사하면 됩니다.

## Iconography

DEX Consulting uses a **mixed icon system** anchored in Microsoft's product iconography:

1. **Microsoft product icons** — official multi-color SVGs for Dynamics 365, Power Apps, Power BI, Power Automate, Power Pages, Copilot Studio, Microsoft Fabric. **제품 설명·문서·데모에서 해당 Microsoft 제품을 지칭하는 용도로만 사용** — 변형·재착색 금지, 자사 제품 로고나 일반 UI 아이콘으로 사용 금지 (NOTICE.md 참조).
2. **DEX product marks** — three custom logos (`DIAGPT`, `DADAM`, `DARUDA`) styled as colored SVG glyphs with the product name underneath. Each has its own accent hue but shares a common geometric language.
3. **UI icons (navigation, forms, controls)** — standardized on **[Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons)** (Microsoft official; regular/filled, 16/20/24). Served per-icon from `@fluentui/svg-icons` via the `Icon` / `IconButton` components — names use Fluent naming (`search`, `calendar_ltr`, `checkmark_circle`). Being Microsoft's own set, it keeps product surfaces visually aligned with the Power Platform ecosystem.
4. **Footer dingbats** — `☎` (phone), `🖷` (fax), `|` (separator). Restrained unicode. No emoji elsewhere.
5. **No emoji** in product, marketing, or presentation surfaces.

`assets/` ships the official DEX logos (user-attached), DIAGPT/DADAM/DARUDA marks, the Microsoft Power Platform icon set, and `ms_Microsoft/Azure/PowerBI/Dynamics365.svg` from Microsoft's public icon collections.

---

## Token Architecture

Three layers (see the "Token architecture" card). Components and pages consume the **semantic** layer; primitives are internal; component tokens exist for skinning exceptions:

```
Primitive          Semantic                  Component
--brand-600   →    --color-bg-brand     →    --btn-primary-bg
--neutral-900 →    --color-fg-primary   →    (heading styles)
--radius-sm   →    (buttons & inputs)   →    --btn-radius
```

**API conventions** (모든 인터랙티브 컴포넌트 공통): controlled(`value`+`onChange`)와 uncontrolled(`defaultValue`)를 모두 지원 · 마지막 prop은 항상 `style` 패스스루 · 크기는 `size: 'sm'|'md'|'lg'` · 색상 변형은 `tone`(status/accent), 버튼류만 `variant` · 이벤트는 `on<Event>` 콜백. 설정만 바꿔 재사용하는 구조가 기본이다.

**Interaction-state tokens** (Vibe-inspired): `--color-bg-hover` / `--color-bg-selected(-hover)` / `--color-fg-selected` / `--color-fg-placeholder` / `--color-fg-icon` / `--color-bg-disabled` / `--color-backdrop` / `--disabled-opacity` — hover/선택/비활성은 항상 이 토큰으로. **Scales** (SLDS-inspired): z-index `--z-sticky/tooltip/dropdown/overlay/toast`, control heights `--control-height-sm/md/lg`, border widths `--border-width-1/2`. **Status darks**: `--success-700`/`--warning-700`/`--danger-700` + accent `*-700`s replace the hardcoded on-tint text hexes. **File-type colors**: `--file-pdf/excel/word/ppt/zip`.

Rules: never use a raw hex in UI code; never use a primitive where a semantic token exists. Dark mode (`data-theme="dark"`) and future per-service skins swap only the semantic layer.

## Layout & Responsive

- **Breakpoints**: `--bp-sm` 640 / `--bp-md` 768 / `--bp-lg` 1024 / `--bp-xl` 1280. Containers: marketing 1200px, app 1440px. 12-col grid, 24px gutters; page margins 16px mobile / 40px desktop.
- **Collapse rules** (see "Responsive patterns" card): 12→4 columns under 640; sidebar → bottom tabs or hamburger; tables → stacked card lists; touch targets ≥44px everywhere.

## Accessibility Standards

- **Contrast**: body text ≥4.5:1; large/bold text ≥3:1. Status is never color-alone (dot/icon + text).
- **Focus**: global `:focus-visible` ring (2px `--brand-500`, 2px offset) — never removed.
- **Keyboard**: everything operable via Tab/Enter/Esc; Modal/Drawer close on Esc and trap initial focus; Dropdown/Menu support arrow keys; icon-only buttons carry `aria-label`.
- **Motion**: durations 120/200/320ms, single easing `cubic-bezier(0.4,0,0.2,1)`; productive(120ms)=feedback, expressive(280ms)=entrances; honor `prefers-reduced-motion`.

## Web Components

Reusable React components for web/app services, compiled into the design-system bundle (`window.DEXConsultingDesignSystem_019de4`). Source lives in `components/<name>/`:

- **Button** — primary / gradient / secondary / tinted / ghost / danger, 3 sizes
- **Input** — label, helper, error, disabled states
- **Select** — native select with label
- **Toggle** — switch with label
- **Badge** — status pills + colorful tags (brand/success/warning/danger/purple/teal/pink/orange)
- **Card** — header, body, actions, footer container
- **Tabs** — underline tabs with counts
- **Table** — data table with aligned columns
- **Modal** — dialog with blue-tinted scrim and footer actions
- **Alert** — inline info/success/warning/danger notices
- **Avatar** — initials with rotating accent colors
- **Progress** — progress bar with tones and label
- **Checkbox** — checked / unchecked / disabled
- **Radio** — radio group, row & column
- **Textarea** — multiline input with helper & error
- **Tooltip** — hover hint, 4 positions
- **Dropdown** — menu with divider & danger items
- **Toast** — floating notifications with action
- **Pagination** — windowed pages with prev/next
- **Breadcrumb** — path navigation
- **Accordion** — expandable sections
- **Drawer** — side panel with footer actions
- **Container** — centered max-width wrapper (marketing 1200 / app 1440)
- **Stack** — flex with gap (row/column)
- **Grid** — fixed columns or auto-fit grid
- **PageHeader** — breadcrumb + title + actions + tabs
- **AppShell** — sidebar + header + content page frame
- **Chip** — dismissible colorful tags
- **Search** — search field with icon & clear
- **ButtonGroup** — segmented control
- **Steps** — multi-step wizard indicator
- **Skeleton** — loading placeholders
- **Loader** — spinner with label
- **EmptyState** — title + guidance + single CTA
- **AvatarGroup** — stacked members with overflow count
- **Menu** — list menu with headings, shortcuts, danger items
- **Slider** — range input with value & bounds
- **Combobox** — searchable select with filtering
- **DatePicker** — month calendar with today & selection
- **FormField** — label + required mark + validation wrapper
- **Icon** — Fluent UI System Icons (Microsoft 공식; regular/filled)
- **IconButton** — square icon actions (Fluent icons)
- **Path** — SLDS-inspired stage indicator (chevron path)
- **Tree** — 폴더 트리 (expand/select/count)
- **OrgChart** — 조직도 (hierarchy + connectors)
- **Timeline** — activity timeline (SLDS-inspired)
- **VerticalNav** — grouped sidebar navigation
- **SplitButton** — primary action + secondary menu
- **FileUpload** — dropzone + file list states
- **Gantt** — schedule bars, progress, today marker
- **StatCard** — KPI value, delta, sparkline
- **BarChart** — bars with target line
- **Donut** — donut chart on the --chart sequence
- **Calendar** — month view with event chips
- **VisualPicker** — card-style option picker (SLDS)
- **ProgressRing** — circular progress
- **NumberField** — numeric stepper
- **DuelingPicklist** — two-list assignment (SLDS)
- **WelcomeMat** — onboarding checklist modal (SLDS)
- **NotificationPanel** — bell panel with unread states
- **RelationMap** — 관계도 (좌→우 마인드맵 / radial)
- **FileViewer** — 문서 미리보기 모달 (페이지·줌·다운로드)
- **ImageViewer** — 이미지 라이트박스 (썸네일·방향키)

### Component spec standard

Every component (existing and future) is defined by, at minimum: **사용 목적 · 언제 쓰는지/쓰지 않는지**(see "Component usage" card) **· variants · sizes · states · 반응형 동작 · 키보드 동작 · 접근성 속성 · 콘텐츠 규칙 · 코드 API**(the `.d.ts` props interface).

**State checklist** — a component is incomplete if an applicable state is missing:
`Default · Hover · Active · Focus · Disabled · Loading · Error · Read-only · Selected`
(e.g. Button covers default/disabled/loading; Input covers default/focus/error/disabled; list rows cover selected.)

## File Index

```
.
├── README.md                  ← you are here
├── SKILL.md                   ← machine-readable skill manifest
├── colors_and_type.css        ← all design tokens (primitive/semantic/component) + base styles
├── thumbnail.html             ← homepage tile
├── assets/                    ← official logos, DEX product marks, MS product icons
├── fonts/                     ← Pretendard + JetBrains Mono webfonts
├── preview/                   ← foundation & guideline cards (Design System tab)
├── components/                ← 63 web-service React components
│   └── <name>/                  <Name>.jsx + <Name>.d.ts + <name>.html demo card
├── templates/                 ← 16 page starting points (Design Components) — 복사해서 시작하는 것은 전부 여기
│   ├── login/ dashboard/ settings/ list-detail/ members/ wizard/ report/
│   ├── kanban/ import-wizard/ bulk-data/ data-grid/ search-filter/ mobile/
│   └── widget-editor/ audit-log/ landing/
├── slides/                    ← 16:9 pitch-deck template (deck-stage)
├── docs/preview.html          ← 시스템 전체 미리보기 (브라우저로 바로 열기)
├── copilot/…instructions.md   ← 소비 프로젝트 .github/instructions/ 에 복사할 Copilot 규칙
├── llms.txt                   ← AI 에이전트용 요약 (npm 패키지 동봉)
├── tailwind.preset.cjs        ← Tailwind 프로젝트용 토큰 preset
├── index.mjs / index.cjs / index.d.ts  ← npm 엔트리 (scripts/build-entries.js 로 생성)
└── assets/icons/              ← Fluent UI 아이콘 로컬 셋 (폐쇄망용, MIT)
```

---

## Chart colors and themes

Added 2026-12-02 (v1.4.0).

- Chart colors are chart-only tokens, separate from the brand ramp, and the same in every theme: `--chart-1` to `--chart-7` for series, `--chart-8` for "Other" only.
- `--chart-neutral` is for comparison periods and previous-year values. `--chart-accent` marks the one point or bar a chart is about, once per chart.
- `--chart-seq-1` to `--chart-seq-7` is the sequential scale (light to dark). `--chart-div-1` to `--chart-div-7` is the diverging scale around a neutral midpoint.
- Light chart colors below 3:1 against the surface are allowed on condition that data labels are shown.
- `Gantt` named tones (`purple`, `teal`, `orange`, `pink`, `success`) keep their named hues and no longer follow the chart sequence.

### Customer brand themes

A customer theme is a `[data-theme="<id>"]` block that the consuming project loads after `colors_and_type.css`. Customer themes are not stored in this repository.

- Override the brand ramp `--brand-50` to `--brand-950` and, when needed, `--chart-accent`. Do not override `--chart-1` to `--chart-8`; chart series stay the same in every theme.
- If the brand color is red or does not reach 4.5:1 with white text, set `--btn-primary-bg` and `--focus-ring-color` to a neutral dark and make `--danger-600` darker, so the brand is not read as an error.
- Check text and background pairs at 4.5:1 before shipping a theme. Customer themes are light only.

## Dashboard layout and widgets

Added 2026-12-02. The visual guide is `preview/dashboard-layout.html`.

- Build dashboards from `DashboardGrid` and `Widget`. A widget takes a `size` (`kpi` 3 of 12 columns, `small` 4, `medium` 6, `large` 8, `full` 12); never set a width on it.
- Spacing uses tokens only: page margin `--grid-margin-desktop` (40px) and `--grid-margin-mobile` (16px), between sections `--space-6` (32px), between widgets `--grid-gutter` (24px), inside a widget `--space-5` (24px), title to body `--space-4` (16px), related items `--space-2` (8px), icon to text `--space-1` (4px).
- Padding inside a widget is never smaller than the gap between widgets.
- Dashboard text uses four sizes: 12, 14, 16 and 24px. Numbers are right-aligned with tabular figures; the unit and the period go in the widget subtitle.
- Every widget handles five states through `Widget` `state`: `ready`, `loading`, `empty`, `error`, `forbidden`.
- Trends use `LineChart`; comparison across items uses `BarChart`. Data labels are on by default, which is what makes light chart colors acceptable.
- `templates/dashboard/` is the reference page for these rules.

## Quick start (for designers using this system)

1. Import `colors_and_type.css` at the top of any HTML file.
2. Use semantic CSS variables (`--color-fg-primary`, `--text-h1`, etc.) rather than raw hex values.
3. Start every page from a `templates/` folder — `templates/landing/` for marketing pages, `templates/dashboard/`·`templates/data-grid/` etc. for product work. (구 UI kit은 템플릿으로 통합됨.)
4. Use `slides/` as a starting point for any pitch or sales deck.
5. Always lead Korean copy with English proper nouns in their original spelling — never transliterate "Power BI" as "파워 비아이".
