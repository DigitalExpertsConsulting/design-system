#!/usr/bin/env node
/*
 * 디자인 워크스페이스(디자인 시스템 아티팩트)의 내보내기 폴더를 이 저장소 구조로 옮긴다.
 *
 *   node scripts/import-from-design.js <내보내기 폴더>            가져오기
 *   node scripts/import-from-design.js <내보내기 폴더> --dry-run  변경 없이 결과만 출력
 *   node scripts/import-from-design.js <내보내기 폴더> --init     현재 상태를 기준선으로만 기록 (파일 복사 없음)
 *   ... --take-design | --keep-repo                               충돌 파일을 한쪽으로 확정
 *
 * <내보내기 폴더>는 tokens.json과 components/가 들어 있는 폴더(아티팩트의 project/).
 *
 * 옮기는 대상
 *   components/<폴더>/<이름>.jsx            → 같은 경로
 *   components/<이름>/<이름>.d.ts           → components/<폴더>/<이름>.d.ts
 *   components/<이름>/preview.html          → components/<폴더>/<폴더>.html (저장소에 카드가 없을 때만 생성)
 *   templates/<슬러그>/*                    → 같은 경로 (support.js, ds-base.js, _로 시작하는 폴더 제외)
 *   tokens.json의 color 토큰 (light, dark)  → colors_and_type.css 값 갱신, 새 토큰 추가
 * 그 밖의 파일(문서, 가이드 페이지, 고객사 테마, 보관 폴더)은 옮기지 않는다.
 *
 * 충돌 판정: scripts/design-import.lock.json에 마지막 가져오기 때의 디자인 쪽, 저장소 쪽 해시를 기록한다.
 *   디자인만 바뀜 → 디자인 내용으로 교체      저장소만 바뀜 → 저장소 유지 (저장소에서 고친 결함 보호)
 *   양쪽 다 바뀜, 또는 저장소에만 있는 수정 위에 디자인이 다시 바뀜 → 충돌로 보고하고 건드리지 않음 (종료 코드 1)
 * 마지막에 build-bundle.js와 build-entries.js를 실행한다.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith('--')));
const src = args.find((a) => !a.startsWith('--'));
const known = ['--dry-run', '--init', '--take-design', '--keep-repo'];
for (const f of flags) if (!known.includes(f)) { console.error('알 수 없는 옵션: ' + f); process.exit(2); }
if (!src || !fs.existsSync(path.join(src, 'tokens.json')) || !fs.existsSync(path.join(src, 'components'))) {
  console.error('사용법: node scripts/import-from-design.js <내보내기 폴더> [--dry-run|--init|--take-design|--keep-repo]\n내보내기 폴더에 tokens.json과 components/가 있어야 함');
  process.exit(2);
}
const dry = flags.has('--dry-run');
const init = flags.has('--init');
const THEMES = ['light', 'dark']; // 고객사 테마는 이 저장소에 두지 않는다 (README "Customer brand themes")
const SKIP_TEMPLATE_FILES = new Set(['support.js', 'ds-base.js']);

const sha = (s) => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
const read = (p) => fs.readFileSync(p, 'utf8');
const lockPath = path.join(__dirname, 'design-import.lock.json');
const lock = fs.existsSync(lockPath) ? JSON.parse(read(lockPath)) : {};
const report = { added: [], updated: [], same: 0, keptRepo: [], conflict: [], tokens: [], newTokens: [], notes: [] };
const writes = [];

/** 한 파일에 대한 판정. content는 저장소에 쓸 내용(변환 후). */
function place(rel, content) {
  const abs = path.join(root, rel);
  const d = sha(content);
  const exists = fs.existsSync(abs);
  const r = exists ? sha(read(abs)) : null;
  const prev = lock[rel];
  const take = (list) => { list.push(rel); if (!init) writes.push([abs, content]); lock[rel] = { design: d, repo: init && exists ? r : d }; };
  if (!exists) return init ? report.notes.push(`기준선만 기록, 저장소에 없음: ${rel}`) : take(report.added);
  if (r === d) { report.same++; lock[rel] = { design: d, repo: r }; return; }
  if (init) { report.keptRepo.push(rel); lock[rel] = { design: d, repo: r }; return; }
  if (prev && prev.design === d) { report.keptRepo.push(rel); lock[rel] = { design: d, repo: r }; return; }
  // 디자인만 바뀐 경우: 마지막 가져오기 때 양쪽이 같았고 그 뒤로 저장소는 그대로일 때만 교체한다
  if (prev && prev.repo === r && prev.design === prev.repo) return take(report.updated);
  if (flags.has('--take-design')) return take(report.updated);
  if (flags.has('--keep-repo')) { report.keptRepo.push(rel); lock[rel] = { design: d, repo: r }; return; }
  report.conflict.push(rel);
}

// ---------- 컴포넌트 ----------
const dComp = path.join(src, 'components');
const dirs = fs.readdirSync(dComp).filter((d) => fs.statSync(path.join(dComp, d)).isDirectory());
const refCardPath = path.join(root, 'components', 'barchart', 'barchart.html');
const reactTags = fs.existsSync(refCardPath) ? (read(refCardPath).match(/<script src="https:\/\/unpkg\.com\/react(-dom)?@[^>]+><\/script>/g) || []) : [];
const names = new Set();
for (const d of dirs.sort()) {
  for (const f of fs.readdirSync(path.join(dComp, d)).filter((x) => x.endsWith('.jsx')).sort()) {
    const name = f.slice(0, -4);
    names.add(name);
    place(`components/${d}/${f}`, read(path.join(dComp, d, f)));
    const dts = path.join(dComp, name, `${name}.d.ts`);
    if (fs.existsSync(dts)) place(`components/${d}/${name}.d.ts`, read(dts));
    else if (fs.existsSync(path.join(dComp, d, `${name}.d.ts`))) place(`components/${d}/${name}.d.ts`, read(path.join(dComp, d, `${name}.d.ts`)));
    const card = `components/${d}/${d}.html`;
    const preview = path.join(dComp, name, 'preview.html');
    if (!fs.existsSync(path.join(root, card)) && fs.existsSync(preview) && !init) {
      const h = read(preview);
      const m = /^<!-- @dsCard group="([^"]*)" height=(\d+) width=(\d+) name="([^"]*)" subtitle="([^"]*)"[^>]*-->\n<!doctype html>\n<html><head><meta charset="utf-8">/.exec(h);
      if (!m || reactTags.length !== 2) report.notes.push(`카드 변환 불가, 직접 작성 필요: ${card}`);
      else {
        report.added.push(card);
        writes.push([path.join(root, card), `<!doctype html>\n<!-- @dsCard group="${m[1]}" name="${m[4]}" subtitle="${m[5]}" viewport="${m[3]}x${m[2]}" --><html><head><meta charset="utf-8"><link rel="stylesheet" href="../../colors_and_type.css">\n${reactTags.join('\n')}\n<script src="../../_ds_bundle.js"></script>\n` + h.slice(m[0].length)]);
      }
    }
  }
}
const repoComp = path.join(root, 'components');
for (const d of fs.readdirSync(repoComp)) {
  const dir = path.join(repoComp, d);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.jsx'))) if (!names.has(f.slice(0, -4))) report.notes.push(`디자인 쪽에 없는 컴포넌트, 삭제 여부 확인 필요: components/${d}/${f}`);
}

// ---------- 템플릿 ----------
const dTpl = path.join(src, 'templates');
if (fs.existsSync(dTpl)) {
  for (const slug of fs.readdirSync(dTpl).sort()) {
    const dir = path.join(dTpl, slug);
    if (slug.startsWith('_') || !fs.statSync(dir).isDirectory()) continue;
    for (const f of fs.readdirSync(dir).sort()) {
      if (SKIP_TEMPLATE_FILES.has(f) || !fs.statSync(path.join(dir, f)).isFile()) continue;
      if (/\.(html|js|jsx|css|md|json)$/.test(f)) place(`templates/${slug}/${f}`, read(path.join(dir, f)));
    }
  }
}

// ---------- 토큰 ----------
const cssPath = path.join(root, 'colors_and_type.css');
let css = read(cssPath);
const tokens = JSON.parse(read(path.join(src, 'tokens.json'))).color.tokens;
const designVal = (t, th) => (typeof t.value === 'string' ? (th === 'light' ? t.value : null) : (t.value[th] ?? null));
const toCss = (v) => (/^\{[^}]+\}$/.test(v) ? `var(--${v.slice(1, -1)})` : /^#[0-9a-f]{3,8}$/i.test(v) ? v.toUpperCase() : v);
const norm = (v) => v.replace(/\s+/g, '').toLowerCase();
function blockRange(open, probe) {
  let from = 0;
  for (;;) {
    const a = css.indexOf(open, from);
    if (a < 0) return null;
    const b = css.indexOf('\n}', a);
    if (!probe || css.slice(a, b).includes(probe)) return [a, b];
    from = b;
  }
}
const lightMap = () => { const [a, b] = blockRange(':root {', '--brand-600:'); const o = {}; for (const m of css.slice(a, b).matchAll(/(?<![a-z0-9-])--([a-z0-9-]+):\s*([^;]+);/g)) o[m[1]] = m[2].trim(); return o; };
function resolve(v, map, depth = 0) {
  const m = /^var\(--([a-z0-9-]+)\)$/.exec(v.trim());
  return m && map[m[1]] !== undefined && depth < 12 ? resolve(map[m[1]], map, depth + 1) : norm(v);
}
function syncTheme(th, open, probe) {
  const range = blockRange(open, probe);
  if (!range) { report.notes.push(`CSS에서 ${th} 블록을 찾지 못함`); return; }
  const base = lightMap();
  const designMap = { ...base };
  for (const t of tokens) { const v = designVal(t, 'light'); if (v !== null) designMap[t.name] = toCss(v); }
  let block = css.slice(range[0], range[1]);
  const own = {};
  for (const m of block.matchAll(/(?<![a-z0-9-])--([a-z0-9-]+):\s*([^;]+);/g)) own[m[1]] = m[2].trim();
  const add = [];
  for (const t of tokens) {
    const v = designVal(t, th);
    if (v === null) continue;
    const want = toCss(v);
    if (own[t.name] === undefined) {
      // 어두운 화면: 밝은 화면 값과 같으면 따로 적지 않는다
      if (th !== 'light' && resolve(want, designMap) === resolve(designMap[t.name] ?? '', designMap)) continue;
      add.push(`  --${t.name}: ${want};`);
      report.newTokens.push(`${th} --${t.name}: ${want}`);
    } else if (resolve(own[t.name], { ...base, ...(th === 'light' ? {} : own) }) !== resolve(want, { ...designMap, ...(th === 'light' ? {} : Object.fromEntries(tokens.filter((x) => designVal(x, th) !== null).map((x) => [x.name, toCss(designVal(x, th))]))) })) {
      block = block.replace(new RegExp(`((?<![a-z0-9-])--${t.name}:\\s*)[^;]+;`), (_, p) => `${p}${want};`);
      report.tokens.push(`${th} --${t.name}: ${own[t.name]} → ${want}`);
    }
  }
  if (add.length) block += (block.includes('/* design import: 새 토큰 */') ? '' : '\n  /* design import: 새 토큰 */') + '\n' + add.join('\n');
  css = css.slice(0, range[0]) + block + css.slice(range[1]);
}
if (!init) {
  syncTheme('light', ':root {', '--brand-600:');
  syncTheme('dark', '[data-theme="dark"] {');
  const skipped = new Set();
  for (const t of tokens) if (typeof t.value === 'object') for (const th of Object.keys(t.value)) if (!THEMES.includes(th)) skipped.add(th);
  if (skipped.size) report.notes.push(`가져오지 않은 테마 ${skipped.size}개 (light, dark만 대상)`);
  if (css !== read(cssPath)) writes.push([cssPath, css]);
}

// ---------- 반영 ----------
const llms = fs.existsSync(path.join(root, 'llms.txt')) ? read(path.join(root, 'llms.txt')) : '';
for (const n of names) if (!llms.includes(`### ${n}\n`)) report.notes.push(`llms.txt에 항목 없음: ${n}`);

if (!dry) {
  for (const [abs, content] of writes) { fs.mkdirSync(path.dirname(abs), { recursive: true }); fs.writeFileSync(abs, content); }
  const sorted = {};
  for (const k of Object.keys(lock).sort()) sorted[k] = lock[k];
  fs.writeFileSync(lockPath, JSON.stringify(sorted, null, 1) + '\n');
  if (!init) {
    execFileSync(process.execPath, [path.join(__dirname, 'build-bundle.js')], { stdio: 'inherit' });
    execFileSync(process.execPath, [path.join(__dirname, 'build-entries.js')], { stdio: 'inherit' });
  }
}

const list = (title, arr) => { if (arr.length) console.log(`\n${title} ${arr.length}건\n` + arr.map((x) => '  ' + x).join('\n')); };
console.log(`${dry ? '[dry-run] ' : ''}${init ? '기준선 기록' : '가져오기'} 결과: 동일 ${report.same}, 추가 ${report.added.length}, 교체 ${report.updated.length}, 저장소 유지 ${report.keptRepo.length}, 충돌 ${report.conflict.length}, 토큰 변경 ${report.tokens.length}, 새 토큰 ${report.newTokens.length}`);
list('추가', report.added);
list('교체 (디자인만 바뀜)', report.updated);
list('저장소 유지 (저장소에만 변경 있음)', report.keptRepo);
list('토큰 값 변경', report.tokens);
list('새 토큰', report.newTokens);
list('확인 필요', report.notes);
if (report.conflict.length) {
  list('충돌 (양쪽 다 바뀜, 건드리지 않음)', report.conflict);
  console.log('\n충돌 해결: 파일을 직접 합친 뒤 --keep-repo로 다시 실행하거나, 디자인 내용으로 덮으려면 --take-design으로 다시 실행');
  process.exit(1);
}
