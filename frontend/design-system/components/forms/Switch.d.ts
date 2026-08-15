import * as React from 'react';

/** Square-track toggle; the knob turns brass when on. */
export interface SwitchProps {
  label?: string;
  checked?: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
  style?: React.CSSProperties;
}
export declare function Switch(props: SwitchProps): JSX.Element;
