import {
  ArrowRight,
  Check,
  ChevronDown,
  Factory,
  FileSpreadsheet,
  Layers,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS, useLanguage } from '../context/LanguageContext';
import { BOARD_GRADES, COMPANY_INFO, INDUSTRY_SECTORS } from '../data/companyData';
import { COUNTRIES } from '../data/countries';
import {
  getSearchResults,
  QUICK_SEARCHES,
  SearchResult,
  SearchResultGroup,
} from '../data/searchIndex';
import { BrandLogo } from './BrandLogo';
import { CountryFlag } from './CountryFlag';

export type RoutePath =
  | '/'
  | '/products'
  | `/products/${string}`
  | '/industries'
  | `/industries#${string}`
  | '/capabilities'
  | '/gsm-chart'
  | '/exhibitions'
  | '/blog'
  | `/blog/${string}`
  | '/careers'
  | '/about'
  | '/contact';

type MainProductCategory = 'accurate-board' | 'rigid-coaster';
type OpenMenuType = 'products' | 'industries' | null;

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: RoutePath) => void;
  onOpenQuoteModal: () => void;
  searchFocusSignal?: number;
}

function SearchGroupIcon({ group }: { group: SearchResultGroup }) {
  if (group === 'Products') return <Layers className="w-3.5 h-3.5 text-[#15803D]" />;
  if (group === 'Industries') return <Factory className="w-3.5 h-3.5 text-[#15803D]" />;
  if (group === 'Applications') return <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />;
  return <FileSpreadsheet className="w-3.5 h-3.5 text-[#15803D]" />;
}

const TOP_NAV_ITEMS: {
  key: 'exhibitions' | 'careers';
  path: RoutePath;
}[] = [
  { key: 'exhibitions', path: '/exhibitions' },
  { key: 'careers', path: '/careers' },
];

const NAV_ITEMS: {
  key: 'home' | 'about' | 'products' | 'industries' | 'capabilities' | 'gsmChart' | 'contact';
  path: RoutePath;
  dropdownType?: 'products' | 'industries';
}[] = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'products', path: '/products', dropdownType: 'products' },
  { key: 'industries', path: '/industries', dropdownType: 'industries' },
  { key: 'capabilities', path: '/capabilities' },
  { key: 'gsmChart', path: '/gsm-chart' },
  { key: 'contact', path: '/contact' },
];

// Exact hierarchy from Accurate Multilayer official catalog
const ACCURATE_BOARD_IDS = [
  'grey-grey',
  'white-grey',
  'pe-food-grey',
  'black-grey',
  'both-kraft',
  'both-duplex',
  'both-black',
];

const ACCURATE_BOARD_GRADES = ACCURATE_BOARD_IDS.map((id) =>
  BOARD_GRADES.find((g) => g.id === id)!,
).filter(Boolean);

const COASTER_GRADE = BOARD_GRADES.find((g) => g.id === 'rigid-coasters')!;

const DROPDOWN_LABELS: Record<string, string> = {
  'grey-grey': 'Grey / Grey',
  'white-grey': 'White / Grey',
  'pe-food-grey': 'PE (Food Grade) / Grey',
  'black-grey': 'Black / Grey',
  'both-kraft': 'Both Side Kraft',
  'both-duplex': 'Both Side Duplex',
  'both-black': 'Both Side Black',
};

export function Navbar({
  currentPath,
  onNavigate,
  onOpenQuoteModal,
  searchFocusSignal = 0,
}: NavbarProps) {
  const { language, setLanguage, country, setCountry, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const [mobileCountriesOpen, setMobileCountriesOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState('');
  const [openMenu, setOpenMenu] = useState<OpenMenuType>(null);
  const [activeCategory, setActiveCategory] = useState<MainProductCategory>('accurate-board');
  const [scrolled, setScrolled] = useState(false);
  const [inlineSearchOpen, setInlineSearchOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearchIndex, setActiveSearchIndex] = useState(0);
  const closeTimerRef = useRef<number | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const countrySearchRef = useRef<HTMLInputElement | null>(null);
  const inlineSearchWrapRef = useRef<HTMLDivElement | null>(null);
  const inlineSearchInputRef = useRef<HTMLInputElement | null>(null);
  const mobileSearchWrapRef = useRef<HTMLDivElement | null>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement | null>(null);

  const isDarkHeroRoute =
    currentPath === '/' ||
    currentPath === '/industries' ||
    currentPath === '/capabilities' ||
    currentPath === '/contact' ||
    currentPath === '/gsm-chart' ||
    currentPath === '/exhibitions' ||
    currentPath === '/blog' ||
    currentPath.startsWith('/blog/') ||
    currentPath === '/careers';

  // Keep navbar transparency intact even when hovering Products / Industries dropdowns
  const isTransparent = isDarkHeroRoute && !scrolled && !mobileOpen && !mobileSearchOpen;

  const searchResults = useMemo(() => getSearchResults(searchQuery, 8), [searchQuery]);

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.languageLabel.toLowerCase().includes(q),
    );
  }, [countryQuery]);

  const popularCountries = useMemo(
    () => (countryQuery.trim() ? [] : filteredCountries.filter((c) => c.featured)),
    [countryQuery, filteredCountries],
  );

  const otherCountries = useMemo(
    () => (countryQuery.trim() ? filteredCountries : filteredCountries.filter((c) => !c.featured)),
    [countryQuery, filteredCountries],
  );

  const isActive = (path: RoutePath) => {
    const cleanPath = path.split('#')[0];
    if (cleanPath === '/') return currentPath === '/';
    return currentPath === cleanPath || currentPath.startsWith(`${cleanPath}/`);
  };

  const openDropdown = (type: 'products' | 'industries') => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (type === 'products') {
      if (currentPath === '/products/rigid-coasters') {
        setActiveCategory('rigid-coaster');
      } else {
        setActiveCategory('accurate-board');
      }
    }
    setOpenMenu(type);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
      closeTimerRef.current = null;
    }, 160);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setLangMenuOpen(false);
        setInlineSearchOpen(false);
        setMobileSearchOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (langMenuRef.current && !langMenuRef.current.contains(target)) {
        setLangMenuOpen(false);
      }
      if (inlineSearchWrapRef.current && !inlineSearchWrapRef.current.contains(target)) {
        setInlineSearchOpen(false);
      }
      if (mobileSearchWrapRef.current && !mobileSearchWrapRef.current.contains(target)) {
        setMobileSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('mousedown', onPointerDown);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!langMenuOpen) {
      setCountryQuery('');
      return;
    }
    const timer = window.setTimeout(() => countrySearchRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [langMenuOpen]);

  useEffect(() => {
    setActiveSearchIndex(0);
  }, [searchQuery]);

  useEffect(() => {
    if (!inlineSearchOpen) return;
    const timer = window.setTimeout(() => inlineSearchInputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [inlineSearchOpen]);

  useEffect(() => {
    if (!mobileSearchOpen) return;
    const timer = window.setTimeout(() => mobileSearchInputRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [mobileSearchOpen]);

  useEffect(() => {
    if (searchFocusSignal === 0) return;
    setOpenMenu(null);
    setLangMenuOpen(false);
    if (window.innerWidth >= 1024) {
      setInlineSearchOpen(true);
    } else {
      setMobileOpen(false);
      setMobileSearchOpen(true);
    }
  }, [searchFocusSignal]);

  const handleSelectSearchResult = (result: SearchResult) => {
    setInlineSearchOpen(false);
    setMobileSearchOpen(false);
    setMobileOpen(false);
    setSearchQuery('');
    setActiveSearchIndex(0);
    onNavigate(result.path as RoutePath);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setInlineSearchOpen(false);
      setMobileSearchOpen(false);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveSearchIndex((prev) =>
        searchResults.length > 0 ? (prev + 1) % searchResults.length : 0,
      );
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveSearchIndex((prev) =>
        searchResults.length > 0 ? (prev - 1 + searchResults.length) % searchResults.length : 0,
      );
      return;
    }
    if (e.key === 'Enter' && searchResults[activeSearchIndex]) {
      e.preventDefault();
      handleSelectSearchResult(searchResults[activeSearchIndex]);
    }
  };

  const handleLinkClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    setMobileProductsOpen(false);
    setMobileIndustriesOpen(false);
    setOpenMenu(null);
    onNavigate(path);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#07100B]/70 via-[#07100B]/28 to-transparent border-b border-transparent'
          : 'bg-white/88 backdrop-blur-md border-b border-[#E2DFD7]/85 shadow-sm'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 h-[80px] lg:h-[98px] flex items-center gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Full-Height Standalone Official Transparent PNG Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center shrink-0 rounded-xl py-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#076AB1]"
          aria-label="Accurate Multilayer Papers LLP Home"
        >
          <BrandLogo inverted={isTransparent} />
        </a>

        {/* Two-Tier Right Navigation Stack (38px Top Bar + 60px Main Nav = 98px Balanced Height) */}
        <div className="flex-1 min-w-0 h-full flex flex-col justify-center lg:justify-between">
          {/* Tier 1: Top Utility Bar — Left: Contact Details | Right: Exhibitions, Blog, Careers, Country Flag & Search */}
          <div
            className={`hidden lg:flex h-[38px] items-center justify-between gap-4 border-b transition-colors duration-200 ${
              isTransparent ? 'border-white/18' : 'border-[#E6E2D8]'
            }`}
          >
            {/* Left Quick Company Details (Phone, Sales Email, Plant Location) */}
            <div
              className={`flex items-center gap-4 min-w-0 text-[12px] font-medium ${
                isTransparent ? 'text-white/85' : 'text-[#4A524D]'
              }`}
            >
              <a
                href={`tel:${COMPANY_INFO.phones[0].replace(/[^+\d]/g, '')}`}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                  isTransparent ? 'hover:text-white' : 'hover:text-[#076AB1]'
                } ${inlineSearchOpen ? 'hidden xl:inline-flex' : 'inline-flex'}`}
              >
                <Phone
                  className={`w-3.5 h-3.5 shrink-0 ${
                    isTransparent ? 'text-[#4ADE80]' : 'text-[#15803D]'
                  }`}
                />
                <span className="font-mono text-[11.5px] tabular-nums">
                  {COMPANY_INFO.phones[0]}
                </span>
              </a>

              {!inlineSearchOpen && (
                <>
                  <a
                    href={`mailto:${COMPANY_INFO.emails[1]}`}
                    className={`hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                      isTransparent ? 'hover:text-white' : 'hover:text-[#076AB1]'
                    }`}
                  >
                    <Mail
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isTransparent ? 'text-[#4ADE80]' : 'text-[#076AB1]'
                      }`}
                    />
                    <span>{COMPANY_INFO.emails[1]}</span>
                  </a>

                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open location in Google Maps"
                    className={`hidden 2xl:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
                      isTransparent
                        ? 'text-white/75 hover:text-white'
                        : 'text-[#5B635E] hover:text-[#076AB1]'
                    }`}
                  >
                    <MapPin
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isTransparent ? 'text-[#4ADE80]' : 'text-[#15803D]'
                      }`}
                    />
                    <span>Greater Noida, India</span>
                  </a>
                </>
              )}
            </div>

            {/* Right Utility Links + Divider + Country Selector & Search */}
            <div className="flex items-center gap-4 xl:gap-5 shrink-0">
              <nav
                className={`flex items-center gap-4 xl:gap-5 text-[12.5px] font-medium ${
                  isTransparent ? 'text-white/90' : 'text-[#4A524D]'
                }`}
                aria-label="Company & Media Navigation"
              >
                {TOP_NAV_ITEMS.map((item) => {
                  const active = isActive(item.path);
                  return (
                    <a
                      key={item.path}
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      aria-current={active ? 'page' : undefined}
                      className={`whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#076AB1] rounded-xs ${
                        active
                          ? isTransparent
                            ? 'text-[#4ADE80] font-semibold'
                            : 'text-[#076AB1] font-semibold'
                          : isTransparent
                            ? 'hover:text-white'
                            : 'hover:text-[#076AB1]'
                      }`}
                    >
                      {t.nav[item.key]}
                    </a>
                  );
                })}
              </nav>

              <span
                className={`h-3.5 w-px shrink-0 ${isTransparent ? 'bg-white/25' : 'bg-[#D8D3C8]'}`}
                aria-hidden="true"
              />

              <div className="flex items-center gap-2 shrink-0">
              {/* Desktop Country & Language Selector with Flags */}
              <div ref={langMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setLangMenuOpen((open) => !open)}
                  aria-haspopup="listbox"
                  aria-expanded={langMenuOpen}
                  aria-label={`${t.nav.selectCountry}: ${country.name}`}
                  title={`${country.name} (${country.code.toUpperCase()})`}
                  className={`inline-flex items-center gap-1.5 h-[26px] px-2.5 text-[11.5px] font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#076AB1] ${
                    isTransparent
                      ? 'text-white bg-white/14 hover:bg-white/24 border-white/28'
                      : 'text-[#0F291E] bg-[#F7F6F2] hover:border-[#076AB1] border-[#DCD8CE]'
                  }`}
                >
                  <CountryFlag
                    code={country.code}
                    emoji={country.emoji}
                    alt={country.name}
                    className="w-[16px] h-[12px]"
                  />
                  <span className="uppercase tracking-wide">{country.code}</span>
                  <ChevronDown
                    className={`w-2.5 h-2.5 transition-transform duration-150 ${
                      isTransparent ? 'text-white/80' : 'text-[#5B635E]'
                    } ${langMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {langMenuOpen && (
                  <div
                    role="dialog"
                    aria-label={t.nav.selectCountry}
                    className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white rounded-xl border border-[#DCD8CE] shadow-2xl shadow-[#0F291E]/14 overflow-hidden z-50"
                  >
                    <div className="p-2.5 bg-[#FAF9F6] border-b border-[#ECE8DF]">
                      <div className="flex items-center justify-between gap-2 mb-2 px-0.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#5B635E]">
                          {t.nav.language}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#0F291E]">
                          <CountryFlag
                            code={country.code}
                            emoji={country.emoji}
                            className="w-4 h-3"
                          />
                          <span className="truncate max-w-[140px]">{country.name}</span>
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        {LANGUAGE_OPTIONS.map((opt) => {
                          const isLangActive = language === opt.code;
                          return (
                            <button
                              key={opt.code}
                              type="button"
                              onClick={() => setLanguage(opt.code)}
                              className={`py-1.5 px-2.5 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                                isLangActive
                                  ? 'bg-[#076AB1] text-white border-[#076AB1]'
                                  : 'bg-white text-[#3F4541] border-[#DCD8CE] hover:border-[#076AB1]'
                              }`}
                            >
                              {opt.nativeLabel}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-2 border-b border-[#ECE8DF]">
                      <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#F7F6F2] border border-[#E2DFD7] focus-within:border-[#076AB1]">
                        <Search className="w-3.5 h-3.5 text-[#076AB1] shrink-0" />
                        <input
                          ref={countrySearchRef}
                          type="search"
                          value={countryQuery}
                          onChange={(e) => setCountryQuery(e.target.value)}
                          placeholder={t.nav.searchCountry}
                          className="w-full text-xs text-[#0F291E] placeholder:text-[#7C857F] bg-transparent focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="max-h-72 overflow-y-auto py-1.5">
                      {filteredCountries.length === 0 ? (
                        <div className="px-4 py-6 text-center text-xs text-[#5B635E]">
                          {t.nav.noCountryFound}
                        </div>
                      ) : (
                        <>
                          {popularCountries.length > 0 && (
                            <div className="pb-1.5 mb-1.5 border-b border-[#F0EDE6]">
                              <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#646D67]">
                                {t.nav.popularCountries}
                              </div>
                              {popularCountries.map((c) => {
                                const isSelected = c.code === country.code;
                                return (
                                  <button
                                    key={`pop-${c.code}`}
                                    type="button"
                                    onClick={() => {
                                      setCountry(c.code);
                                      setLangMenuOpen(false);
                                    }}
                                    className={`w-full px-3 py-1.5 text-left text-xs flex items-center gap-2.5 transition-colors cursor-pointer ${
                                      isSelected
                                        ? 'bg-[#EFF6FC] text-[#076AB1] font-semibold'
                                        : 'text-[#1A1D1B] hover:bg-[#F7F6F2]'
                                    }`}
                                  >
                                    <CountryFlag code={c.code} emoji={c.emoji} />
                                    <span className="flex-1 truncate">{c.name}</span>
                                    <span className="text-[10px] text-[#646D67] truncate max-w-[85px]">
                                      {c.languageLabel}
                                    </span>
                                    {isSelected && (
                                      <Check className="w-3.5 h-3.5 text-[#076AB1] shrink-0" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          {!countryQuery.trim() && (
                            <div className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#646D67]">
                              {t.nav.allCountries} ({otherCountries.length})
                            </div>
                          )}
                          {otherCountries.map((c) => {
                            const isSelected = c.code === country.code;
                            return (
                              <button
                                key={c.code}
                                type="button"
                                onClick={() => {
                                  setCountry(c.code);
                                  setLangMenuOpen(false);
                                }}
                                className={`w-full px-3 py-1.5 text-left text-xs flex items-center gap-2.5 transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#EFF6FC] text-[#076AB1] font-semibold'
                                    : 'text-[#1A1D1B] hover:bg-[#F7F6F2]'
                                }`}
                              >
                                <CountryFlag code={c.code} emoji={c.emoji} />
                                <span className="flex-1 truncate">{c.name}</span>
                                <span className="text-[10px] text-[#646D67] truncate max-w-[85px]">
                                  {c.languageLabel}
                                </span>
                                {isSelected && (
                                  <Check className="w-3.5 h-3.5 text-[#076AB1] shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Inline Expandable Desktop Search (no modal popup) */}
              <div ref={inlineSearchWrapRef} className="relative">
                {!inlineSearchOpen ? (
                  <button
                    type="button"
                    onClick={() => {
                      setLangMenuOpen(false);
                      setOpenMenu(null);
                      setInlineSearchOpen(true);
                    }}
                    className={`inline-flex items-center gap-1.5 h-[26px] px-2.5 text-[11.5px] font-medium border rounded-md transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#076AB1] ${
                      isTransparent
                        ? 'text-white bg-white/14 hover:bg-white/24 border-white/28'
                        : 'text-[#3F4541] bg-[#F7F6F2] hover:border-[#076AB1] hover:text-[#076AB1] border-[#DCD8CE]'
                    }`}
                    aria-label={t.nav.search}
                    aria-expanded={false}
                    title="Search (Ctrl+K)"
                  >
                    <Search
                      className={`w-3.5 h-3.5 ${isTransparent ? 'text-[#4ADE80]' : 'text-[#076AB1]'}`}
                    />
                    <span>{t.nav.search}</span>
                  </button>
                ) : (
                  <div
                    className={`flex items-center gap-1.5 h-[28px] w-[260px] xl:w-[300px] px-2.5 rounded-md border transition-all ${
                      isTransparent
                        ? 'bg-[#07130C]/65 backdrop-blur-md border-white/40 focus-within:border-[#4ADE80]'
                        : 'bg-white border-[#076AB1] ring-2 ring-[#076AB1]/15'
                    }`}
                  >
                    <Search
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isTransparent ? 'text-[#4ADE80]' : 'text-[#076AB1]'
                      }`}
                    />
                    <input
                      ref={inlineSearchInputRef}
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={handleSearchKeyDown}
                      placeholder={t.search.placeholder}
                      aria-label={t.search.placeholder}
                      className={`flex-1 min-w-0 text-[12px] bg-transparent focus:outline-none ${
                        isTransparent
                          ? 'text-white placeholder:text-white/60'
                          : 'text-[#0F291E] placeholder:text-[#7C857F]'
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (searchQuery) {
                          setSearchQuery('');
                          inlineSearchInputRef.current?.focus();
                        } else {
                          setInlineSearchOpen(false);
                        }
                      }}
                      aria-label={searchQuery ? 'Clear search' : 'Close search'}
                      className={`p-0.5 rounded transition-colors cursor-pointer shrink-0 ${
                        isTransparent
                          ? 'text-white/75 hover:text-white'
                          : 'text-[#5B635E] hover:text-[#0F291E]'
                      }`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Live Inline Search Results Dropdown directly beneath input */}
                {inlineSearchOpen && (
                  <div
                    role="listbox"
                    aria-label="Search suggestions"
                    className="absolute right-0 top-full mt-2 w-[360px] xl:w-[400px] bg-white rounded-xl border border-[#DCD8CE] shadow-2xl shadow-[#07130C]/20 overflow-hidden z-50"
                  >
                    {!searchQuery.trim() && (
                      <div className="px-3 py-2.5 bg-[#FAF9F6] border-b border-[#EFECE4] flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#646D67] mr-0.5">
                          {t.search.quickLabel}
                        </span>
                        {QUICK_SEARCHES.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setSearchQuery(term);
                              inlineSearchInputRef.current?.focus();
                            }}
                            className="px-2 py-0.5 text-[11px] font-medium text-[#0F291E] bg-white hover:bg-[#EFF6FC] border border-[#DFDBD0] hover:border-[#076AB1] rounded transition-colors cursor-pointer"
                          >
                            {term}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="max-h-80 overflow-y-auto p-1.5">
                      {searchResults.length === 0 ? (
                        <div className="py-6 px-3 text-center">
                          <p className="text-xs font-medium text-[#0F291E]">
                            {t.search.noResults} &ldquo;{searchQuery}&rdquo;
                          </p>
                          <p className="text-[11px] text-[#646D67] mt-1">{t.search.tryHint}</p>
                        </div>
                      ) : (
                        <div className="space-y-0.5">
                          {searchResults.map((item, idx) => {
                            const activeItem = idx === activeSearchIndex;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                role="option"
                                aria-selected={activeItem}
                                onMouseEnter={() => setActiveSearchIndex(idx)}
                                onMouseDown={(e) => e.preventDefault()}
                                onClick={() => handleSelectSearchResult(item)}
                                className={`w-full text-left flex items-center gap-2.5 px-2.5 py-2 rounded-lg transition-colors cursor-pointer ${
                                  activeItem ? 'bg-[#EEF6F0]' : 'hover:bg-[#F7F6F2]'
                                }`}
                              >
                                {item.thumbnail ? (
                                  <img
                                    src={item.thumbnail}
                                    alt=""
                                    referrerPolicy="no-referrer"
                                    className="w-9 h-7 rounded object-cover shrink-0 bg-[#EAE7DF] border border-black/10"
                                  />
                                ) : (
                                  <div className="w-9 h-7 rounded bg-[#F2EFE8] flex items-center justify-center shrink-0">
                                    <SearchGroupIcon group={item.group} />
                                  </div>
                                )}
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-semibold text-[#0F291E] truncate">
                                      {item.title}
                                    </span>
                                    <span className="text-[9px] font-mono uppercase tracking-wider text-[#15803D] shrink-0">
                                      {item.group}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-[#5B635E] truncate">
                                    {item.subtitle}
                                  </div>
                                </div>
                                <ArrowRight
                                  className={`w-3.5 h-3.5 shrink-0 ${
                                    activeItem ? 'text-[#15803D]' : 'text-[#9BA39D]'
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
            </div>
          </div>

          {/* Tier 2: Main Navigation Bar (60px desktop / full 80px on mobile) */}
          <div className="flex items-center justify-end lg:justify-between gap-4 h-[60px]">
            {/* Primary SEO Navigation Links with Mega Dropdowns */}
            <nav
              className={`hidden lg:flex items-center gap-5 xl:gap-7 text-[14.5px] font-medium transition-colors duration-200 ${
                isTransparent ? 'text-white/95' : 'text-[#3F4541]'
              }`}
              aria-label="Primary Navigation"
            >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);

            if (item.dropdownType === 'products') {
              const isOpen = openMenu === 'products';
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => openDropdown('products')}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    onFocus={() => openDropdown('products')}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#076AB1] rounded-sm ${
                      active || isOpen
                        ? isTransparent
                          ? 'text-white font-semibold border-[#4ADE80]'
                          : 'text-[#0F291E] font-semibold border-[#076AB1]'
                        : isTransparent
                          ? 'border-transparent hover:text-[#4ADE80] hover:border-[#4ADE80]'
                          : 'border-transparent hover:text-[#076AB1] hover:border-[#076AB1]'
                    }`}
                  >
                    {t.nav[item.key]}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen
                          ? isTransparent
                            ? 'rotate-180 text-[#4ADE80]'
                            : 'rotate-180 text-[#076AB1]'
                          : ''
                      }`}
                    />
                  </a>

                  {/* Redesigned Visual Card Gallery Mega-Dropdown for Products */}
                  {isOpen && (
                    <div
                      role="menu"
                      aria-label="Products Categories Menu"
                      className="fixed left-1/2 -translate-x-1/2 top-[80px] lg:top-[98px] pt-2 w-[880px] max-w-[calc(100vw-2rem)] z-50"
                    >
                      <div className="bg-white/98 backdrop-blur-xl rounded-2xl border border-[#DCD8CE] shadow-2xl shadow-[#07130C]/20 overflow-hidden">
                        {/* Subtle Brand Gradient Accent Bar */}
                        <div
                          className="h-1 bg-gradient-to-r from-[#076AB1] via-[#15803D] to-[#4ADE80]"
                          aria-hidden="true"
                        />

                        {/* Top Segmented Tab Bar */}
                        <div className="px-5 py-3.5 bg-[#FAF9F6] border-b border-[#ECE8DF] flex items-center justify-between gap-4">
                          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#EAE7DF]">
                            <button
                              type="button"
                              onMouseEnter={() => setActiveCategory('accurate-board')}
                              onFocus={() => setActiveCategory('accurate-board')}
                              onClick={() => setActiveCategory('accurate-board')}
                              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                                activeCategory === 'accurate-board'
                                  ? 'bg-white text-[#0F291E] shadow-xs'
                                  : 'text-[#4A524D] hover:text-[#0F291E]'
                              }`}
                            >
                              Accurate Board (7)
                            </button>
                            <button
                              type="button"
                              onMouseEnter={() => setActiveCategory('rigid-coaster')}
                              onFocus={() => setActiveCategory('rigid-coaster')}
                              onClick={() => setActiveCategory('rigid-coaster')}
                              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                                activeCategory === 'rigid-coaster'
                                  ? 'bg-white text-[#0F291E] shadow-xs'
                                  : 'text-[#4A524D] hover:text-[#0F291E]'
                              }`}
                            >
                              Rigid Board Coasters (1)
                            </button>
                          </div>

                          <a
                            href="/products"
                            onClick={(e) => handleLinkClick(e, '/products')}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#076AB1] hover:text-[#0F291E] transition-colors whitespace-nowrap"
                          >
                            {t.nav.compareAllGrades}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        {/* Visual Card Grid Body */}
                        <div className="p-5 bg-white">
                          {activeCategory === 'accurate-board' ? (
                            <div className="grid grid-cols-4 gap-3.5">
                              {ACCURATE_BOARD_GRADES.map((grade) => {
                                const isCurrent = currentPath === `/products/${grade.id}`;
                                return (
                                  <a
                                    key={grade.id}
                                    role="menuitem"
                                    href={`/products/${grade.id}`}
                                    onClick={(e) => handleLinkClick(e, `/products/${grade.id}`)}
                                    className={`group flex flex-col rounded-xl overflow-hidden border transition-all duration-200 ${
                                      isCurrent
                                        ? 'border-[#076AB1] bg-[#EFF6FC]/60 ring-1 ring-[#076AB1]/25'
                                        : 'border-[#E6E2D8] bg-[#FAF9F6] hover:bg-white hover:border-[#076AB1] hover:shadow-md'
                                    }`}
                                  >
                                    <div className="relative aspect-[16/10] bg-[#EAE7DF] overflow-hidden">
                                      <img
                                        src={grade.image}
                                        alt={grade.imageAlt}
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                      />
                                      <div className="absolute top-2 right-2 flex items-center -space-x-1 bg-white/90 rounded-full px-1.5 py-1 shadow-xs">
                                        <span
                                          className="w-2.5 h-2.5 rounded-full border border-black/20"
                                          style={{ backgroundColor: grade.layers.topColor }}
                                        />
                                        <span
                                          className="w-2.5 h-2.5 rounded-full border border-black/20"
                                          style={{ backgroundColor: grade.layers.coreColor }}
                                        />
                                        <span
                                          className="w-2.5 h-2.5 rounded-full border border-black/20"
                                          style={{ backgroundColor: grade.layers.bottomColor }}
                                        />
                                      </div>
                                    </div>
                                    <div className="p-2.5 flex-1 flex flex-col justify-between">
                                      <div className="text-[13px] font-semibold text-[#0F291E] group-hover:text-[#076AB1] transition-colors truncate">
                                        {DROPDOWN_LABELS[grade.id] ?? grade.shortName}
                                      </div>
                                      <div className="mt-1 flex items-center justify-between text-[11px] font-mono text-[#5B635E] tabular-nums">
                                        <span>{grade.thicknessRange}</span>
                                        <ArrowRight className="w-3 h-3 text-[#076AB1] opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                                      </div>
                                    </div>
                                  </a>
                                );
                              })}

                              {/* 8th Slot: Quick Full Catalog & GSM Chart Card */}
                              <a
                                href="/gsm-chart"
                                onClick={(e) => handleLinkClick(e, '/gsm-chart')}
                                className="group flex flex-col justify-between rounded-xl p-4 bg-[#0F291E] text-white border border-[#0F291E] hover:bg-[#076AB1] hover:border-[#076AB1] transition-colors"
                              >
                                <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                                  <FileSpreadsheet className="w-4 h-4 text-[#4ADE80] group-hover:text-white" />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold leading-snug">
                                    Official GSM Chart
                                  </div>
                                  <div className="text-[11px] text-slate-300 group-hover:text-white/90 mt-1">
                                    1.0 – 4.0 mm specs & bundle counts
                                  </div>
                                  <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#4ADE80] group-hover:text-white">
                                    View Chart <ArrowRight className="w-3 h-3" />
                                  </div>
                                </div>
                              </a>
                            </div>
                          ) : (
                            <a
                              role="menuitem"
                              href={`/products/${COASTER_GRADE.id}`}
                              onClick={(e) => handleLinkClick(e, `/products/${COASTER_GRADE.id}`)}
                              className="group grid grid-cols-12 gap-6 rounded-xl overflow-hidden border border-[#E6E2D8] bg-[#FAF9F6] hover:border-[#076AB1] hover:bg-white transition-all p-3"
                            >
                              <div className="col-span-5 aspect-[16/10] rounded-lg overflow-hidden bg-[#EAE7DF]">
                                <img
                                  src={COASTER_GRADE.image}
                                  alt={COASTER_GRADE.imageAlt}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              </div>
                              <div className="col-span-7 flex flex-col justify-center py-2 pr-3">
                                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-[#076AB1] mb-1.5">
                                  <Sparkles className="w-3.5 h-3.5" />
                                  Converted Hospitality Product
                                </div>
                                <div className="text-lg font-bold text-[#0F291E] group-hover:text-[#076AB1] transition-colors">
                                  {COASTER_GRADE.name}
                                </div>
                                <p className="mt-2 text-xs text-[#4A524D] leading-relaxed">
                                  {COASTER_GRADE.description}
                                </p>
                                <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#5B635E]">
                                  <span>{COASTER_GRADE.thicknessRange}</span>
                                  <span>·</span>
                                  <span>{COASTER_GRADE.standardSizes}</span>
                                </div>
                                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] group-hover:text-[#076AB1]">
                                  Explore Coaster Specs <ArrowRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </a>
                          )}
                        </div>

                        {/* Bottom Utility Bar */}
                        <div className="bg-[#0B1912] px-5 py-3 flex items-center justify-between gap-4">
                          <span className="text-xs text-slate-300">
                            Standard 31&quot;×41&quot; &amp; 25&quot;×36&quot; · Custom cutting 550×430 to 1600×1400 mm
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              onOpenQuoteModal();
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                          >
                            {t.nav.requestSampleKit}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.dropdownType === 'industries') {
              const isOpen = openMenu === 'industries';
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => openDropdown('industries')}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    onFocus={() => openDropdown('industries')}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#076AB1] rounded-sm ${
                      active || isOpen
                        ? isTransparent
                          ? 'text-white font-semibold border-[#4ADE80]'
                          : 'text-[#0F291E] font-semibold border-[#076AB1]'
                        : isTransparent
                          ? 'border-transparent hover:text-[#4ADE80] hover:border-[#4ADE80]'
                          : 'border-transparent hover:text-[#076AB1] hover:border-[#076AB1]'
                    }`}
                  >
                    {t.nav[item.key]}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen
                          ? isTransparent
                            ? 'rotate-180 text-[#4ADE80]'
                            : 'rotate-180 text-[#076AB1]'
                          : ''
                      }`}
                    />
                  </a>

                  {/* Redesigned 3-Column Editorial Photo Grid Mega-Dropdown for Industries */}
                  {isOpen && (
                    <div
                      role="menu"
                      aria-label="Industries We Serve Menu"
                      className="fixed left-1/2 -translate-x-1/2 top-[80px] lg:top-[98px] pt-2 w-[780px] max-w-[calc(100vw-2rem)] z-50"
                    >
                      <div className="bg-white/98 backdrop-blur-xl rounded-2xl border border-[#DCD8CE] shadow-2xl shadow-[#07130C]/20 overflow-hidden">
                        <div
                          className="h-1 bg-gradient-to-r from-[#076AB1] via-[#15803D] to-[#4ADE80]"
                          aria-hidden="true"
                        />

                        <div className="px-5 py-3.5 border-b border-[#ECE8DF] flex items-center justify-between bg-[#FAF9F6]">
                          <span className="text-xs font-semibold text-[#0F291E]">
                            Industries We Serve · 6 Key Sectors
                          </span>
                          <a
                            href="/industries"
                            onClick={(e) => handleLinkClick(e, '/industries')}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#076AB1] hover:text-[#0F291E] transition-colors"
                          >
                            {t.nav.exploreAllSectors}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        <div className="p-4 grid grid-cols-3 gap-3">
                          {INDUSTRY_SECTORS.map((sector) => (
                            <a
                              key={sector.id}
                              role="menuitem"
                              href={`/industries#industry-${sector.id}`}
                              onClick={(e) =>
                                handleLinkClick(e, `/industries#industry-${sector.id}`)
                              }
                              className="group relative aspect-[16/10] rounded-xl overflow-hidden border border-[#E2DFD7] hover:border-[#076AB1] transition-all flex items-end"
                            >
                              <img
                                src={sector.image}
                                alt={sector.alt}
                                referrerPolicy="no-referrer"
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#07130C]/92 via-[#07130C]/35 to-transparent" />
                              <div className="relative z-10 p-3 w-full">
                                <div className="text-[13px] font-semibold text-white leading-tight flex items-center justify-between gap-1.5">
                                  <span className="truncate">{sector.shortLabel}</span>
                                  <ArrowRight className="w-3.5 h-3.5 text-[#4ADE80] shrink-0 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                                </div>
                                <div className="text-[10px] font-mono text-[#4ADE80] mt-0.5 truncate">
                                  {sector.typicalCaliper}
                                </div>
                              </div>
                            </a>
                          ))}
                        </div>

                        <div className="bg-[#0B1912] px-5 py-3 flex items-center justify-between gap-4">
                          <span className="text-xs text-slate-300">
                            FSC™ C145729 · ISO 9001:2015 · RoHS Compliant
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              onOpenQuoteModal();
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                          >
                            {t.nav.getIndustryQuote}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#076AB1] rounded-sm ${
                  active
                    ? isTransparent
                      ? 'text-white font-semibold border-[#4ADE80]'
                      : 'text-[#0F291E] font-semibold border-[#076AB1]'
                    : isTransparent
                      ? 'border-transparent hover:text-[#4ADE80] hover:border-[#4ADE80]'
                      : 'border-transparent hover:text-[#076AB1] hover:border-[#076AB1]'
                }`}
              >
                {t.nav[item.key]}
              </a>
            );
          })}
        </nav>

            {/* Right Actions: Request Quote + Mobile Search/Hamburger */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setMobileSearchOpen((prev) => !prev);
                }}
                className={`lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#076AB1] ${
                  isTransparent
                    ? 'text-white bg-white/12 hover:bg-white/22 border-white/25'
                    : 'text-[#3F4541] bg-white hover:border-[#076AB1] border-[#DCD8CE]'
                }`}
                aria-label={t.nav.search}
                aria-expanded={mobileSearchOpen}
              >
                {mobileSearchOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Search
                    className={`w-4 h-4 ${isTransparent ? 'text-[#4ADE80]' : 'text-[#076AB1]'}`}
                  />
                )}
              </button>

              <button
                type="button"
                onClick={onOpenQuoteModal}
                className={`group cta-motion-btn hidden sm:inline-flex items-center justify-center gap-2 px-5 h-[40px] text-[13.5px] font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4ADE80] ${
                  isTransparent
                    ? 'cta-motion-dark text-[#07130C] bg-[#4ADE80] hover:bg-white'
                    : 'cta-motion-light text-white bg-gradient-to-r from-[#0F291E] to-[#076AB1] hover:from-[#076AB1] hover:to-[#15803D]'
                }`}
              >
                <span className="relative z-10">{t.nav.requestQuote}</span>
                <ArrowRight className="cta-motion-arrow relative z-10 w-4 h-4 transition-transform duration-200" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className={`lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80] ${
                  isTransparent
                    ? 'text-white hover:bg-white/15'
                    : 'text-[#0F291E] hover:bg-[#EAE7DF]'
                }`}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Inline Mobile & Tablet Search Bar attached directly below header */}
      {mobileSearchOpen && !mobileOpen && (
        <div
          ref={mobileSearchWrapRef}
          className="lg:hidden bg-white border-t border-[#E2DFD7] shadow-xl"
        >
          <div className="px-4 py-3 flex items-center gap-2 border-b border-[#ECE8DF]">
            <Search className="w-4 h-4 text-[#076AB1] shrink-0" />
            <input
              ref={mobileSearchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder={t.search.placeholder}
              aria-label={t.search.placeholder}
              className="flex-1 min-w-0 text-sm text-[#0F291E] placeholder:text-[#7C857F] bg-transparent focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (searchQuery) {
                  setSearchQuery('');
                  mobileSearchInputRef.current?.focus();
                } else {
                  setMobileSearchOpen(false);
                }
              }}
              aria-label={searchQuery ? 'Clear search' : 'Close search'}
              className="p-1 text-[#5B635E] hover:text-[#0F291E] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {!searchQuery.trim() && (
            <div className="px-4 py-2 bg-[#FAF9F6] border-b border-[#EFECE4] flex flex-wrap items-center gap-1.5">
              {QUICK_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setSearchQuery(term)}
                  className="px-2 py-0.5 text-[11px] font-medium text-[#0F291E] bg-white border border-[#DFDBD0] rounded cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>
          )}
          <div className="max-h-72 overflow-y-auto p-2">
            {searchResults.length === 0 ? (
              <p className="py-5 text-center text-xs text-[#5B635E]">
                {t.search.noResults} &ldquo;{searchQuery}&rdquo;
              </p>
            ) : (
              searchResults.map((item) => (
                <button
                  key={`mob-res-${item.id}`}
                  type="button"
                  onClick={() => handleSelectSearchResult(item)}
                  className="w-full text-left flex items-center gap-2.5 px-2.5 py-2 rounded-lg hover:bg-[#F7F6F2] cursor-pointer"
                >
                  {item.thumbnail ? (
                    <img
                      src={item.thumbnail}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-9 h-7 rounded object-cover shrink-0 bg-[#EAE7DF]"
                    />
                  ) : (
                    <div className="w-9 h-7 rounded bg-[#F2EFE8] flex items-center justify-center shrink-0">
                      <SearchGroupIcon group={item.group} />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold text-[#0F291E] truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-[#5B635E] truncate">{item.subtitle}</div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#9BA39D] shrink-0" />
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F6F2] border-t border-[#E2DFD7] px-4 py-4 pb-8 space-y-1.5 max-h-[calc(100dvh-80px)] overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);

            if (item.dropdownType === 'products') {
              return (
                <div key={item.path} className="rounded-lg">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex-1 block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                        active
                          ? 'bg-white text-[#0F291E] font-semibold'
                          : 'text-[#1A1D1B] hover:bg-[#EAE7DF]'
                      }`}
                    >
                      {t.nav[item.key]}
                    </a>
                    <button
                      type="button"
                      onClick={() => setMobileProductsOpen((o) => !o)}
                      aria-label={mobileProductsOpen ? 'Hide products list' : 'Show products list'}
                      aria-expanded={mobileProductsOpen}
                      className="w-11 h-11 inline-flex items-center justify-center rounded-lg text-[#0F291E] hover:bg-[#EAE7DF] transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          mobileProductsOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {mobileProductsOpen && (
                    <div className="mt-2 ml-2 pl-3 border-l border-[#D8D3C8] space-y-3">
                      {/* Accurate Board Group */}
                      <div>
                        <div className="px-2 pb-1 text-[11px] font-mono uppercase tracking-wider text-[#15803D]">
                          Accurate Board
                        </div>
                        <div className="space-y-0.5">
                          {ACCURATE_BOARD_GRADES.map((grade) => (
                            <a
                              key={grade.id}
                              href={`/products/${grade.id}`}
                              onClick={(e) => handleLinkClick(e, `/products/${grade.id}`)}
                              className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm text-[#3F4541] hover:bg-white hover:text-[#0F291E] transition-colors"
                            >
                              <img
                                src={grade.image}
                                alt=""
                                referrerPolicy="no-referrer"
                                className="w-9 h-7 rounded object-cover shrink-0 bg-[#EAE7DF]"
                              />
                              <span className="font-medium truncate">
                                {DROPDOWN_LABELS[grade.id] ?? grade.shortName}
                              </span>
                            </a>
                          ))}
                        </div>
                      </div>

                      {/* Rigid Board Coaster Group */}
                      <div>
                        <div className="px-2 pb-1 text-[11px] font-mono uppercase tracking-wider text-[#15803D]">
                          Rigid Board Coaster
                        </div>
                        <a
                          href={`/products/${COASTER_GRADE.id}`}
                          onClick={(e) => handleLinkClick(e, `/products/${COASTER_GRADE.id}`)}
                          className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm text-[#3F4541] hover:bg-white hover:text-[#0F291E] transition-colors"
                        >
                          <img
                            src={COASTER_GRADE.image}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="w-9 h-7 rounded object-cover shrink-0 bg-[#EAE7DF]"
                          />
                          <span className="font-medium truncate">Rigid Board Coasters</span>
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (item.dropdownType === 'industries') {
              return (
                <div key={item.path} className="rounded-lg">
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={item.path}
                      onClick={(e) => handleLinkClick(e, item.path)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex-1 block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                        active
                          ? 'bg-white text-[#0F291E] font-semibold'
                          : 'text-[#1A1D1B] hover:bg-[#EAE7DF]'
                      }`}
                    >
                      {t.nav[item.key]}
                    </a>
                    <button
                      type="button"
                      onClick={() => setMobileIndustriesOpen((o) => !o)}
                      aria-label={
                        mobileIndustriesOpen ? 'Hide industries list' : 'Show industries list'
                      }
                      aria-expanded={mobileIndustriesOpen}
                      className="w-11 h-11 inline-flex items-center justify-center rounded-lg text-[#0F291E] hover:bg-[#EAE7DF] transition-colors cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          mobileIndustriesOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  {mobileIndustriesOpen && (
                    <div className="mt-2 ml-2 pl-3 border-l border-[#D8D3C8] space-y-1">
                      {INDUSTRY_SECTORS.map((sector) => (
                        <a
                          key={sector.id}
                          href={`/industries#industry-${sector.id}`}
                          onClick={(e) =>
                            handleLinkClick(e, `/industries#industry-${sector.id}`)
                          }
                          className="flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm text-[#3F4541] hover:bg-white hover:text-[#0F291E] transition-colors"
                        >
                          <img
                            src={sector.image}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="w-9 h-7 rounded object-cover shrink-0 bg-[#EAE7DF]"
                          />
                          <span className="font-medium truncate">{sector.shortLabel}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`block px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                  active
                    ? 'bg-white text-[#0F291E] font-semibold'
                    : 'text-[#1A1D1B] hover:bg-[#EAE7DF]'
                }`}
              >
                {t.nav[item.key]}
              </a>
            );
          })}

          {/* Mobile Company & Media Links (Exhibitions & Events, Blog, Careers) */}
          <div className="pt-2 mt-2 border-t border-[#E2DFD7] space-y-1">
            {TOP_NAV_ITEMS.map((item) => {
              const active = isActive(item.path);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={active ? 'page' : undefined}
                  className={`block px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? 'bg-white text-[#076AB1] font-semibold'
                      : 'text-[#3F4541] hover:bg-[#EAE7DF]'
                  }`}
                >
                  {t.nav[item.key]}
                </a>
              );
            })}
          </div>

          {/* Mobile Country & Language Switcher with Flags */}
          <div className="pt-2.5 mt-2 border-t border-[#E2DFD7] space-y-2">
            <button
              type="button"
              onClick={() => setMobileCountriesOpen((o) => !o)}
              className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg bg-white border border-[#DCD8CE] text-xs font-semibold text-[#0F291E] cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <CountryFlag code={country.code} emoji={country.emoji} />
                <span className="truncate">{country.name}</span>
                <span className="text-[10px] font-mono uppercase text-[#646D67]">
                  ({country.code})
                </span>
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#5B635E] transition-transform duration-150 shrink-0 ${
                  mobileCountriesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            <div className="grid grid-cols-2 gap-2">
              {LANGUAGE_OPTIONS.map((opt) => {
                const isSelected = opt.code === language;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#076AB1] text-white border-[#076AB1]'
                        : 'bg-white text-[#3F4541] border-[#DCD8CE] hover:bg-[#EAE7DF]'
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                );
              })}
            </div>

            {mobileCountriesOpen && (
              <div className="rounded-lg bg-white border border-[#DCD8CE] overflow-hidden">
                <div className="p-2 border-b border-[#ECE8DF]">
                  <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-[#F7F6F2] border border-[#E2DFD7]">
                    <Search className="w-3.5 h-3.5 text-[#076AB1] shrink-0" />
                    <input
                      type="search"
                      value={countryQuery}
                      onChange={(e) => setCountryQuery(e.target.value)}
                      placeholder={t.nav.searchCountry}
                      className="w-full text-xs text-[#0F291E] placeholder:text-[#7C857F] bg-transparent focus:outline-none"
                    />
                  </div>
                </div>
                <div className="max-h-56 overflow-y-auto py-1">
                  {filteredCountries.length === 0 ? (
                    <div className="px-3 py-4 text-center text-xs text-[#5B635E]">
                      {t.nav.noCountryFound}
                    </div>
                  ) : (
                    filteredCountries.map((c) => {
                      const isSelected = c.code === country.code;
                      return (
                        <button
                          key={`mob-${c.code}`}
                          type="button"
                          onClick={() => {
                            setCountry(c.code);
                            setMobileCountriesOpen(false);
                            setCountryQuery('');
                          }}
                          className={`w-full px-3 py-2 text-left text-xs flex items-center gap-2.5 cursor-pointer ${
                            isSelected
                              ? 'bg-[#EFF6FC] text-[#076AB1] font-semibold'
                              : 'text-[#1A1D1B] hover:bg-[#F7F6F2]'
                          }`}
                        >
                          <CountryFlag code={c.code} emoji={c.emoji} />
                          <span className="flex-1 truncate">{c.name}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-[#076AB1] shrink-0" />}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Quick Company Details */}
          <div className="pt-2.5 mt-2 border-t border-[#E2DFD7] space-y-2 text-xs text-[#3F4541]">
            <a
              href={`tel:${COMPANY_INFO.phones[0].replace(/[^+\d]/g, '')}`}
              className="flex items-center gap-2 px-2 py-1 hover:text-[#076AB1]"
            >
              <Phone className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
              <span className="font-mono font-medium">{COMPANY_INFO.phones[0]}</span>
            </a>
            <a
              href={`mailto:${COMPANY_INFO.emails[1]}`}
              className="flex items-center gap-2 px-2 py-1 hover:text-[#076AB1]"
            >
              <Mail className="w-3.5 h-3.5 text-[#076AB1] shrink-0" />
              <span className="truncate">{COMPANY_INFO.emails[1]}</span>
            </a>
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-2 py-1 text-[#5B635E] hover:text-[#076AB1] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
              <span>Greater Noida, India</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setMobileProductsOpen(false);
              setMobileIndustriesOpen(false);
              setMobileSearchOpen(true);
            }}
            className="flex items-center justify-center gap-2 w-full mt-2 px-4 py-2.5 text-sm font-medium text-[#0F291E] bg-white border border-[#DCD8CE] hover:bg-[#EAE7DF] rounded-lg transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#076AB1]" />
            {t.nav.searchMobile}
          </button>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setMobileProductsOpen(false);
              onOpenQuoteModal();
            }}
            className="cta-motion-btn cta-motion-light flex items-center justify-center gap-2 w-full mt-2 px-4 py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#0F291E] to-[#076AB1] hover:from-[#076AB1] hover:to-[#15803D] rounded-lg cursor-pointer"
          >
            <span className="relative z-10">{t.nav.requestQuote}</span>
            <ArrowRight className="cta-motion-arrow relative z-10 w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
