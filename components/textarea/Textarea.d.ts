import * as React from 'react';
export interface TextareaProps {
  label?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  rows?: number;
  error?: string;
  helper?: string;
  disabled?: boolean;
  maxLength?: number;
  style?: object;
}
export declare function Textarea(props: TextareaProps): React.JSX.Element;
