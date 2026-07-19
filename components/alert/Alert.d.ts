import * as React from 'react';
export interface AlertProps {
  tone?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
  style?: object;
  children?: any;
}
export declare function Alert(props: AlertProps): React.JSX.Element;
