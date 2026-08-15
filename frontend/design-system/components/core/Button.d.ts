import * as React from 'react';

/**
 * Squared, uppercase-label button. The house has no rounded corners.
 * @startingPoint section="Core" subtitle="Oxblood, gilded, quiet and ghost buttons" viewport="700x200"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** primary = oxblood fill; gilded = brass hairline outline; quiet = parchment hairline; ghost = chromeless */
  variant?: 'primary' | 'gilded' | 'quiet' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  disabled?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  /** Render as another element, e.g. 'a' for a link-button. */
  as?: 'button' | 'a';
  children?: React.ReactNode;
}
export declare function Button(props: ButtonProps): JSX.Element;
