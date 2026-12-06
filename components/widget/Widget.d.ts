import * as React from 'react';
export type WidgetState = 'ready' | 'loading' | 'empty' | 'error' | 'forbidden';
/** 12컬럼 기준 3, 4, 6, 8, 12칸 */
export type WidgetSize = 'kpi' | 'small' | 'medium' | 'large' | 'full';
export interface WidgetProps {
  title: string;
  /** 단위와 기간. 예: "단위 억 원, 2026년 상반기" */
  subtitle?: string;
  state?: WidgetState;
  size?: WidgetSize;
  /** default 안쪽 여백 24px, compact 16px */
  density?: 'default' | 'compact';
  actions?: React.ReactNode;
  footer?: React.ReactNode;
  /** 데이터 기준 시각 */
  updatedAt?: string;
  minHeight?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: React.ReactNode;
  errorMessage?: string;
  onRetry?: () => void;
  forbiddenMessage?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Widget(props: WidgetProps): JSX.Element;
