# Contributing

이 저장소는 덱스컨설팅의 디자인 표준입니다. 변경은 아래 규칙을 따릅니다.

## 새 컴포넌트 추가
`components/<name>/` 폴더에 다음 3개가 모두 있어야 병합됩니다:
1. `<Name>.jsx` — 구현. 원시 hex 금지(시맨틱 토큰만), controlled+uncontrolled 병행, `size`/`tone`/`variant` 네이밍, 마지막 prop은 `style` 패스스루
2. `<Name>.d.ts` — props 인터페이스 (설정기가 이 스키마에서 자동 생성됨)
3. `<name>.html` — 데모 카드 (`@dsCard group="Components"`)

**상태 체크리스트** — 해당되는 상태가 빠지면 미완성: Default · Hover · Active · Focus · Disabled · Loading · Error · Read-only · Selected

## 새 템플릿 추가
`templates/<slug>/` 폴더 + 첫 줄 `@template` 주석. 실전 시나리오(오류·빈 상태·미저장 상태 포함)를 담을 것.

## 토큰 변경
- 추가 = minor, 이름 변경·삭제 = major (CHANGELOG 필수)
- Semantic 계층만 소비 코드에 노출. 다크 테마 스코프(`[data-theme="dark"]`) 동기화 확인

## 공통
- 감사 로그 요구사항(CLAUDE.md) 고려: 데이터를 다루는 화면은 조회·변경 기록 노출 3단(셀 툴팁 → 타임라인 → 감사 로그 화면)을 따를 것
- Microsoft 제품 아이콘은 제품 지칭 용도로만, 무변형 사용 (NOTICE.md)
- PR에는 스크린샷 또는 데모 카드 경로를 첨부
