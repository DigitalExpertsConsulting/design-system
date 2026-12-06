import * as React from 'react';
export interface LineChartSeries {
  name: string;
  data: number[];
  /** 지정하지 않으면 --chart-1, 3, 4 순서 */
  color?: string;
  /** 비교 기간, 전년 값. --chart-neutral 점선으로 그림 */
  muted?: boolean;
  dashed?: boolean;
}
export interface LineChartProps {
  labels: string[];
  series: LineChartSeries[];
  height?: number;
  /** 'all' | 'last' | 'none'. 기본값: 단일 시리즈는 all, 여러 시리즈는 last */
  showValues?: boolean | 'all' | 'last' | 'none';
  /** 첫 시리즈의 마지막 값을 --chart-accent로 강조. 기본 true */
  highlightLast?: boolean;
  target?: number;
  targetLabel?: string;
  /** 단일 시리즈에서만 영역 채움 */
  area?: boolean;
  unit?: string;
  yTicks?: number;
  formatValue?: (value: number) => string;
  /** 화면 낭독기용 요약. 없으면 자동 생성 */
  ariaLabel?: string;
  style?: React.CSSProperties;
}
export declare function LineChart(props: LineChartProps): JSX.Element;
