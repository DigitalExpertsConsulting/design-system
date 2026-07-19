export interface DatePickerProps {
  value?: string;
  defaultValue?: string;
  onChange?: (date: string) => void;
  style?: object;
}
export declare function DatePicker(props: DatePickerProps): JSX.Element;
