export interface GridProps {
  columns?: number;
  minItemWidth?: number | string;
  gap?: number | string;
  style?: object;
  children?: any;
}
export declare function Grid(props: GridProps): JSX.Element;
