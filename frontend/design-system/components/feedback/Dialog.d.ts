import * as React from 'react';

/** Centred modal over a blurred espresso scrim. */
export interface DialogProps {
  open?: boolean;
  title?: React.ReactNode;
  eyebrow?: string;
  onClose?: () => void;
  /** Action row, right-aligned. */
  footer?: React.ReactNode;
  width?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function Dialog(props: DialogProps): JSX.Element;
