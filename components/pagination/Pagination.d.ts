import * as React from 'react';
export interface PaginationProps {
  page?: number;
  totalPages?: number;
  onChange?: (page: number) => void;
  style?: object;
}
export declare function Pagination(props: PaginationProps): React.JSX.Element;
