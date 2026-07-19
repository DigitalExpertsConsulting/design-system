import * as React from 'react';
export interface ProgressRingProps {
  value?: number;
  size?: number;
  thickness?: number;
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'purple' | 'teal';
  label?: string;
  showValue?: boolean;
  style?: object;
}
export declare function ProgressRing(props: ProgressRingProps): React.JSX.Element;
