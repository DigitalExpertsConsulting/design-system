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

## 디자인 워크스페이스 변경 가져오기

디자인 워크스페이스(디자인 시스템 아티팩트)의 변경은 손으로 옮기지 않고 스크립트로 가져온다.

1. 아티팩트의 `project/` 폴더를 내려받는다.
2. `npm install` 후 `npm run import:design -- <내려받은 폴더> --dry-run`으로 결과를 먼저 확인한다.
3. `--dry-run`을 빼고 다시 실행한다. 번들과 엔트리까지 자동으로 다시 만들어진다.
4. `npm run check` 통과 후 커밋한다. `scripts/design-import.lock.json`도 함께 커밋한다.

| 결과 | 의미 | 조치 |
|---|---|---|
| 추가, 교체 | 디자인 쪽에서만 바뀐 파일 | 없음 |
| 저장소 유지 | 저장소에서만 고친 파일 | 없음. 같은 수정을 디자인 워크스페이스에도 반영하면 이후 충돌이 줄어든다 |
| 충돌 | 저장소 수정 위에 디자인이 다시 바뀐 파일 | 직접 합친 뒤 `--keep-repo`로 재실행, 또는 `--take-design`으로 덮어쓰기 |
| 확인 필요 | `llms.txt` 항목 누락, 카드 변환 불가 등 | 안내에 따라 직접 보완 |

- 가져오는 대상은 컴포넌트 소스와 타입, 새 컴포넌트의 카드, 템플릿, color 토큰의 light와 dark 값이다.
- 문서, 가이드 페이지, 고객사 테마는 가져오지 않는다.
- 컴포넌트 소스를 저장소에서 직접 고친 경우에도 `npm run build`로 번들을 다시 만든다. CI가 소스와 번들의 일치를 검사한다.

