import * as React from 'react';
export interface DuelingPicklistProps {
  options?: Array<string | { value: string; label: string }>;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  titles?: [string, string];
  height?: number;
  style?: object;
}
export declare function DuelingPicklist(props: DuelingPicklistProps): React.JSX.Element;
