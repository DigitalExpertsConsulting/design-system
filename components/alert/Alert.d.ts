export interface AlertProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  style?: object;
  children?: any;
}
export declare function Alert(props: AlertProps): JSX.Element;
