import * as React from 'react';

/**
 * Primary collection search.
 * @startingPoint section="Forms" subtitle="Catalogue search, default and hero size" viewport="700x180"
 */
export interface SearchFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** lg renders the serif hero search used on the landing page. */
  size?: 'md' | 'lg';
}
export declare function SearchField(props: SearchFieldProps): JSX.Element;
