import * as React from 'react';
export interface StatCardProps {
  label?: string;
  value?: string | number;
  unit?: string;
  delta?: string;
  deltaPositive?: boolean;
  sparkline?: number[];
  style?: object;
}
export declare function StatCard(props: StatCardProps): React.JSX.Element;
