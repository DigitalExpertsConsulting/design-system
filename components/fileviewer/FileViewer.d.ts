import * as React from 'react';
export interface FileViewerProps {
  open?: boolean;
  name?: string;
  meta?: string;
  page?: number;
  totalPages?: number;
  onPage?: (page: number) => void;
  onDownload?: () => void;
  onClose?: () => void;
  style?: object;
  children?: any;
}
export declare function FileViewer(props: FileViewerProps): React.JSX.Element;
