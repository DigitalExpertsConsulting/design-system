import * as React from 'react';
export interface ContainerProps {
  width?: 'marketing' | 'app' | number;
  padding?: string;
  style?: object;
  children?: any;
}
export declare function Container(props: ContainerProps): React.JSX.Element;
