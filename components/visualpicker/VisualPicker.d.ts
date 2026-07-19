import * as React from 'react';
export interface VisualPickerProps {
  options?: Array<{ value: string; label: string; description?: string; eyebrow?: string; meta?: string; disabled?: boolean }>;
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
  multi?: boolean;
  columns?: number;
  style?: object;
}
export declare function VisualPicker(props: VisualPickerProps): React.JSX.Element;
