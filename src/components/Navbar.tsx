import { ArrowRight, Check, ChevronDown, ChevronRight, Menu, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { LANGUAGE_OPTIONS, useLanguage } from '../context/LanguageContext';
import { BOARD_GRADES, INDUSTRY_SECTORS } from '../data/companyData';
import { COUNTRIES } from '../data/countries';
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
  | '/about'
  | '/contact';

type MainProductCategory = 'accurate-board' | 'rigid-coaster';
type OpenMenuType = 'products' | 'industries' | null;

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: RoutePath) => void;
  onOpenQuoteModal: () => void;
  onOpenSearch: () => void;
}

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

export function Navbar({ currentPath, onNavigate, onOpenQuoteModal, onOpenSearch }: NavbarProps) {
  const { language, setLanguage, country, setCountry, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [mobileIndustriesOpen, setMobileIndustriesOpen] = useState(false);
  const [mobileCountriesOpen, setMobileCountriesOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [countryQuery, setCountryQuery] = useState('');
  const [openMenu, setOpenMenu] = useState<OpenMenuType>(null);
  const [activeCategory, setActiveCategory] = useState<MainProductCategory>('accurate-board');
  const closeTimerRef = useRef<number | null>(null);
  const langMenuRef = useRef<HTMLDivElement | null>(null);
  const countrySearchRef = useRef<HTMLInputElement | null>(null);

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
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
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
    if (!langMenuOpen) {
      setCountryQuery('');
      return;
    }
    const timer = window.setTimeout(() => countrySearchRef.current?.focus(), 20);
    return () => window.clearTimeout(timer);
  }, [langMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    setMobileProductsOpen(false);
    setMobileIndustriesOpen(false);
    setOpenMenu(null);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F2]/96 border-b border-[#E2DFD7]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-[76px] sm:h-[82px] flex items-center justify-between gap-8">
        {/* Zone 1: Standalone Official Brand Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-md"
          aria-label="Accurate Multilayer Papers LLP Home"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: Single-line SEO Anchor Navigation Links with Products & Industries Hover Dropdowns */}
        <nav
          className="hidden lg:flex items-center gap-3.5 xl:gap-6 text-sm font-medium text-[#3F4541]"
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
                        ? 'text-[#0F291E] font-semibold border-[#076AB1]'
                        : 'border-transparent hover:text-[#076AB1] hover:border-[#076AB1]'
                    }`}
                  >
                    {t.nav[item.key]}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#15803D]' : ''
                      }`}
                    />
                  </a>

                  {/* 2-Column Cascading Products Mega Dropdown */}
                  {isOpen && (
                    <div
                      role="menu"
                      aria-label="Products Categories Menu"
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[740px] max-w-[calc(100vw-2rem)] z-50"
                    >
                      <div className="bg-white rounded-2xl border border-[#DCD8CE] shadow-2xl shadow-[#0F291E]/14 overflow-hidden">
                        <div className="grid grid-cols-12">
                          {/* Left Rail: Main Categories */}
                          <div className="col-span-4 bg-[#F6F5F0] border-r border-[#E6E2D8] p-3 flex flex-col justify-between">
                            <div className="space-y-1.5">
                              <div className="px-3 pt-1 pb-1.5 text-[11px] font-mono uppercase tracking-wider text-[#646D67]">
                                Main Categories
                              </div>

                              <button
                                type="button"
                                onMouseEnter={() => setActiveCategory('accurate-board')}
                                onFocus={() => setActiveCategory('accurate-board')}
                                onClick={() => setActiveCategory('accurate-board')}
                                className={`w-full text-left px-3 py-3 rounded-xl flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  activeCategory === 'accurate-board'
                                    ? 'bg-white text-[#0F291E] shadow-sm border border-[#DCD8CE]'
                                    : 'text-[#3F4541] border border-transparent hover:bg-white/60 hover:text-[#0F291E]'
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold leading-snug">
                                    Accurate Board
                                  </div>
                                  <div className="text-[11px] text-[#5B635E] mt-0.5">
                                    7 Sheet Grades · 1.0–3.5 mm
                                  </div>
                                </div>
                                <ChevronRight
                                  className={`w-4 h-4 shrink-0 transition-colors ${
                                    activeCategory === 'accurate-board'
                                      ? 'text-[#15803D]'
                                      : 'text-[#9AA19C]'
                                  }`}
                                />
                              </button>

                              <button
                                type="button"
                                onMouseEnter={() => setActiveCategory('rigid-coaster')}
                                onFocus={() => setActiveCategory('rigid-coaster')}
                                onClick={() => setActiveCategory('rigid-coaster')}
                                className={`w-full text-left px-3 py-3 rounded-xl flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  activeCategory === 'rigid-coaster'
                                    ? 'bg-white text-[#0F291E] shadow-sm border border-[#DCD8CE]'
                                    : 'text-[#3F4541] border border-transparent hover:bg-white/60 hover:text-[#0F291E]'
                                }`}
                              >
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold leading-snug">
                                    Rigid Board Coaster
                                  </div>
                                  <div className="text-[11px] text-[#5B635E] mt-0.5">
                                    Die-Cut · 1.5–3.0 mm
                                  </div>
                                </div>
                                <ChevronRight
                                  className={`w-4 h-4 shrink-0 transition-colors ${
                                    activeCategory === 'rigid-coaster'
                                      ? 'text-[#15803D]'
                                      : 'text-[#9AA19C]'
                                  }`}
                                />
                              </button>
                            </div>

                            <div className="mt-4 pt-3 border-t border-[#E4E0D5] px-2">
                              <a
                                href="/products"
                                onClick={(e) => handleLinkClick(e, '/products')}
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] hover:text-[#0F291E] transition-colors whitespace-nowrap"
                              >
                                Compare All 8 Grades
                                <ArrowRight className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>

                          {/* Right Panel: Sub-Products for Active Main Category */}
                          <div className="col-span-8 p-4 bg-white">
                            {activeCategory === 'accurate-board' ? (
                              <div>
                                <div className="px-2 pb-2.5 flex items-center justify-between border-b border-[#F0EDE6] mb-2">
                                  <span className="text-xs font-semibold text-[#0F291E]">
                                    Accurate Board Series
                                  </span>
                                  <span className="text-[11px] font-mono text-[#646D67]">
                                    31&quot;×41&quot; · 25&quot;×36&quot; · Custom Sizes
                                  </span>
                                </div>

                                <div className="grid grid-cols-2 gap-1.5">
                                  {ACCURATE_BOARD_GRADES.map((grade) => {
                                    const isCurrent = currentPath === `/products/${grade.id}`;
                                    return (
                                      <a
                                        key={grade.id}
                                        role="menuitem"
                                        href={`/products/${grade.id}`}
                                        onClick={(e) => handleLinkClick(e, `/products/${grade.id}`)}
                                        className={`group flex items-center gap-3 p-2 rounded-xl transition-colors ${
                                          isCurrent
                                            ? 'bg-[#EEF6F0] border border-[#15803D]/25'
                                            : 'border border-transparent hover:bg-[#F6F5F0]'
                                        }`}
                                      >
                                        <img
                                          src={grade.image}
                                          alt={grade.imageAlt}
                                          referrerPolicy="no-referrer"
                                          className="w-11 h-9 rounded-lg object-cover shrink-0 bg-[#EAE7DF] border border-black/10"
                                        />
                                        <div className="min-w-0 flex-1">
                                          <div className="text-[13px] font-semibold text-[#0F291E] group-hover:text-[#15803D] transition-colors truncate">
                                            {DROPDOWN_LABELS[grade.id] ?? grade.shortName}
                                          </div>
                                          <div className="flex items-center gap-1.5 mt-0.5">
                                            <span
                                              className="w-2 h-2 rounded-full border border-black/20 shrink-0"
                                              style={{ backgroundColor: grade.layers.topColor }}
                                            />
                                            <span className="text-[11px] font-mono text-[#5B635E] truncate tabular-nums">
                                              {grade.thicknessRange}
                                            </span>
                                          </div>
                                        </div>
                                      </a>
                                    );
                                  })}
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col h-full justify-between">
                                <div>
                                  <div className="pb-2.5 flex items-center justify-between border-b border-[#F0EDE6] mb-3">
                                    <span className="text-xs font-semibold text-[#0F291E]">
                                      Rigid Board Coaster
                                    </span>
                                    <span className="text-[11px] font-mono text-[#646D67]">
                                      {COASTER_GRADE.thicknessRange} · High Absorbency
                                    </span>
                                  </div>

                                  <a
                                    role="menuitem"
                                    href={`/products/${COASTER_GRADE.id}`}
                                    onClick={(e) =>
                                      handleLinkClick(e, `/products/${COASTER_GRADE.id}`)
                                    }
                                    className="group block rounded-xl overflow-hidden border border-[#E6E2D8] hover:border-[#15803D] transition-colors"
                                  >
                                    <div className="aspect-[16/7] bg-[#EAE7DF] overflow-hidden">
                                      <img
                                        src={COASTER_GRADE.image}
                                        alt={COASTER_GRADE.imageAlt}
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                      />
                                    </div>
                                    <div className="p-3.5 bg-[#FAF9F6]">
                                      <div className="flex items-center justify-between gap-2">
                                        <span className="text-sm font-semibold text-[#0F291E] group-hover:text-[#15803D] transition-colors">
                                          {COASTER_GRADE.name}
                                        </span>
                                        <ArrowRight className="w-4 h-4 text-[#15803D] shrink-0 transition-transform group-hover:translate-x-1" />
                                      </div>
                                      <p className="mt-1 text-xs text-[#4A524D] leading-relaxed">
                                        {COASTER_GRADE.description}
                                      </p>
                                      <div className="mt-2.5 text-[11px] font-mono text-[#5B635E]">
                                        Sizes: {COASTER_GRADE.standardSizes}
                                      </div>
                                    </div>
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Dropdown Bottom Utility Bar */}
                        <div className="bg-[#0F291E] px-5 py-3 flex items-center justify-between gap-4">
                          <span className="text-xs text-slate-200">
                            Need custom sheet cutting (550×430 to 1600×1400 mm)?
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              onOpenQuoteModal();
                            }}
                            className="text-xs font-semibold text-[#4ADE80] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Request Sample Kit →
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
                        ? 'text-[#0F291E] font-semibold border-[#076AB1]'
                        : 'border-transparent hover:text-[#076AB1] hover:border-[#076AB1]'
                    }`}
                  >
                    {t.nav[item.key]}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#15803D]' : ''
                      }`}
                    />
                  </a>

                  {isOpen && (
                    <div
                      role="menu"
                      aria-label="Industries We Serve Menu"
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px] max-w-[calc(100vw-2rem)] z-50"
                    >
                      <div className="bg-white rounded-2xl border border-[#DCD8CE] shadow-2xl shadow-[#0F291E]/14 overflow-hidden">
                        <div className="px-5 py-3 border-b border-[#F0EDE6] flex items-center justify-between bg-[#FAF9F6]">
                          <span className="text-xs font-semibold text-[#0F291E]">
                            Industries We Serve
                          </span>
                          <a
                            href="/industries"
                            onClick={(e) => handleLinkClick(e, '/industries')}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D] hover:text-[#0F291E] transition-colors"
                          >
                            Explore All Sectors
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                        </div>

                        <div className="p-3 grid grid-cols-2 gap-1.5">
                          {INDUSTRY_SECTORS.map((sector) => (
                            <a
                              key={sector.id}
                              role="menuitem"
                              href={`/industries#industry-${sector.id}`}
                              onClick={(e) =>
                                handleLinkClick(e, `/industries#industry-${sector.id}`)
                              }
                              className="group flex items-center gap-3 p-2.5 rounded-xl border border-transparent hover:bg-[#F6F5F0] transition-colors"
                            >
                              <img
                                src={sector.image}
                                alt={sector.alt}
                                referrerPolicy="no-referrer"
                                className="w-12 h-10 rounded-lg object-cover shrink-0 bg-[#EAE7DF] border border-black/10"
                              />
                              <div className="min-w-0 flex-1">
                                <div className="text-[13px] font-semibold text-[#0F291E] group-hover:text-[#15803D] transition-colors truncate">
                                  {sector.shortLabel}
                                </div>
                                <div className="text-[11px] font-mono text-[#5B635E] truncate mt-0.5">
                                  {sector.typicalCaliper}
                                </div>
                              </div>
                            </a>
                          ))}
                        </div>

                        <div className="bg-[#0F291E] px-5 py-2.5 flex items-center justify-between gap-4">
                          <span className="text-xs text-slate-200">
                            FSC™ C145729 · ISO 9001:2015 · RoHS Compliant
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setOpenMenu(null);
                              onOpenQuoteModal();
                            }}
                            className="text-xs font-semibold text-[#4ADE80] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Get Industry Quote →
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
                    ? 'text-[#0F291E] font-semibold border-[#076AB1]'
                    : 'border-transparent hover:text-[#076AB1] hover:border-[#076AB1]'
                }`}
              >
                {t.nav[item.key]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector, Search Trigger, Primary Action & Mobile Menu */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Desktop & Tablet Country & Language Selector with Flags */}
          <div ref={langMenuRef} className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setLangMenuOpen((open) => !open)}
              aria-haspopup="listbox"
              aria-expanded={langMenuOpen}
              aria-label={`${t.nav.selectCountry}: ${country.name}`}
              title={`${country.name} (${country.code.toUpperCase()})`}
              className="inline-flex items-center gap-1.5 h-9 px-2 xl:px-2.5 text-xs font-semibold text-[#0F291E] bg-white hover:border-[#076AB1] border border-[#DCD8CE] rounded-lg transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#076AB1]"
            >
              <CountryFlag
                code={country.code}
                emoji={country.emoji}
                alt={country.name}
                className="w-[18px] h-[13px]"
              />
              <span className="uppercase tracking-wide">{country.code}</span>
              <ChevronDown
                className={`w-3 h-3 text-[#5B635E] transition-transform duration-150 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {langMenuOpen && (
              <div
                role="dialog"
                aria-label={t.nav.selectCountry}
                className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white rounded-xl border border-[#DCD8CE] shadow-2xl shadow-[#0F291E]/14 overflow-hidden z-50"
              >
                {/* Quick Language Toggle (English / Hindi) */}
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

                {/* Search Input */}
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

                {/* Scrollable Countries List with Flags */}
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

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 h-9 px-2.5 xl:px-3 text-xs font-medium text-[#3F4541] bg-white hover:border-[#076AB1] hover:text-[#076AB1] border border-[#DCD8CE] rounded-lg transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#076AB1]"
            aria-label={t.nav.search}
            title="Search (Ctrl+K)"
          >
            <Search className="w-4 h-4 text-[#076AB1]" />
            <span className="hidden xl:inline">{t.nav.search}</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuoteModal}
            className="hidden sm:inline-flex items-center justify-center px-3.5 xl:px-4 py-2 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D]"
          >
            {t.nav.requestQuote}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F291E] hover:bg-[#EAE7DF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#F7F6F2] border-t border-[#E2DFD7] px-4 py-4 space-y-1.5 max-h-[82vh] overflow-y-auto">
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

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setMobileProductsOpen(false);
              setMobileIndustriesOpen(false);
              onOpenSearch();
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
            className="block text-center w-full mt-2 px-4 py-3 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer"
          >
            {t.nav.requestQuote}
          </button>
        </div>
      )}
    </header>
  );
}
