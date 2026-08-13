#!/usr/bin/env node
/*
 * _ds_bundle.js(브라우저 IIFE)에서 npm용 엔트리를 생성한다.
 *   index.mjs  — ESM (import { Button } from '@digitalexpertsconsulting/design-system')
 *   index.cjs  — CommonJS (require)
 *   index.d.ts — components/<name>/<Name>.d.ts 재수출
 * 번들 재생성 시 이 스크립트를 다시 실행할 것: node scripts/build-entries.js
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const bundle = fs.readFileSync(path.join(root, '_ds_bundle.js'), 'utf8');

// 헤더 주석에서 컴포넌트 목록(이름 + 소스 경로) 추출
const headerMatch = bundle.match(/@ds-bundle: (\{.*\})/);
if (!headerMatch) throw new Error('_ds_bundle.js 헤더에서 @ds-bundle 매니페스트를 찾지 못함');
const manifest = JSON.parse(headerMatch[1]);
const components = manifest.components;

// IIFE 본문 추출: 바깥 "(() => {" ~ 마지막 "})();" 제거
const open = bundle.indexOf('(() => {');
const close = bundle.lastIndexOf('})();');
if (open < 0 || close < 0) throw new Error('IIFE 경계를 찾지 못함');
let body = bundle.slice(open + '(() => {'.length, close);

// window 전역 대신 로컬 네임스페이스 사용 (모듈 평가 시점에 window 불필요 — SSR 안전)
const nsLine = /const __ds_ns = \(window\.[A-Za-z0-9_$]+ = window\.[A-Za-z0-9_$]+ \|\| \{\}\);/;
if (!nsLine.test(body)) throw new Error('__ds_ns 선언부가 예상과 다름');
body = body.replace(nsLine, 'const __ds_ns = {};');

// 컴포넌트가 아닌 소스는 엔트리에서 제외한다.
// 디자인 도구가 저장소 루트의 파일(tailwind.preset.cjs 등)까지 번들에 인라인하는데,
// CJS(`module.exports`)는 ESM 엔트리에서 평가되면 ReferenceError가 난다. 해당 파일은
// package.json exports로 이미 원본 그대로 배포되므로 엔트리에 들어갈 이유가 없다.
const KEEP = ['components/', 'slides/'];
const blockRe = /\n\/\/ [^\n]+\ntry \{ \(\(\) => \{[\s\S]*?\n\}\)\(\); \} catch \(e\) \{ __ds_ns\.__errors\.push\(\{ path: "([^"]+)", error: String\(\(e && e\.message\) \|\| e\) \}\); \}/g;
const dropped = [];
body = body.replace(blockRe, (block, srcPath) => {
  if (KEEP.some((p) => srcPath.startsWith(p))) return block;
  dropped.push(srcPath);
  return `\n// (엔트리 제외 — 컴포넌트 아님: ${srcPath})`;
});

const names = components.map((c) => c.name);

// slides/deck-stage.js가 모듈 평가 시점에 HTMLElement/customElements를 참조 —
// 브라우저에선 전역이 그대로 쓰이고, Node(SSR)에선 스텁으로 대체되어 평가만 통과한다.
const ssrGuards = [
  'const HTMLElement = globalThis.HTMLElement || class {};',
  'const customElements = globalThis.customElements || { get: () => true, define: () => {} };',
].join('\n');

const esm = [
  "'use client';",
  '// 자동 생성 파일 — 수정 금지. 원본: _ds_bundle.js, 생성: scripts/build-entries.js',
  "import * as __ReactNS from 'react';",
  'const React = __ReactNS.default || __ReactNS;',
  ssrGuards,
  body,
  `export const { ${names.join(', ')} } = __ds_ns;`,
  'export const __errors = __ds_ns.__errors;',
  'export default __ds_ns;',
  '',
].join('\n');

const cjs = [
  "'use client';",
  '// 자동 생성 파일 — 수정 금지. 원본: _ds_bundle.js, 생성: scripts/build-entries.js',
  "const React = require('react');",
  ssrGuards,
  body,
  'module.exports = __ds_ns;',
  'module.exports.default = __ds_ns;',
  '',
].join('\n');

const dts = [
  '// 자동 생성 파일 — 수정 금지. 생성: scripts/build-entries.js',
  ...components.map((c) => {
    const dir = path.dirname(c.sourcePath);
    return `export * from './${dir}/${c.name}';`;
  }),
  '',
].join('\n');

fs.writeFileSync(path.join(root, 'index.mjs'), esm);
fs.writeFileSync(path.join(root, 'index.cjs'), cjs);
fs.writeFileSync(path.join(root, 'index.d.ts'), dts);
console.log(`생성 완료: index.mjs / index.cjs / index.d.ts (컴포넌트 ${names.length}개)`);
if (dropped.length) console.log(`  엔트리 제외(컴포넌트 아님): ${dropped.join(', ')}`);
