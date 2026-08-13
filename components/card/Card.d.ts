import * as React from 'react';
export interface CardProps {
  title?: string;
  subtitle?: string;
  actions?: any;
  footer?: any;
  padding?: number | string;
  /** 본문 래퍼 스타일 덮어쓰기 — 내부 스크롤은 { overflow: 'auto' } */
  bodyStyle?: object;
  style?: object;
  children?: any;
}
export declare function Card(props: CardProps): React.JSX.Element;
