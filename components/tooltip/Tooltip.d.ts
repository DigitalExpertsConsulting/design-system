export interface TooltipProps {
  content?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  open?: boolean;
  style?: object;
  children?: any;
}
export declare function Tooltip(props: TooltipProps): JSX.Element;
