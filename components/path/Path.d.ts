import * as React from 'react';
export interface PathProps {
  stages?: Array<string | { label: string }>;
  current?: number;
  onSelect?: (index: number) => void;
  style?: object;
}
export declare function Path(props: PathProps): React.JSX.Element;
