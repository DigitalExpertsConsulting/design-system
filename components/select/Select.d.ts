import * as React from 'react';
export interface SelectProps {
  label?: string;
  options?: Array<string | { value: string; label: string }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  style?: object;
}
export declare function Select(props: SelectProps): React.JSX.Element;
