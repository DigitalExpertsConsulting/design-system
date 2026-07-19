# DEX Consulting Design System — 프로젝트 지침

- 이 시스템은 **감사 로그(audit log)가 핵심 요구사항**: 누가 어떤 데이터를 읽고(Read 포함)·생성·수정·삭제했는지 전부 기록·조회 가능해야 함. 새 컴포넌트/템플릿 설계 시 항상 고려할 것.
  - 로그는 append-only(불변), 삭제는 소프트 삭제 + 기록
  - 변경은 필드 단위 이전값→새값 보관, 커밋 1회 = 리비전 1건 (preview/edit-states.html 참조)
  - UI 노출 3단: 셀 마지막-수정 툴팁 → 레코드 활동 타임라인 → 전용 감사 로그 화면 (templates/audit-log)
