import * as React from 'react';

/** Gilded picture frame with a mat. Renders a textured empty mat when no src is given. */
export interface ImageFrameProps {
  src?: string;
  alt?: string;
  /** Frame aspect-ratio (the outer shape), e.g. '4 / 3'. Keep it uniform across a grid. */
  ratio?: string;
  /** The work's own ratio (w/h, e.g. 1.59 or '4 / 5'). Letterboxes it inside the frame so
   *  a mixed-ratio set still lines up — the mat absorbs the difference. */
  contain?: number | string;
  /** Draw the 10px mat inside the frame. */
  mat?: boolean;
  /** Brass hairline instead of parchment hairline. */
  gild?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function ImageFrame(props: ImageFrameProps): JSX.Element;
