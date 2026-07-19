import * as React from 'react';
export interface VerticalNavProps {
  groups?: Array<{ label?: string; items: Array<{ id: string; label: string; badge?: string }> }>;
  active?: string;
  onNavigate?: (id: string) => void;
  style?: object;
}
export declare function VerticalNav(props: VerticalNavProps): React.JSX.Element;
