import * as React from 'react';
export interface GridProps {
  columns?: number;
  minItemWidth?: number | string;
  gap?: number | string;
  style?: object;
  children?: any;
}
export declare function Grid(props: GridProps): React.JSX.Element;
