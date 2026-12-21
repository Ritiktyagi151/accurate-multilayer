import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { BOARD_GRADES } from '../data/companyData';
import { BrandLogo } from './BrandLogo';

export type RoutePath =
  | '/'
  | '/products'
  | `/products/${string}`
  | '/capabilities'
  | '/about'
  | '/contact';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: RoutePath) => void;
}

const NAV_ITEMS: { label: string; path: RoutePath; hasDropdown?: boolean }[] = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products', hasDropdown: true },
  { label: 'Capabilities', path: '/capabilities' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const isActive = (path: RoutePath) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const openDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setDropdownOpen(true);
  };

  const scheduleCloseDropdown = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setDropdownOpen(false);
      closeTimerRef.current = null;
    }, 140);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    setMobileProductsOpen(false);
    setDropdownOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F6F2]/96 border-b border-[#E2DFD7]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-md"
          aria-label="Accurate Multilayer Papers LLP Home"
        >
          <BrandLogo />
        </a>

        {/* Zone 2: 5 Single-line SEO Anchor Navigation Links with Products Hover Dropdown */}
        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3F4541]"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={openDropdown}
                  onMouseLeave={scheduleCloseDropdown}
                >
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    onFocus={openDropdown}
                    aria-haspopup="true"
                    aria-expanded={dropdownOpen}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-sm ${
                      active || dropdownOpen
                        ? 'text-[#0F291E] font-semibold border-[#15803D]'
                        : 'border-transparent hover:text-[#0F291E] hover:border-[#15803D]'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        dropdownOpen ? 'rotate-180 text-[#15803D]' : ''
                      }`}
                    />
                  </a>

                  {/* Hover Mega Dropdown */}
                  {dropdownOpen && (
                    <div
                      role="menu"
                      aria-label="Products Menu"
                      className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[600px] max-w-[90vw] z-50"
                    >
                      <div className="bg-white rounded-2xl border border-[#DCD8CE] shadow-xl shadow-[#0F291E]/12 overflow-hidden">
                        <div className="p-3 grid grid-cols-2 gap-1.5">
                          {BOARD_GRADES.map((grade) => {
                            const isCurrent = currentPath === `/products/${grade.id}`;
                            return (
                              <a
                                key={grade.id}
                                role="menuitem"
                                href={`/products/${grade.id}`}
                                onClick={(e) => handleLinkClick(e, `/products/${grade.id}`)}
                                className={`group flex items-center gap-3 p-2.5 rounded-xl transition-colors ${
                                  isCurrent
                                    ? 'bg-[#EEF6F0] border border-[#15803D]/25'
                                    : 'border border-transparent hover:bg-[#F6F5F0]'
                                }`}
                              >
                                <img
                                  src={grade.image}
                                  alt={grade.imageAlt}
                                  referrerPolicy="no-referrer"
                                  className="w-12 h-10 rounded-lg object-cover shrink-0 bg-[#EAE7DF] border border-black/10"
                                />
                                <div className="min-w-0">
                                  <div className="text-sm font-semibold text-[#0F291E] group-hover:text-[#15803D] transition-colors truncate">
                                    {grade.shortName}
                                  </div>
                                  <div className="text-[11px] font-mono text-[#5B635E] truncate tabular-nums">
                                    {grade.thicknessRange}
                                  </div>
                                </div>
                              </a>
                            );
                          })}
                        </div>

                        <div className="bg-[#F6F5F0] border-t border-[#E6E2D8] px-4 py-3 flex items-center justify-between gap-4">
                          <a
                            href="/products"
                            onClick={(e) => handleLinkClick(e, '/products')}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F291E] hover:text-[#15803D] transition-colors whitespace-nowrap"
                          >
                            Compare All 8 Grades
                            <ArrowRight className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href="/contact"
                            onClick={(e) => handleLinkClick(e, '/contact')}
                            className="text-xs font-semibold text-[#15803D] hover:text-[#0F291E] transition-colors whitespace-nowrap"
                          >
                            Request Sample Kit →
                          </a>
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
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D] rounded-sm ${
                  active
                    ? 'text-[#0F291E] font-semibold border-[#15803D]'
                    : 'border-transparent hover:text-[#0F291E] hover:border-[#15803D]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D]"
          >
            Request Quote
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#0F291E] hover:bg-[#EAE7DF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#F7F6F2] border-t border-[#E2DFD7] px-4 py-4 space-y-1.5 max-h-[80vh] overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);

            if (item.hasDropdown) {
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
                      {item.label}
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
                    <div className="mt-1 ml-2 pl-2 border-l border-[#D8D3C8] space-y-1">
                      {BOARD_GRADES.map((grade) => (
                        <a
                          key={grade.id}
                          href={`/products/${grade.id}`}
                          onClick={(e) => handleLinkClick(e, `/products/${grade.id}`)}
                          className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm text-[#3F4541] hover:bg-white hover:text-[#0F291E] transition-colors"
                        >
                          <img
                            src={grade.image}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="w-9 h-7 rounded object-cover shrink-0 bg-[#EAE7DF]"
                          />
                          <div className="min-w-0">
                            <div className="font-medium truncate">{grade.shortName}</div>
                            <div className="text-[11px] font-mono text-[#646D67]">
                              {grade.thicknessRange}
                            </div>
                          </div>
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
                {item.label}
              </a>
            );
          })}
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="block text-center w-full mt-2 px-4 py-3 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors"
          >
            Request Quote
          </a>
        </div>
      )}
    </header>
  );
}
