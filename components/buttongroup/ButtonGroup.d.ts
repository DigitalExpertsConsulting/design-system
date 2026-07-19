import * as React from 'react';
export interface ButtonGroupProps {
  options?: Array<string | { value: string; label: string; disabled?: boolean }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  size?: 'sm' | 'md';
  style?: object;
}
export declare function ButtonGroup(props: ButtonGroupProps): React.JSX.Element;
