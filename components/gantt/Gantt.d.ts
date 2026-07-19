import * as React from 'react';
export interface GanttProps {
  tasks?: Array<{ label: string; start: string; end: string; tone?: string; progress?: number }>;
  start?: string;
  end?: string;
  today?: string;
  labelWidth?: number;
  rowHeight?: number;
  style?: object;
}
export declare function Gantt(props: GanttProps): React.JSX.Element;
