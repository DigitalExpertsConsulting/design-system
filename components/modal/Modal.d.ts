import * as React from 'react';
export interface ModalProps {
  open?: boolean;
  title?: string;
  onClose?: () => void;
  footer?: any;
  width?: number | string;
  /** 본문 래퍼 스타일 덮어쓰기. 본문은 기본으로 세로 스크롤됨 */
  bodyStyle?: object;
  style?: object;
  children?: any;
}
export declare function Modal(props: ModalProps): React.JSX.Element;
