import * as React from 'react';
export interface DrawerProps {
  open?: boolean;
  title?: string;
  onClose?: () => void;
  footer?: any;
  width?: number | string;
  side?: 'left' | 'right';
  /** 본문 래퍼 스타일 덮어쓰기. 본문은 기본으로 세로 스크롤됨 */
  bodyStyle?: object;
  style?: object;
  children?: any;
}
export declare function Drawer(props: DrawerProps): React.JSX.Element;
