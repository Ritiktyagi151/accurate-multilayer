import { ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export type RevealVariant = 'up' | 'left' | 'right' | 'scale';

interface ScrollRevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

const VARIANT_CLASS: Record<RevealVariant, string> = {
  up: 'reveal-up',
  left: 'reveal-left',
  right: 'reveal-right',
  scale: 'reveal-scale',
};

/**
 * Reusable scroll-triggered animation wrapper that replays smoothly
 * whenever elements re-enter the viewport on scroll.
 */
export function ScrollReveal({
  children,
  variant = 'up',
  delayMs = 0,
  className = '',
}: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`${VARIANT_CLASS[variant]} ${isVisible ? 'is-visible' : ''} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${isVisible ? delayMs : 0}ms` } : undefined}
    >
      {children}
    </div>
  );
}
