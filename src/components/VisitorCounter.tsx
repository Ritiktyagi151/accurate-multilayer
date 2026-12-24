import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { fetchVisitorCount } from '../utils/visitorTracker';

const numberFormatter = new Intl.NumberFormat('en-US');

export function VisitorCounter() {
  const { t } = useLanguage();
  const [total, setTotal] = useState<number | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    void fetchVisitorCount().then((result) => {
      if (!active) return;
      setTotal(result.total);
      setLoaded(true);
    });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className="inline-flex items-baseline gap-3 px-4 py-2.5 rounded-lg bg-white border border-[#E2DFD7]"
      aria-live="polite"
    >
      <span className="text-xs font-medium uppercase tracking-[0.08em] text-[#5B635E]">
        {t.visitorCounter.label}
      </span>
      <span
        data-no-translate
        className="font-mono text-lg font-semibold text-[#0F291E] tabular-nums min-w-[3ch] text-right"
      >
        {!loaded ? '…' : total !== null ? numberFormatter.format(total) : '—'}
      </span>
    </div>
  );
}
