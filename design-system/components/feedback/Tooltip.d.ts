import * as React from 'react';

/** Brass-hairline tooltip shown on hover. */
export interface TooltipProps {
  label: React.ReactNode;
  side?: 'top' | 'bottom';
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Tooltip(props: TooltipProps): JSX.Element;
