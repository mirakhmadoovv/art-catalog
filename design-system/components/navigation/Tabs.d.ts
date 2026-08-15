import * as React from 'react';

export interface TabItem { value: string; label: string; count?: number }
/** Underlined section tabs with optional counts. */
export interface TabsProps {
  items?: Array<string | TabItem>;
  value?: string;
  onChange?: (value: string) => void;
  style?: React.CSSProperties;
}
export declare function Tabs(props: TabsProps): JSX.Element;
