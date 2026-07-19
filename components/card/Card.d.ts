import * as React from 'react';
export interface CardProps {
  title?: string;
  subtitle?: string;
  actions?: any;
  footer?: any;
  padding?: number | string;
  style?: object;
  children?: any;
}
export declare function Card(props: CardProps): React.JSX.Element;
