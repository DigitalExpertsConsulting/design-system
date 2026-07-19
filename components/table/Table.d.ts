import * as React from 'react';
export interface TableProps {
  columns?: Array<string | { key: string; label: string; align?: 'left' | 'center' | 'right'; sortable?: boolean }>;
  rows?: Array<Record<string, any>>;
  compact?: boolean;
  sortKey?: string;
  sortDir?: 'asc' | 'desc';
  onSort?: (key: string, dir: 'asc' | 'desc') => void;
  defaultSortKey?: string;
  defaultSortDir?: 'asc' | 'desc';
  style?: object;
}
export declare function Table(props: TableProps): React.JSX.Element;
