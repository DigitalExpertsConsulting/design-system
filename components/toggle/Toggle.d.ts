import * as React from 'react';
export interface ToggleProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  style?: object;
}
export declare function Toggle(props: ToggleProps): React.JSX.Element;
