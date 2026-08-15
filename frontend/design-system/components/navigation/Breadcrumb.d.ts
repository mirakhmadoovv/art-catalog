import * as React from 'react';

export interface BreadcrumbItem { label: string; onClick?: () => void }
/** Uppercase trail separated by a small brass lozenge. */
export interface BreadcrumbProps {
  items?: BreadcrumbItem[];
  style?: React.CSSProperties;
}
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;
