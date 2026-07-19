import * as React from 'react';
export interface ButtonProps {
  variant?: 'primary' | 'gradient' | 'secondary' | 'tinted' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  onClick?: () => void;
  style?: object;
  children?: any;
}
export declare function Button(props: ButtonProps): React.JSX.Element;
