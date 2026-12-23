import { useEffect, useState } from 'react';

/**
 * Brand-themed full-screen preloader with animated progress bar shown on every
 * initial website open and full browser refresh, then fades out cleanly.
 */
export function SitePreloader() {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setDone(true);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let current = 0;
    let windowLoaded = document.readyState === 'complete';
    let finished = false;
    let rafId = 0;
    let exitTimer = 0;
    let doneTimer = 0;

    const onLoad = () => {
      windowLoaded = true;
    };
    if (!windowLoaded) {
      window.addEventListener('load', onLoad, { once: true });
    }

    const startTime = performance.now();
    const minDurationMs = 950; // Long enough to be clearly visible & smooth on refresh

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const targetProgress = windowLoaded
        ? Math.min(100, (elapsed / minDurationMs) * 100)
        : Math.min(88, (elapsed / minDurationMs) * 85);

      current += (targetProgress - current) * 0.16;
      if (targetProgress >= 99.5 && current >= 96 && elapsed >= minDurationMs) {
        current = 100;
      }

      setProgress(Math.round(current));

      if (current >= 100 && !finished) {
        finished = true;
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          document.body.style.overflow = prevOverflow;
          doneTimer = window.setTimeout(() => {
            setDone(true);
          }, 380);
        }, 140);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    // Safety cap so the preloader never stalls on slow external assets
    const safetyTimer = window.setTimeout(() => {
      windowLoaded = true;
    }, 2400);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.clearTimeout(safetyTimer);
      window.removeEventListener('load', onLoad);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  if (done) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading Accurate Multilayer Papers"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07130C] px-6 transition-all duration-350 ease-out ${
        exiting ? 'opacity-0 scale-[1.02] pointer-events-none' : 'opacity-100 scale-100'
      }`}
    >
      {/* Subtle ambient glow behind logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-72 h-72 rounded-full bg-[#15803D]/18 blur-3xl"
      />

      <div className="relative z-10 flex flex-col items-center w-full max-w-[280px] sm:max-w-[320px]">
        <img
          src="/assets/accurate_logo_transparent.png"
          alt="Accurate Multilayer Papers LLP"
          className="h-24 sm:h-28 w-auto object-contain select-none logo-motion drop-shadow-[0_6px_18px_rgba(74,222,128,0.28)]"
        />

        {/* Sleek Horizontal Progress Track */}
        <div className="mt-7 w-full h-1.5 rounded-full bg-white/12 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#076AB1] via-[#15803D] to-[#4ADE80] shadow-[0_0_12px_rgba(74,222,128,0.7)] transition-[width] duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Crisp Percentage & Subtitle */}
        <div className="mt-3 w-full flex items-center justify-between text-[11px] font-mono tracking-wider uppercase">
          <span className="text-slate-300/80">Loading...</span>
          <span className="text-[#4ADE80] font-semibold tabular-nums">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
