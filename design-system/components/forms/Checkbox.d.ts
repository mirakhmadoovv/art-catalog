import * as React from 'react';

/** Facet checkbox with an optional right-aligned result count. */
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  /** Result count shown in mono at the right — the catalogue facet pattern. */
  count?: number | string;
}
export declare function Checkbox(props: CheckboxProps): JSX.Element;
