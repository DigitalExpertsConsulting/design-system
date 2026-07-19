import * as React from 'react';
export interface TabsProps {
  items?: Array<string | { id: string; label: string; count?: number }>;
  active?: string;
  defaultActive?: string;
  onChange?: (id: string) => void;
  style?: object;
}
export declare function Tabs(props: TabsProps): React.JSX.Element;
