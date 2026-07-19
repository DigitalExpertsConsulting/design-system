import * as React from 'react';
export interface RadioProps {
  options?: Array<string | { value: string; label: string; disabled?: boolean }>;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  direction?: 'row' | 'column';
  disabled?: boolean;
  style?: object;
}
export declare function Radio(props: RadioProps): React.JSX.Element;
