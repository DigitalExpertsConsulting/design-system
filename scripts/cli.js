#!/usr/bin/env node
/*
 * dex-ds — DEX Consulting Design System CLI (의존성 없음)
 *
 *   npx dex-ds list                  컴포넌트 63종 목록
 *   npx dex-ds add button modal      컴포넌트 소스를 프로젝트로 복사 (shadcn 방식 "복사해서 소유")
 *   npx dex-ds tokens                디자인 토큰 CSS + 폰트 복사
 *   npx dex-ds icons                 Fluent 아이콘 로컬 셋을 public/icons 로 복사 (폐쇄망용)
 *   npx dex-ds init                  tokens + Copilot instructions 셋업 (새 프로젝트 온보딩)
 *
 * 옵션: --dir=<경로> (add/tokens/icons 대상 디렉토리 변경) · --force (기존 파일 덮어쓰기)
 */
const fs = require('fs');
const path = require('path');

const PKG_ROOT = path.join(__dirname, '..');
const CWD = process.cwd();

const args = process.argv.slice(2);
const flags = {};
const positional = [];
for (const a of args) {
  if (a.startsWith('--')) {
    const [k, v] = a.slice(2).split('=');
    flags[k] = v === undefined ? true : v;
  } else positional.push(a);
}
const cmd = positional.shift();

function fail(msg) { console.error('오류: ' + msg); process.exit(1); }

function componentDirs() {
  return fs.readdirSync(path.join(PKG_ROOT, 'components'), { withFileTypes: true })
    .filter((d) => d.isDirectory()).map((d) => d.name);
}

function copyFile(src, dest, transform) {
  if (fs.existsSync(dest) && !flags.force) {
    console.log('  건너뜀 (이미 존재, --force 로 덮어쓰기): ' + path.relative(CWD, dest));
    return false;
  }
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (transform) fs.writeFileSync(dest, transform(fs.readFileSync(src, 'utf8')));
  else fs.copyFileSync(src, dest);
  console.log('  생성: ' + path.relative(CWD, dest));
  return true;
}

// 패키지 소스는 전역 React 를 가정하므로, 복사해 갈 때 표준 import 문으로 바꿔준다
function toStandaloneSource(text) {
  return text.replace(/\/\* global React \*\/\n?/, "import React from 'react';\n");
}

const commands = {
  list() {
    const dirs = componentDirs();
    console.log('DEX 컴포넌트 ' + dirs.length + '종:\n');
    console.log(dirs.join('  '));
    console.log('\n사용: npx dex-ds add <이름 ...>   (예: npx dex-ds add button card table)');
  },

  add() {
    if (!positional.length) fail('복사할 컴포넌트 이름을 지정하세요. 목록: npx dex-ds list');
    const destBase = path.resolve(CWD, flags.dir || 'src/components/dex');
    const available = new Set(componentDirs());
    for (const name of positional.map((n) => n.toLowerCase())) {
      if (!available.has(name)) { console.log('  없음: ' + name + ' (npx dex-ds list 로 확인)'); continue; }
      const srcDir = path.join(PKG_ROOT, 'components', name);
      for (const f of fs.readdirSync(srcDir)) {
        if (f.endsWith('.jsx')) copyFile(path.join(srcDir, f), path.join(destBase, f), toStandaloneSource);
        else if (f.endsWith('.d.ts')) copyFile(path.join(srcDir, f), path.join(destBase, f));
        // 데모 .html 카드는 복사하지 않음
      }
    }
    console.log('\n완료. 토큰 CSS가 없다면: npx dex-ds tokens');
  },

  tokens() {
    const destBase = path.resolve(CWD, flags.dir || 'src/styles');
    copyFile(path.join(PKG_ROOT, 'colors_and_type.css'), path.join(destBase, 'colors_and_type.css'));
    for (const f of fs.readdirSync(path.join(PKG_ROOT, 'fonts'))) {
      copyFile(path.join(PKG_ROOT, 'fonts', f), path.join(destBase, 'fonts', f));
    }
    console.log("\n완료. 앱 진입점에서: import './styles/colors_and_type.css';");
  },

  icons() {
    const destBase = path.resolve(CWD, flags.dir || 'public/icons');
    const srcDir = path.join(PKG_ROOT, 'assets', 'icons');
    let n = 0;
    for (const f of fs.readdirSync(srcDir)) {
      if (copyFile(path.join(srcDir, f), path.join(destBase, f))) n++;
    }
    console.log('\n완료 (' + n + '개). 앱 시작 시 설정: window.DEX_FLUENT_BASE = \'/icons/\';');
  },

  init() {
    console.log('1) 디자인 토큰 + 폰트');
    commands.tokens();
    console.log('\n2) GitHub Copilot instructions');
    copyFile(
      path.join(PKG_ROOT, 'copilot', 'dex-design-system.instructions.md'),
      path.join(CWD, '.github', 'instructions', 'dex-design-system.instructions.md')
    );
    console.log('\n셋업 끝. 다음 단계:');
    console.log('  - 컴포넌트는 npm import (권장) 또는 npx dex-ds add <이름> 으로 소스 복사');
    console.log('  - 폐쇄망이면: npx dex-ds icons');
  },
};

if (!cmd || !commands[cmd]) {
  console.log('사용법: npx dex-ds <list|add|tokens|icons|init> [이름 ...] [--dir=경로] [--force]');
  process.exit(cmd ? 1 : 0);
}
commands[cmd]();
