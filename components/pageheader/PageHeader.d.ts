import * as React from 'react';
export interface PageHeaderProps {
  title?: string;
  subtitle?: string;
  breadcrumb?: any;
  actions?: any;
  tabs?: any;
  style?: object;
}
export declare function PageHeader(props: PageHeaderProps): React.JSX.Element;
