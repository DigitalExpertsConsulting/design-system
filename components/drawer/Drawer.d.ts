import * as React from 'react';
export interface DrawerProps {
  open?: boolean;
  title?: string;
  onClose?: () => void;
  footer?: any;
  width?: number | string;
  side?: 'left' | 'right';
  style?: object;
  children?: any;
}
export declare function Drawer(props: DrawerProps): React.JSX.Element;
