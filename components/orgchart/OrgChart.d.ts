export interface OrgChartProps {
  root?: { name: string; title?: string; tone?: 'brand' | 'light' | 'neutral'; children?: any[] };
  style?: object;
}
export declare function OrgChart(props: OrgChartProps): JSX.Element;
