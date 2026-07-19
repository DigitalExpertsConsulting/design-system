import * as React from 'react';
export interface IconProps {
  name?: string;
  size?: number;
  variant?: 'regular' | 'filled';
  color?: string;
  style?: object;
}
export declare function Icon(props: IconProps): React.JSX.Element;
