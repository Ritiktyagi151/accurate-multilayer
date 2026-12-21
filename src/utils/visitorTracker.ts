const SESSION_TRACKED_KEY = 'aml_visit_tracked';

export interface VisitorCountResult {
  total: number | null;
  configured: boolean;
}

let inflightTrackPromise: Promise<VisitorCountResult> | null = null;
let cachedCount: VisitorCountResult | null = null;

function hasTrackedInCurrentSession(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_TRACKED_KEY) === '1';
  } catch {
    return false;
  }
}

function markTrackedInCurrentSession() {
  try {
    window.sessionStorage.setItem(SESSION_TRACKED_KEY, '1');
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
}

/**
 * Fires once per browser session across the entire website without blocking render or SEO.
 * Server enforces 24-hour HTTP-only cookie deduplication and MongoDB persistence.
 */
export function trackWebsiteVisit(): Promise<VisitorCountResult> {
  if (typeof window === 'undefined') {
    return Promise.resolve({ total: null, configured: false });
  }

  if (inflightTrackPromise) {
    return inflightTrackPromise;
  }

  if (hasTrackedInCurrentSession()) {
    return fetchVisitorCount();
  }

  inflightTrackPromise = fetch('/api/visitors/track', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
      'X-Requested-With': 'fetch',
    },
  })
    .then(async (res) => {
      const data = (await res.json()) as Partial<VisitorCountResult>;
      const result: VisitorCountResult = {
        total: typeof data.total === 'number' && Number.isFinite(data.total) ? data.total : null,
        configured: Boolean(data.configured),
      };
      if (res.ok && result.configured) {
        markTrackedInCurrentSession();
        cachedCount = result;
      }
      return result;
    })
    .catch(() => ({ total: null, configured: false }))
    .finally(() => {
      inflightTrackPromise = null;
    });

  return inflightTrackPromise;
}

/**
 * Retrieves the latest total website visitor count for the Contact Us page.
 * Awaits any in-flight visit tracking request so initial /contact loads stay accurate.
 */
export async function fetchVisitorCount(): Promise<VisitorCountResult> {
  if (inflightTrackPromise) {
    return inflightTrackPromise;
  }

  try {
    const res = await fetch('/api/visitors/count', {
      method: 'GET',
      credentials: 'same-origin',
      cache: 'no-store',
    });
    const data = (await res.json()) as Partial<VisitorCountResult>;
    const result: VisitorCountResult = {
      total: typeof data.total === 'number' && Number.isFinite(data.total) ? data.total : null,
      configured: Boolean(data.configured),
    };
    if (res.ok) {
      cachedCount = result;
    }
    return result;
  } catch {
    return cachedCount ?? { total: null, configured: false };
  }
}

/**
 * Schedules visitor tracking after initial paint so LCP and SEO crawling are unaffected.
 */
export function scheduleVisitTracking(): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  let cancelled = false;
  const run = () => {
    if (!cancelled) {
      void trackWebsiteVisit();
    }
  };

  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(run, { timeout: 1500 });
    return () => {
      cancelled = true;
      window.cancelIdleCallback(id);
    };
  }

  const timer = window.setTimeout(run, 400);
  return () => {
    cancelled = true;
    window.clearTimeout(timer);
  };
}
