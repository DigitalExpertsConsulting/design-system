import * as React from 'react';
export interface BadgeProps {
  tone?: 'brand' | 'neutral' | 'success' | 'warning' | 'danger' | 'purple' | 'teal' | 'pink' | 'orange' | 'indigo' | 'sky' | 'lime' | 'gold' | 'conditional' | 'exempted' | 'emergency' | 'verifyPending' | 'expired';
  solid?: boolean;
  dot?: boolean;
  style?: object;
  children?: any;
}
export declare function Badge(props: BadgeProps): React.JSX.Element;
