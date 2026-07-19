import * as React from 'react';
export interface ModalProps {
  open?: boolean;
  title?: string;
  onClose?: () => void;
  footer?: any;
  width?: number | string;
  style?: object;
  children?: any;
}
export declare function Modal(props: ModalProps): React.JSX.Element;
