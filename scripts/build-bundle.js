#!/usr/bin/env node
/*
 * components/<폴더>/<이름>.jsx 소스에서 _ds_bundle.js의 컴포넌트 블록을 다시 만든다.
 *   node scripts/build-bundle.js            번들과 _ds_manifest.json 갱신
 *   node scripts/build-bundle.js --check    갱신 없이 소스와 번들이 일치하는지만 확인 (불일치 시 종료 코드 1)
 *
 * 디자인 도구가 만든 번들과 같은 출력을 내도록 Babel 버전을 고정한다 (package.json devDependencies).
 * 컴포넌트가 아닌 블록(slides/deck-stage.js, tailwind.preset.cjs)은 그대로 둔다.
 * 실행 후 엔트리 재생성: node scripts/build-entries.js
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const root = path.join(__dirname, '..');
const check = process.argv.includes('--check');
let babel;
try {
  babel = require('@babel/core');
  require.resolve('@babel/preset-react');
} catch (e) {
  console.error('@babel/core, @babel/preset-react 필요: npm install');
  process.exit(2);
}

const bundlePath = path.join(root, '_ds_bundle.js');
const bundle = fs.readFileSync(bundlePath, 'utf8');
const nl = bundle.indexOf('\n');
const headerMatch = /^\/\* @ds-bundle: (\{.*\}) \*\/$/.exec(bundle.slice(0, nl));
if (!headerMatch) throw new Error('_ds_bundle.js 헤더에서 @ds-bundle 매니페스트를 찾지 못함');
const meta = JSON.parse(headerMatch[1]);

const blockRe = /\/\/ ([^\n]+)\ntry \{ \(\(\) => \{\n[\s\S]*?\n\}\)\(\); \} catch \(e\) \{ __ds_ns\.__errors\.push\(\{ path: "([^"]+)", error: String\(\(e && e\.message\) \|\| e\) \}\); \}\n\n/g;
const body = bundle.slice(nl);
const first = body.search(blockRe);
const regStart = body.search(/^__ds_ns\.[A-Za-z0-9_$]+ = __ds_scope\./m);
const end = body.lastIndexOf('})();');
if (first < 0 || regStart < 0 || end < 0) throw new Error('번들 구조가 예상과 다름');
const prologue = body.slice(0, first);
const others = [];
for (const m of body.slice(first, regStart).matchAll(blockRe)) {
  if (m[1] !== m[2]) throw new Error('블록 경로 불일치: ' + m[1]);
  if (!m[1].startsWith('components/')) others.push(m[0]);
}

// 소스 수집: components/<폴더>/<이름>.jsx, 파일마다 export function 한 개
const compDir = path.join(root, 'components');
const sources = [];
for (const d of fs.readdirSync(compDir).sort()) {
  const dir = path.join(compDir, d);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsx')).sort()) {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    const names = [...src.matchAll(/^export function ([A-Za-z0-9_$]+)/gm)].map((m) => m[1]);
    if (names.length !== 1) throw new Error(`components/${d}/${f}: export function이 정확히 1개여야 함 (현재 ${names.length}개)`);
    sources.push({ name: names[0], sourcePath: `components/${d}/${f}`, src });
  }
}

const sha12 = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 12);
const blocks = sources.map(({ name, sourcePath, src }) => {
  const code = babel.transformSync(src.replace(/^export function /m, 'function '), {
    presets: [['@babel/preset-react', { runtime: 'classic' }]],
    babelrc: false,
    configFile: false,
    compact: false,
    filename: sourcePath,
  }).code;
  return `// ${sourcePath}\ntry { (() => {\n${code}\nObject.assign(__ds_scope, { ${name} });\n})(); } catch (e) { __ds_ns.__errors.push({ path: "${sourcePath}", error: String((e && e.message) || e) }); }\n\n`;
});

const byName = [...sources].sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
const hashes = {};
for (const s of [...sources].sort((a, b) => (a.sourcePath < b.sourcePath ? -1 : 1))) hashes[s.sourcePath] = sha12(s.src);
for (const [p, h] of Object.entries(meta.sourceHashes)) if (!p.startsWith('components/')) hashes[p] = h;
meta.components = byName.map(({ name, sourcePath }) => ({ name, sourcePath }));
meta.sourceHashes = hashes;

const out = `/* @ds-bundle: ${JSON.stringify(meta)} */` + prologue + blocks.join('') + others.join('')
  + byName.map(({ name }) => `__ds_ns.${name} = __ds_scope.${name};\n\n`).join('') + body.slice(end);

const manifestPath = path.join(root, '_ds_manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
manifest.components = meta.components;
const manifestOut = JSON.stringify(manifest);

const stale = [];
if (out !== bundle) stale.push('_ds_bundle.js');
if (manifestOut !== fs.readFileSync(manifestPath, 'utf8')) stale.push('_ds_manifest.json');
if (check) {
  if (stale.length) {
    console.error(`소스와 다름: ${stale.join(', ')} — 'npm run build' 후 커밋 필요`);
    process.exit(1);
  }
  console.log(`번들 일치 — 컴포넌트 ${sources.length}개`);
} else {
  if (stale.includes('_ds_bundle.js')) fs.writeFileSync(bundlePath, out);
  if (stale.includes('_ds_manifest.json')) fs.writeFileSync(manifestPath, manifestOut);
  console.log(`번들 생성 완료: 컴포넌트 ${sources.length}개${stale.length ? ', 갱신 ' + stale.join(', ') : ', 변경 없음'}`);
}
