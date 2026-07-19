import * as React from 'react';
export interface FileUploadProps {
  hint?: string;
  files?: Array<{ name: string; size?: string; status?: 'done' | 'uploading' | 'error'; message?: string }>;
  onFiles?: (files: File[]) => void;
  onRemove?: (index: number) => void;
  multiple?: boolean;
  accept?: string;
  style?: object;
}
export declare function FileUpload(props: FileUploadProps): React.JSX.Element;
