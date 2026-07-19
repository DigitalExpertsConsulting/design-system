import * as React from 'react';
export interface ChipProps {
  tone?: 'brand' | 'neutral' | 'purple' | 'teal' | 'pink' | 'orange' | 'success' | 'indigo' | 'sky' | 'lime' | 'gold';
  onDelete?: () => void;
  disabled?: boolean;
  style?: object;
  children?: any;
}
export declare function Chip(props: ChipProps): React.JSX.Element;
