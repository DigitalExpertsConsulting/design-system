import * as React from 'react';
export interface FormFieldProps {
  label?: string;
  required?: boolean;
  error?: string;
  helper?: string;
  style?: object;
  children?: any;
}
export declare function FormField(props: FormFieldProps): React.JSX.Element;
