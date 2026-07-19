import * as React from 'react';
export interface SplitButtonProps {
  label?: string;
  onClick?: () => void;
  items?: Array<{ id: string; label: string; danger?: boolean }>;
  onSelect?: (id: string) => void;
  variant?: 'primary' | 'secondary';
  size?: 'sm' | 'md';
  align?: 'left' | 'right';
  disabled?: boolean;
  style?: object;
}
export declare function SplitButton(props: SplitButtonProps): React.JSX.Element;
