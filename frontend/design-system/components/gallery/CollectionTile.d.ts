import * as React from 'react';

/** Wide tile for a hall, collection or exhibition. */
export interface CollectionTileProps {
  title: string;
  /** Eyebrow above the title, e.g. 'Выставка'. */
  subtitle?: string;
  count?: React.ReactNode;
  image?: string;
  height?: number;
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function CollectionTile(props: CollectionTileProps): JSX.Element;
