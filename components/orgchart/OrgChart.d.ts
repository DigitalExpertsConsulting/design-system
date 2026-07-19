import * as React from 'react';
export interface OrgChartProps {
  root?: { name: string; title?: string; tone?: 'brand' | 'light' | 'neutral'; children?: any[] };
  style?: object;
}
export declare function OrgChart(props: OrgChartProps): React.JSX.Element;
