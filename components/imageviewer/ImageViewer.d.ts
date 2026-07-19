import * as React from 'react';
export interface ImageViewerProps {
  open?: boolean;
  images?: Array<{ src?: string; label?: string }>;
  defaultIndex?: number;
  index?: number;
  onChange?: (index: number) => void;
  onClose?: () => void;
  style?: object;
}
export declare function ImageViewer(props: ImageViewerProps): React.JSX.Element;
