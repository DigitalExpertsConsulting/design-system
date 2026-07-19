import * as React from 'react';
export interface StackProps {
  direction?: 'row' | 'column';
  gap?: number | string;
  align?: string;
  justify?: string;
  wrap?: boolean;
  style?: object;
  children?: any;
}
export declare function Stack(props: StackProps): React.JSX.Element;
