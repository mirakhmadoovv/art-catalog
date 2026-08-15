import * as React from 'react';

/** Inset text field with an uppercase label above. */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  /** Lucide slug rendered inside the field. */
  icon?: string;
}
export declare function Input(props: InputProps): JSX.Element;
