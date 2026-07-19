import * as React from 'react';
export interface ProgressProps {
  value?: number;
  tone?: 'brand' | 'success' | 'warning' | 'danger' | 'purple' | 'teal';
  showLabel?: boolean;
  height?: number;
  style?: object;
}
export declare function Progress(props: ProgressProps): React.JSX.Element;
