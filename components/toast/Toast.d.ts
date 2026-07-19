export interface ToastProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  action?: any;
  onClose?: () => void;
  style?: object;
  children?: any;
}
export declare function Toast(props: ToastProps): JSX.Element;
