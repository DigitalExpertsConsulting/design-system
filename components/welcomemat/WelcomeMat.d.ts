import * as React from 'react';
export interface WelcomeMatProps {
  open?: boolean;
  title?: string;
  subtitle?: string;
  steps?: Array<{ title: string; description?: string; done?: boolean }>;
  onClose?: () => void;
  onStep?: (index: number) => void;
  style?: object;
}
export declare function WelcomeMat(props: WelcomeMatProps): React.JSX.Element;
