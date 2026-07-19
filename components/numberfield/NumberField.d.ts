import * as React from 'react';
export interface NumberFieldProps {
  label?: string;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  style?: object;
}
export declare function NumberField(props: NumberFieldProps): React.JSX.Element;
