import * as React from 'react';
export interface CheckboxProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  style?: object;
}
export declare function Checkbox(props: CheckboxProps): React.JSX.Element;
