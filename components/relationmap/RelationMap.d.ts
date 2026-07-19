import * as React from 'react';
export interface RelationMapProps {
  nodes?: Array<{ id: string; label: string; sublabel?: string; tone?: 'brand' | 'light' | 'neutral' | 'purple' | 'teal' | 'orange' }>;
  links?: Array<{ from: string; to: string; label?: string; strong?: boolean; dashed?: boolean }>;
  center?: string;
  layout?: 'flow' | 'radial';
  width?: number;
  height?: number;
  style?: object;
}
export declare function RelationMap(props: RelationMapProps): React.JSX.Element;
