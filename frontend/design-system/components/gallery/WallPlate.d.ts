import * as React from 'react';

/** Museum wall label — the tombstone data block on a work's detail page. */
export interface WallPlateRow { label: string; value: React.ReactNode }
export interface WallPlateProps {
  title?: string;
  artist?: string;
  /** Artist's life dates, rendered in parentheses. */
  dates?: string;
  medium?: string;
  dimensions?: string;
  inventory?: string;
  credit?: string;
  /** Extra label/value rows appended after the standard ones. */
  rows?: WallPlateRow[];
  /** Stack the label above its value instead of the 112px label column — for narrow / mobile layouts. */
  dense?: boolean;
  style?: React.CSSProperties;
}
export declare function WallPlate(props: WallPlateProps): JSX.Element;
