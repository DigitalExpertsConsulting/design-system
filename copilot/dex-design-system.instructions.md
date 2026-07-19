---
applyTo: "**"
---

# DEX Consulting Design System — 필수 준수 규칙

이 프로젝트는 DEX Consulting 디자인 시스템(`@digitalexpertsconsulting/design-system`)을 표준으로 사용한다.
UI 코드를 생성·수정할 때 아래 규칙을 반드시 따른다.

## 컴포넌트

- UI 컴포넌트는 **직접 만들지 말고** 패키지에서 import한다:
  ```js
  import { Button, Card, Table, Modal, Drawer, Toast } from '@digitalexpertsconsulting/design-system';
  ```
- 제공 컴포넌트 63종: Button, Input, Select, Toggle, Badge, Card, Tabs, Table, Modal, Alert,
  Avatar, Progress, Checkbox, Radio, Textarea, Tooltip, Dropdown, Toast, Pagination, Breadcrumb,
  Accordion, Drawer, Container, Stack, Grid, PageHeader, AppShell, Chip, Search, ButtonGroup,
  Steps, Skeleton, Loader, EmptyState, AvatarGroup, Menu, Slider, Combobox, DatePicker, FormField,
  Icon, IconButton, Path, Tree, OrgChart, Timeline, VerticalNav, SplitButton, FileUpload, Gantt,
  StatCard, BarChart, Donut, Calendar, VisualPicker, ProgressRing, NumberField, DuelingPicklist,
  WelcomeMat, NotificationPanel, RelationMap, FileViewer, ImageViewer
- props 상세와 사용 규칙: `node_modules/@digitalexpertsconsulting/design-system/llms.txt` 참조.
  더 깊은 스펙은 같은 위치의 `SKILL.md`, `_ds_manifest.json`.
- MUI, Ant Design, Chakra, shadcn 등 **다른 UI 라이브러리를 추가하지 않는다**.

## 디자인 토큰

- 앱 진입점에서 토큰을 import한다: `import '@digitalexpertsconsulting/design-system/tokens.css';`
- **raw hex 색상 금지.** 항상 시맨틱 CSS 변수를 쓴다: `var(--color-bg-brand)`, `var(--color-fg-primary)`,
  `var(--color-border-default)` 등. 브랜드 파랑 #1F6FEB조차 직접 쓰지 말고 `var(--brand-600)`.
- radius: 버튼/인풋 10px, 카드 14px. 그림자는 파란빛 틴트(토큰 `--shadow-*`), 순수 검정 금지.
- 다크 모드는 `<html data-theme="dark">`만 토글 — 컴포넌트 코드에서 색을 분기하지 않는다.
- Tailwind를 쓰는 프로젝트라면 preset만 사용: `presets: [require('@digitalexpertsconsulting/design-system/tailwind.preset.cjs')]`,
  Tailwind 기본 팔레트(`bg-blue-500` 등)는 금지.

## 레이아웃·화면 규칙

- 한 화면에 primary Button은 **1개**. 나머지는 secondary/tinted/ghost.
- 파괴적 액션은 `variant="danger"` + 확인 Modal, 버튼 문구에 대상 명시("프로젝트 삭제").
- 페이지 골격은 AppShell/PageHeader/Container/Stack/Grid로 구성. 임의 flex/margin 조합 남발 금지.
- 반응형은 640px 기준으로 먼저 검증. 터치 타깃 최소 44px.

## 콘텐츠(카피) 규칙

- 한국어 존댓말 `~합니다`체. 영어 고유명사는 원문 유지("Power BI"를 "파워 비아이"로 쓰지 않는다).
- 제품/마케팅 화면에 이모지 금지. 느낌표 금지.
- 버튼 문구는 구체적 행동 동사: "초대 보내기" (O), "확인" (X).
- 빈 상태는 EmptyState 컴포넌트로 — 다음 행동 안내 한 문장 + CTA 1개.
- 날짜 `2026.07.19(일)`, 시간 24h `14:00`, 숫자 천 단위 콤마 + tabular-nums.

## 접근성

- 상태를 색만으로 표현하지 않는다(Badge/아이콘 + 텍스트 병행).
- `:focus-visible` 링을 제거하지 않는다. 아이콘 전용 버튼에는 `aria-label` 필수.

## 환경 참고

- 폐쇄망/CSP 환경에서는 아이콘 CDN 대신 로컬 사용:
  패키지의 `assets/icons/`를 `public/icons/`로 복사하고 `window.DEX_FLUENT_BASE = '/icons/'` 설정.
