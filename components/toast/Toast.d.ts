import * as React from 'react';
export interface ToastProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  action?: any;
  onClose?: () => void;
  style?: object;
  children?: any;
}
export declare function Toast(props: ToastProps): React.JSX.Element;
