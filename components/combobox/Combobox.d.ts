import * as React from 'react';
export interface ComboboxProps {
  label?: string;
  placeholder?: string;
  options?: Array<string | { value: string; label: string }>;
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
  multi?: boolean;
  defaultOpen?: boolean;
  noResults?: string;
  style?: object;
}
export declare function Combobox(props: ComboboxProps): React.JSX.Element;
