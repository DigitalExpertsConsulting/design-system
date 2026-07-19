import * as React from 'react';
export interface AppShellProps {
  sidebar?: any;
  header?: any;
  sidebarWidth?: number;
  background?: string;
  style?: object;
  children?: any;
}
export declare function AppShell(props: AppShellProps): React.JSX.Element;
