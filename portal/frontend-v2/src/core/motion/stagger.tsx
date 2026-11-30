'use client';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef, type ReactNode } from 'react';
import { cn } from '../utils';

gsap.registerPlugin(useGSAP);

type StaggerProps = { children: ReactNode; className?: string; as?: 'div' | 'section' };

/**
 * Split & stagger enter: every descendant marked `data-stagger` fades up in ~100ms steps.
 * Scoped to this subtree; reverted automatically on unmount; skipped under reduced motion.
 */
export const Stagger = ({ children, className, as: Tag = 'div' }: StaggerProps) => {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-stagger]');
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion) {
        gsap.set(items, { opacity: 1 });
        return;
      }
      gsap.fromTo(
        items,
        { opacity: 0, y: 12, filter: 'blur(4px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.4, ease: 'power2.out', stagger: 0.08, clearProps: 'filter,transform' },
      );
    },
    { scope },
  );

  return (
    <Tag ref={scope} className={cn(className)}>
      {children}
    </Tag>
  );
};
