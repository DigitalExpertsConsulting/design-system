import * as React from 'react';
export interface StepsProps {
  items?: Array<string | { label: string; description?: string }>;
  current?: number;
  style?: object;
}
export declare function Steps(props: StepsProps): React.JSX.Element;
