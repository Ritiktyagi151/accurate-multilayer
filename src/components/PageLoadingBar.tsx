import { useEffect, useRef, useState } from 'react';

interface PageLoadingBarProps {
  /** Current route path; changes trigger a crisp top loading bar sweep */
  routeKey: string;
}

/**
 * Sleek top-edge page loading bar matching the Accurate Multilayer brand palette.
 * Runs cleanly on initial page load and on every route change without blocking interaction.
 */
export function PageLoadingBar({ routeKey }: PageLoadingBarProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const isFirstMount = useRef(true);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    // Clear any in-flight sequence when navigating quickly
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setVisible(false);
      setProgress(0);
      return;
    }

    setVisible(true);
    setProgress(18);

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(fn, ms);
      timersRef.current.push(id);
    };

    schedule(() => setProgress(52), 80);
    schedule(() => setProgress(82), 230);
    schedule(() => setProgress(100), 400);
    schedule(() => setVisible(false), 660);
    schedule(() => setProgress(0), 860);

    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, [routeKey]);

  if (!visible && progress === 0) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 inset-x-0 h-[3.5px] z-[70] pointer-events-none transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div
        className="relative h-full bg-gradient-to-r from-[#076AB1] via-[#15803D] to-[#4ADE80] shadow-[0_0_12px_rgba(74,222,128,0.65)] transition-[width] duration-200 ease-out"
        style={{ width: `${progress}%` }}
      >
        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#86EFAC] shadow-[0_0_10px_2px_rgba(74,222,128,0.9)]" />
      </div>
    </div>
  );
}
