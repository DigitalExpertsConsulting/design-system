import * as React from 'react';
export interface AppShellProps {
  sidebar?: any;
  header?: any;
  sidebarWidth?: number;
  /** 헤더 높이(px). 기본 60 */
  headerHeight?: number;
  background?: string;
  /** 사이드바가 접히는 뷰포트 폭(px). 기본 640 */
  collapseBelow?: number;
  /** true면 뷰포트 높이에 고정되고 내부 영역이 스크롤된다(앱형 레이아웃). 기본 false */
  fillViewport?: boolean;
  /** <main> 스타일 덮어쓰기 — display:flex, overflow 등 */
  mainStyle?: object;
  style?: object;
  children?: any;
}
export declare function AppShell(props: AppShellProps): React.JSX.Element;
