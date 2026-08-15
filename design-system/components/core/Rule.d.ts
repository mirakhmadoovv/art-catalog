import * as React from 'react';

/** Hairline or gilded divider; `ornament` centres a brass lozenge. */
export interface RuleProps {
  gilded?: boolean;
  ornament?: boolean;
  style?: React.CSSProperties;
}
export declare function Rule(props: RuleProps): JSX.Element;
