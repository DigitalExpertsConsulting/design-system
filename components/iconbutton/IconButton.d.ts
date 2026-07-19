import * as React from 'react';
export interface IconButtonProps {
  icon?: string;
  label?: string;
  variant?: 'ghost' | 'secondary' | 'primary' | 'tinted';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  style?: object;
}
export declare function IconButton(props: IconButtonProps): React.JSX.Element;
