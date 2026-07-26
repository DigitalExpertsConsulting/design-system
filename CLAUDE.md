# DEX Consulting Design System — 프로젝트 지침

- 이 시스템은 **감사 로그(audit log)가 핵심 요구사항**: 누가 어떤 데이터를 읽고(Read 포함)·생성·수정·삭제했는지 전부 기록·조회 가능해야 함. 새 컴포넌트/템플릿 설계 시 항상 고려할 것.
  - 로그는 append-only(불변), 삭제는 소프트 삭제 + 기록
  - 변경은 필드 단위 이전값→새값 보관, 커밋 1회 = 리비전 1건 (preview/edit-states.html 참조)
  - UI 노출 3단: 셀 마지막-수정 툴팁 → 레코드 활동 타임라인 → 전용 감사 로그 화면 (templates/audit-log)

- **GitHub repo(`DigitalExpertsConsulting/design-system`)가 패키징의 소스 오브 트루스**: npm 엔트리(index.mjs/cjs/d.ts)와 scripts/(build-entries, cli)는 **`templates/_repo-packaging/`에 참조용으로만 보관** (프로젝트 루트에 두면 DS 컴파일러가 소스로 잡아 export 충돌 — 절대 루트로 옮기지 말 것; repo에서는 루트에 위치). copilot/ · .github/workflows/ · llms.txt · tailwind.preset.cjs 도 repo에서 역동기화해 온 파일 — 여기서 재생성하지 말 것. **`assets/icons/`(Fluent 766파일)는 repo에만 존재** — 이 프로젝트에서 export/zip 만들 때 icons를 포함하지 않았다고 삭제로 취급하지 말 것. 이 워크스페이스는 디자인 소스(컴포넌트 jsx/d.ts·토큰·템플릿·카드)의 소스 오브 트루스이며, 이쪽 변경은 zip으로 repo에 반영한다.
