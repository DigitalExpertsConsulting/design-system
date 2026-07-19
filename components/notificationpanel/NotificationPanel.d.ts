import * as React from 'react';
export interface NotificationPanelProps {
  title?: string;
  items?: Array<{ title: string; description?: string; time?: string; unread?: boolean; tone?: string }>;
  onRead?: (index: number) => void;
  onReadAll?: () => void;
  onClose?: () => void;
  width?: number;
  emptyText?: string;
  style?: object;
}
export declare function NotificationPanel(props: NotificationPanelProps): React.JSX.Element;
