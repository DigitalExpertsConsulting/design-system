import * as React from 'react';
export interface TreeProps {
  items?: Array<{ id: string; label: string; count?: number; children?: any[] }>;
  defaultExpanded?: string[];
  selected?: string;
  onSelect?: (id: string) => void;
  style?: object;
}
export declare function Tree(props: TreeProps): React.JSX.Element;
