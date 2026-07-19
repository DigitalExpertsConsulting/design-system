import * as React from 'react';
export interface DonutProps {
  data?: Array<{ label: string; value: number; color?: string }>;
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centerValue?: string;
  showLegend?: boolean;
  style?: object;
}
export declare function Donut(props: DonutProps): React.JSX.Element;
