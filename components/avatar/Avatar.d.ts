import * as React from 'react';
export interface AvatarProps {
  name?: string;
  src?: string;
  size?: number;
  colorIndex?: number;
  style?: object;
}
export declare function Avatar(props: AvatarProps): React.JSX.Element;
