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
  /** 표 최소 폭(px). 지정하면 컬럼이 눌리는 대신 컨테이너 안에서 가로 스크롤된다 */
  minWidth?: number | string;
  /** 가로 스크롤 컨테이너 스타일 */
  wrapperStyle?: object;
  /** <table> 스타일 */
  style?: object;
}
export declare function Table(props: TableProps): React.JSX.Element;
