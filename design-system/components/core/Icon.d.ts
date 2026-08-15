import * as React from 'react';

/** Lucide glyph rendered via CSS mask so it takes currentColor. */
export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Lucide icon slug, e.g. 'search', 'globe', 'bookmark'. */
  name: string;
  size?: number;
  /** Dim the glyph to 70% for tertiary use. */
  strokeless?: boolean;
}
export declare function Icon(props: IconProps): JSX.Element;
