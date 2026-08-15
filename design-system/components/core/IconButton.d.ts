import * as React from 'react';

/** Square icon-only control for toolbars and card overlays. */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Lucide slug, or a ReactNode glyph. */
  icon: string | React.ReactNode;
  /** Required accessible label; also the tooltip. */
  label: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'quiet' | 'solid' | 'bare';
  active?: boolean;
  disabled?: boolean;
}
export declare function IconButton(props: IconButtonProps): JSX.Element;
