import * as React from 'react';
export interface DropdownProps {
  label?: string;
  items?: Array<'-' | { id: string; label: string; danger?: boolean; disabled?: boolean }>;
  onSelect?: (id: string) => void;
  align?: 'left' | 'right';
  defaultOpen?: boolean;
  style?: object;
}
export declare function Dropdown(props: DropdownProps): React.JSX.Element;
