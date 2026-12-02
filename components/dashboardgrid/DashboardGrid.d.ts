import * as React from 'react';
export interface DashboardGridProps {
  /** default 위젯 간격 24px, compact 16px */
  density?: 'default' | 'compact';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function DashboardGrid(props: DashboardGridProps): JSX.Element;
