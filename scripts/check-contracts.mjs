#!/usr/bin/env node
/*
 * 규약 검사 — 디자인 도구 zip 병합 후 과거에 고친 결함이 되돌아오는지 잡는다.
 * 외부 라이브러리 없음 (react/react-dom은 이 시스템의 peer dependency).
 *
 *   node scripts/check-contracts.mjs
 *
 * A. 정적 검사  — 소스 패턴 (포커스 강탈, raw hex)
 * B. 렌더 검사  — 실제 SSR 출력에 스크롤·높이 규약이 살아있는지
 *
 * 새 결함을 고칠 때마다 여기에 규칙을 한 줄 추가할 것.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const fails = [];
const fail = (rule, where, msg) => fails.push(`[${rule}] ${where}\n    ${msg}`);

/* ─────────── A. 정적 검사 ─────────── */

const compDir = path.join(ROOT, 'components');
const files = fs.readdirSync(compDir)
  .flatMap((d) => {
    const dir = path.join(compDir, d);
    if (!fs.statSync(dir).isDirectory()) return [];
    return fs.readdirSync(dir).filter((f) => f.endsWith('.jsx')).map((f) => path.join(dir, f));
  });

for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  const rel = path.relative(ROOT, file);

  // A1. 포커스 강탈: 이펙트가 focus()를 호출하는데 의존성에 콜백(onX)이 들어있으면,
  //     인라인 콜백 사용 시 리렌더마다 포커스를 빼앗아 입력이 불가능해진다. (v1.3.1에서 수정한 결함)
  for (const chunk of src.split('React.useEffect(').slice(1)) {
    const end = chunk.indexOf('}, [');
    if (end === -1) continue;
    const body = chunk.slice(0, end);
    const deps = chunk.slice(end + 4, chunk.indexOf(']', end));
    if (body.includes('.focus()') && /\bon[A-Z]\w*/.test(deps)) {
      fail('A1 focus-steal', rel, `이펙트 의존성에 콜백(${deps.trim()})이 있는데 focus()를 호출합니다. 포커스는 open 등 상태에만 의존시키고 콜백은 ref로 참조하세요.`);
    }
  }

  // A2. raw hex 금지 — 색은 항상 토큰으로 (v1.2.0에서 전량 정리)
  const hex = src.match(/#[0-9A-Fa-f]{6}\b/g);
  if (hex) fail('A2 raw-hex', rel, `토큰 대신 raw hex 사용: ${[...new Set(hex)].join(', ')}`);
}

/* ─────────── B. 렌더 검사 ─────────── */

let React, renderToStaticMarkup, DS;
try {
  React = (await import('react')).default;
  ({ renderToStaticMarkup } = await import('react-dom/server'));
  DS = await import(path.join(ROOT, 'index.mjs'));
} catch (e) {
  console.error('렌더 검사 건너뜀 — react/react-dom 필요:', e.message);
  console.error('  CI: npm install --no-save react react-dom');
  report();
}

const html = (comp, props, children) => renderToStaticMarkup(React.createElement(comp, props, children));
const need = (rule, markup, needle, msg) => { if (!markup.includes(needle)) fail(rule, rule.split(' ')[1], msg); };

// B1. 높이가 제한된 컨테이너 안에서 내부 스크롤이 가능해야 한다.
//     (v1.3.1/1.3.2에서 수정 — Card·AppShell·Modal 본문이 줄어들지 못해 내용이 잘리던 결함)
need('B1 Modal', html(DS.Modal, { title: 'T', footer: 'F' }, 'body'), 'max-height:100%',
  'Modal 패널에 maxHeight가 없습니다 — 긴 내용이 화면 밖으로 나가 푸터 버튼을 누를 수 없게 됩니다.');
need('B1 Modal', html(DS.Modal, { title: 'T' }, 'body'), 'overflow-y:auto',
  'Modal 본문이 스크롤되지 않습니다.');
need('B1 Drawer', html(DS.Drawer, { title: 'T' }, 'body'), 'overflow-y:auto',
  'Drawer 본문이 스크롤되지 않습니다.');
need('B1 Card', html(DS.Card, { title: 'T' }, 'body'), 'min-height:0',
  'Card 본문에 minHeight:0이 없습니다 — 카드에 높이를 줘도 내부 스크롤이 동작하지 않습니다.');
need('B1 AppShell', html(DS.AppShell, { header: 'H' }, 'c'), 'min-height:0',
  'AppShell <main>에 minHeight:0이 없습니다 — 내부 overflow가 동작하지 않습니다.');

// B2. 표는 자체 컨테이너 안에서 가로 스크롤 (README 반응형 규칙)
need('B2 Table', html(DS.Table, { columns: ['a'], rows: [{ a: 1 }] }), 'overflow-x:auto',
  'Table에 가로 스크롤 래퍼가 없습니다 — 컬럼이 많으면 바깥 레이아웃을 밀어냅니다.');

// B3. 앱형 레이아웃 옵션 유지
need('B3 AppShell', html(DS.AppShell, { header: 'H', fillViewport: true }, 'c'), '100dvh',
  'AppShell fillViewport 옵션이 동작하지 않습니다.');

// B4. 번들 자체 로드 오류 없음
if (DS.__errors && DS.__errors.length) {
  fail('B4 bundle', 'index.mjs', `번들 내부 로드 오류: ${JSON.stringify(DS.__errors)}`);
}

report();

function report() {
  if (fails.length) {
    console.error(`\n규약 검사 실패 — ${fails.length}건\n`);
    for (const f of fails) console.error('  ' + f + '\n');
    console.error('디자인 도구 zip을 병합했다면, 해당 수정이 되돌아간 것입니다. CHANGELOG의 해당 버전을 참고해 다시 적용하세요.\n');
    process.exit(1);
  }
  console.log(`규약 검사 통과 — 정적 ${files.length}개 파일 + 렌더 규약 이상 없음`);
  process.exit(0);
}
