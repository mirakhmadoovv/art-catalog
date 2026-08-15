import * as React from 'react';

/**
 * Framed work + wall label. The catalogue's primary object.
 * @startingPoint section="Gallery" subtitle="Framed artwork card with wall label" viewport="700x400"
 */
export interface ArtworkCardProps {
  title: string;
  artist?: string;
  year?: string | number;
  medium?: string;
  /** Inventory number, shown in mono at the right of the plate line. */
  inventory?: string;
  image?: string;
  /** Frame shape — keep uniform across a grid. */
  ratio?: string;
  /** The work's own ratio (w/h); letterboxed inside the frame. */
  contain?: number | string;
  /** Rows of title height held open so cards in a row align. Default 2. */
  reserveTitleLines?: number;
  /** Usually a <Badge>. Pinned top-left over the frame. */
  badge?: React.ReactNode;
  /** IconButtons revealed on hover, bottom-right of the frame. */
  actions?: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}
export declare function ArtworkCard(props: ArtworkCardProps): JSX.Element;
