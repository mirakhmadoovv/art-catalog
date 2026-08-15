import * as React from 'react';

/**
 * Sticky gallery header with wordmark, sections and the language switcher.
 * @startingPoint section="Navigation" subtitle="Sticky header with UZ/RU/EN switcher" viewport="1280x140"
 */
export interface NavBarProps {
  /** Wordmark text — the system has no logo mark; the name is set in type. */
  brand?: string;
  items?: Array<string | { value: string; label: string }>;
  active?: string;
  onNavigate?: (value: string) => void;
  lang?: string;
  onLang?: (lang: string) => void;
  /** Extra controls inserted before the language switcher. */
  right?: React.ReactNode;
  style?: React.CSSProperties;
}
export declare function NavBar(props: NavBarProps): JSX.Element;
