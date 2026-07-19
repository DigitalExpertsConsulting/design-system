import * as React from 'react';
export interface InputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  type?: string;
  error?: string;
  helper?: string;
  disabled?: boolean;
  style?: object;
}
export declare function Input(props: InputProps): React.JSX.Element;
