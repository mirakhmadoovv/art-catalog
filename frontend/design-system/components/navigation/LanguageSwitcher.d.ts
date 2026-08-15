import * as React from 'react';

/** UZ / RU / EN switcher. */
export interface LanguageSwitcherProps {
  value?: string;
  languages?: string[];
  onChange?: (lang: string) => void;
  /** inline = segmented row (header); menu = compact dropdown (narrow chrome). */
  variant?: 'inline' | 'menu';
  style?: React.CSSProperties;
}
export declare function LanguageSwitcher(props: LanguageSwitcherProps): JSX.Element;
