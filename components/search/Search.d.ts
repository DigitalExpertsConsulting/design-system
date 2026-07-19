import * as React from 'react';
export interface SearchProps {
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onClear?: () => void;
  size?: 'sm' | 'md';
  style?: object;
}
export declare function Search(props: SearchProps): React.JSX.Element;
