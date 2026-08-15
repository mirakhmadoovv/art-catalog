import * as React from 'react';

/** Small uppercase status/metadata plate. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'brass' | 'oxblood' | 'verdigris' | 'lapis';
  children?: React.ReactNode;
}
export declare function Badge(props: BadgeProps): JSX.Element;
