import * as React from 'react';
export interface SkeletonProps {
  variant?: 'text' | 'rect' | 'circle';
  width?: number | string;
  height?: number | string;
  size?: number;
  lines?: number;
  style?: object;
}
export declare function Skeleton(props: SkeletonProps): React.JSX.Element;
