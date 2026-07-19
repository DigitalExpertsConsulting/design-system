import * as React from 'react';
export interface MenuProps {
  items?: Array<'-' | { heading: string } | { id?: string; label: string; shortcut?: string; danger?: boolean; disabled?: boolean; selected?: boolean }>;
  onSelect?: (id: string) => void;
  width?: number | string;
  style?: object;
}
export declare function Menu(props: MenuProps): React.JSX.Element;
