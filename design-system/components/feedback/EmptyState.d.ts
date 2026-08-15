import * as React from 'react';

/** Empty result state drawn as an empty frame on the wall. */
export interface EmptyStateProps {
  /** Lucide slug shown inside the small frame. */
  icon?: string;
  title?: React.ReactNode;
  body?: React.ReactNode;
  action?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function EmptyState(props: EmptyStateProps): JSX.Element;
