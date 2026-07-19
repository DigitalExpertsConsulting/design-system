import * as React from 'react';
export interface CalendarProps {
  month?: string;
  events?: Array<{ date: string; label: string; tone?: string }>;
  onSelectDate?: (date: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  style?: object;
}
export declare function Calendar(props: CalendarProps): React.JSX.Element;
