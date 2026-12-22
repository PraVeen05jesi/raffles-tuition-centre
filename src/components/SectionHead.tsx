import type { ReactNode } from 'react';
import './section-head.css';

interface SectionHeadProps {
  eyebrow: string;
  heading: string;
  headingId: string;
  marginNote?: string;
  children: ReactNode;
}

export function SectionHead({
  eyebrow,
  heading,
  headingId,
  marginNote,
  children,
}: SectionHeadProps) {
  return (
    <div className="sec__head">
      <div className="sec__head-inner">
        <div className="sec__head-left" data-anim="head-left">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={headingId}>{heading}</h2>
        </div>
        <div className="sec__head-right" data-anim="head-right">
          {children}
        </div>
      </div>
      {marginNote && <p className="margin-note">{marginNote}</p>}
    </div>
  );
}
