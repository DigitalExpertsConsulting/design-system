import * as React from 'react';
export interface AccordionProps {
  items?: Array<{ id: string; title: string; content?: any }>;
  defaultOpen?: string;
  allowMultiple?: boolean;
  style?: object;
}
export declare function Accordion(props: AccordionProps): React.JSX.Element;
