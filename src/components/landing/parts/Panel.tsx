import type { ReactNode, Ref } from 'react';
import type { StyleVars } from '../../../data/landing/types';

export interface PanelProps {
  /** Position in the row of parts. */
  index: number;
}

export function Panel({
  index,
  name,
  className,
  style,
  ref,
  children,
}: PanelProps & {
  name: string;
  className: string;
  style?: StyleVars;
  ref?: Ref<HTMLElement>;
  children: ReactNode;
}) {
  return (
    <article className={`pn ${className}`} data-panel={index} aria-label={name} style={style} ref={ref}>
      {children}
    </article>
  );
}

export function PartName({ children }: { children: string }) {
  return <span className="nm">{children}</span>;
}
