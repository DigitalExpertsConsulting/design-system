export interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  label?: string;
  unit?: string;
  disabled?: boolean;
  style?: object;
}
export declare function Slider(props: SliderProps): JSX.Element;
