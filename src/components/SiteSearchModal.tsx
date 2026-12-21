import { ArrowRight, FileSpreadsheet, Factory, Layers, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  APPLICATIONS_SHOWCASE,
  BOARD_GRADES,
  BUYER_FAQS,
  INDUSTRY_SECTORS,
  OFFICIAL_GSM_CHART,
} from '../data/companyData';
import { RoutePath } from './Navbar';

interface SearchResult {
  id: string;
  group: 'Products' | 'Industries' | 'Applications' | 'GSM & Pages';
  title: string;
  subtitle: string;
  path: RoutePath;
  keywords: string;
  thumbnail?: string;
}

interface SiteSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: RoutePath) => void;
}

const QUICK_SEARCHES = ['Grey / Grey', 'PE Food Grade', 'Black', 'Coasters', 'GSM Chart', '2.0 mm'];

function buildSearchIndex(): SearchResult[] {
  const items: SearchResult[] = [];

  // 1. All 8 Board Grades
  for (const g of BOARD_GRADES) {
    items.push({
      id: `product-${g.id}`,
      group: 'Products',
      title: g.name,
      subtitle: `${g.thicknessRange} · ${g.gsmRange}`,
      path: `/products/${g.id}`,
      keywords: [
        g.name,
        g.shortName,
        g.categoryLabel,
        g.tagline,
        g.description,
        g.thicknessRange,
        g.gsmRange,
        g.surfaceFinish,
        ...g.applications,
      ]
        .join(' ')
        .toLowerCase(),
      thumbnail: g.image,
    });
  }

  // 2. All 6 Industry Sectors
  for (const s of INDUSTRY_SECTORS) {
    items.push({
      id: `industry-${s.id}`,
      group: 'Industries',
      title: s.title,
      subtitle: `${s.typicalCaliper} · ${s.applications.slice(0, 2).join(', ')}`,
      path: `/industries#industry-${s.id}`,
      keywords: [s.title, s.shortLabel, s.tagline, s.description, s.typicalCaliper, ...s.applications]
        .join(' ')
        .toLowerCase(),
      thumbnail: s.image,
    });
  }

  // 3. End-Use Applications
  for (const app of APPLICATIONS_SHOWCASE) {
    items.push({
      id: `app-${app.title}`,
      group: 'Applications',
      title: app.title,
      subtitle: `${app.category} · Recommended: ${app.gradeLabel}`,
      path: `/products/${app.gradeId}`,
      keywords: [app.title, app.category, app.gradeLabel].join(' ').toLowerCase(),
      thumbnail: app.image,
    });
  }

  // 4. GSM Chart & Key Pages
  items.push(
    {
      id: 'page-gsm',
      group: 'GSM & Pages',
      title: 'Official GSM Chart & Bundle Packaging',
      subtitle: '1.0 mm to 4.0 mm · Grey/Grey, White, PE, Black · ±3% tolerance',
      path: '/gsm-chart',
      keywords: [
        'gsm',
        'gms',
        'chart',
        'table',
        'thickness',
        'bundle',
        'sheets',
        'shrink wrap',
        '31x41',
        '25x36',
        'tolerance',
        'moisture',
        ...OFFICIAL_GSM_CHART.flatMap((r) => [
          `${r.mm.toFixed(1)} mm`,
          String(r.greyGrey ?? ''),
          String(r.greyWhite ?? ''),
          String(r.greyPe ?? ''),
          String(r.greyBlack ?? ''),
          r.bundleSheets,
        ]),
      ]
        .join(' ')
        .toLowerCase(),
    },
    {
      id: 'page-products',
      group: 'GSM & Pages',
      title: 'All Rigid Board Products',
      subtitle: 'Compare all 8 FSC-certified multilayer board grades',
      path: '/products',
      keywords: 'all products catalog compare boards grades kappa chipboard',
    },
    {
      id: 'page-capabilities',
      group: 'GSM & Pages',
      title: 'Manufacturing Capabilities & QA Lab',
      subtitle: '1,500–2,000 MT/mo · Greater Noida plant & micrometer lab',
      path: '/capabilities',
      keywords: 'capabilities manufacturing plant factory capacity qa lab greater noida custom sizes sheeting',
    },
    {
      id: 'page-about',
      group: 'GSM & Pages',
      title: 'About & Sustainability (Est. 2015)',
      subtitle: 'Waste-to-Wealth zero-pollution recycling & FSC™ C145729',
      path: '/about',
      keywords: 'about sustainability recycled eco fsc iso rohs vision mission company history 2015',
    },
    {
      id: 'page-contact',
      group: 'GSM & Pages',
      title: 'Contact Us & Request Quote',
      subtitle: 'Greater Noida plant, New Delhi office & swatch dispatch',
      path: '/contact',
      keywords: 'contact quote rfq price sample phone email address whatsapp delhi noida',
    },
  );

  // 5. Buyer FAQs mapped cleanly to Capabilities
  for (const faq of BUYER_FAQS) {
    items.push({
      id: `faq-${faq.q}`,
      group: 'GSM & Pages',
      title: faq.q,
      subtitle: faq.a,
      path: '/capabilities',
      keywords: `${faq.q} ${faq.a}`.toLowerCase(),
    });
  }

  return items;
}

const SEARCH_INDEX = buildSearchIndex();

function GroupIcon({ group }: { group: SearchResult['group'] }) {
  if (group === 'Products') return <Layers className="w-4 h-4 text-[#15803D]" />;
  if (group === 'Industries') return <Factory className="w-4 h-4 text-[#15803D]" />;
  if (group === 'Applications') return <Sparkles className="w-4 h-4 text-[#15803D]" />;
  return <FileSpreadsheet className="w-4 h-4 text-[#15803D]" />;
}

export function SiteSearchModal({ isOpen, onClose, onNavigate }: SiteSearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIndex(0);
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return [
        ...SEARCH_INDEX.filter((i) => i.group === 'Products').slice(0, 4),
        ...SEARCH_INDEX.filter((i) => i.id === 'page-gsm' || i.id === 'page-contact'),
      ];
    }

    const terms = trimmed.split(/\s+/).filter(Boolean);
    return SEARCH_INDEX.filter((item) => terms.every((t) => item.keywords.includes(t))).slice(0, 10);
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const selectResult = (result: SearchResult) => {
    onNavigate(result.path);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
      );
      return;
    }
    if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      selectResult(results[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-[#07130C]/65"
      role="dialog"
      aria-modal="true"
      aria-label="Search Accurate Multilayer website"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white border border-[#DCD8CE] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#E8E4DA]">
          <Search className="w-5 h-5 text-[#076AB1] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search board grades, GSM (e.g. 1320), thickness, or applications..."
            className="flex-1 text-sm sm:text-base text-[#0F291E] placeholder:text-[#7C857F] bg-transparent focus:outline-none"
            aria-label="Search products, GSM specs, industries, and pages"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-[#5B635E] hover:bg-[#F2EFE8] hover:text-[#0F291E] transition-colors cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Search Chips when empty */}
        {!query.trim() && (
          <div className="px-4 sm:px-5 py-3 bg-[#FAF9F6] border-b border-[#EFECE4] flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#646D67]">
              Quick:
            </span>
            {QUICK_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="px-2.5 py-1 text-xs font-medium text-[#0F291E] bg-white hover:bg-[#EFF6FC] border border-[#DFDBD0] hover:border-[#076AB1] rounded-md transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        )}

        {/* Live Search Results */}
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 px-4 text-center">
              <p className="text-sm font-medium text-[#0F291E]">
                No results found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-[#646D67] mt-1">
                Try searching for Grey / Grey, PE Food Grade, Black, Coasters, or 2.0 mm.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => selectResult(item)}
                    className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors cursor-pointer ${
                      isActive ? 'bg-[#EEF6F0]' : 'hover:bg-[#F7F6F2]'
                    }`}
                  >
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-11 h-9 rounded-lg object-cover shrink-0 bg-[#EAE7DF] border border-black/10"
                      />
                    ) : (
                      <div className="w-11 h-9 rounded-lg bg-[#F2EFE8] flex items-center justify-center shrink-0">
                        <GroupIcon group={item.group} />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#0F291E] truncate">
                          {item.title}
                        </span>
                        <span className="hidden sm:inline text-[10px] font-mono uppercase tracking-wider text-[#15803D] shrink-0">
                          {item.group}
                        </span>
                      </div>
                      <div className="text-xs text-[#5B635E] truncate mt-0.5">{item.subtitle}</div>
                    </div>

                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isActive ? 'text-[#15803D] translate-x-0.5' : 'text-[#9BA39D]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Keyboard Hint */}
        <div className="hidden sm:flex items-center justify-between px-5 py-2.5 bg-[#FAF9F6] border-t border-[#EFECE4] text-[11px] font-mono text-[#646D67]">
          <span>↑ ↓ to navigate · Enter to open</span>
          <span>Esc to close</span>
        </div>
      </div>
    </div>
  );
}
