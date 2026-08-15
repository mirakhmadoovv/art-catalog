import * as React from 'react';

export interface SelectOption { value: string; label: string }
/** Native select styled to match Input. */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options?: Array<string | SelectOption>;
}
export declare function Select(props: SelectProps): JSX.Element;
