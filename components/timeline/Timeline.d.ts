export interface TimelineProps {
  items?: Array<{ title: string; time?: string; description?: string; tone?: string }>;
  style?: object;
}
export declare function Timeline(props: TimelineProps): JSX.Element;
