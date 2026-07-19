import * as React from 'react';
export interface BreadcrumbProps {
  items?: Array<string | { label: string; href?: string }>;
  style?: object;
}
export declare function Breadcrumb(props: BreadcrumbProps): React.JSX.Element;
