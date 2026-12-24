import { m, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';

/** Fades content up once when it scrolls into view. Put static transforms on a child, not on this element. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return <div className={className}>{children}</div>;

  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      // A share of the element (amount: 0.15) can never be reached by a tall block in a very short, zoomed-in window.
      viewport={{ once: true, amount: 'some', margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
