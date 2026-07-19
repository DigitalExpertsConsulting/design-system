import * as React from 'react';
export interface BarChartProps {
  data?: Array<{ label: string; value: number }>;
  height?: number;
  tone?: 'brand' | 'purple' | 'teal' | 'orange';
  highlightLast?: boolean;
  showValues?: boolean;
  target?: number;
  style?: object;
}
export declare function BarChart(props: BarChartProps): React.JSX.Element;
