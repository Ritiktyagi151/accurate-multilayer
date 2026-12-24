import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BOARD_GRADES, COMPANY_INFO } from '../data/companyData';
import { BrandLogo } from './BrandLogo';
import { CertificationBadges } from './CertificationBadges';
import { RoutePath } from './Navbar';
import { SocialLinks } from './SocialLinks';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
  onOpenQuoteModal: () => void;
}

export function Footer({ onNavigate, onOpenQuoteModal }: FooterProps) {
  const { t } = useLanguage();
  const companyLinks: { label: string; path: RoutePath }[] = [
    { label: t.footer.links.home, path: '/' },
    { label: t.footer.links.allProducts, path: '/products' },
    { label: t.footer.links.industries, path: '/industries' },
    { label: t.footer.links.capabilities, path: '/capabilities' },
    { label: t.footer.links.gsmChart, path: '/gsm-chart' },
    { label: t.footer.links.about, path: '/about' },
    { label: t.nav.blog, path: '/blog' },
    { label: t.footer.links.contact, path: '/contact' },
  ];

  const go = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#08110C] text-slate-300 border-t border-white/10">
      {/* Integrated Visual Pre-Footer Call to Action with Fixed Parallax Background */}
      <div
        className="relative parallax-bg border-b border-white/10"
        style={{
          backgroundImage:
            "url('/src/assets/images/banner_hero_kappa_showcase_1797837279104.jpg')",
        }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#08110C]/82 via-[#0B1912]/72 to-[#08110C]/78"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#4ADE80] mb-2">
              {t.footer.ctaEyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
              {t.footer.ctaHeading}
            </h2>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">{t.footer.ctaSubcopy}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenQuoteModal}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#07130C] bg-[#4ADE80] hover:bg-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {t.nav.requestQuote}
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="/products"
              onClick={(e) => go(e, '/products')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
            >
              {t.footer.compareGrades}
            </a>
          </div>
        </div>
      </div>

      {/* Main 4-Column Footer Grid */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-5 sm:pt-12 sm:pb-6">
        <div className="grid grid-cols-12 gap-x-4 gap-y-9 sm:gap-x-8 lg:gap-8">
          {/* Column 1: Brand & Overview */}
          <div className="col-span-12 md:col-span-6 lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              aria-label="Accurate Multilayer Papers LLP Home"
              className="inline-block"
            >
              <BrandLogo inverted size="footer" />
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              North India’s pioneer manufacturer of 100% recycled multilayer rigid kappa boards,
              food-grade PE boards, and die-cut hospitality coasters.
            </p>

            <div className="pt-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-400 mb-2.5">
                {t.footer.followConnect}
              </div>
              <SocialLinks inverted />
            </div>
          </div>

          {/* Column 2: All 8 Product Pages */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-white mb-4">
              {t.footer.productGrades}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {BOARD_GRADES.map((grade) => (
                <li key={grade.id}>
                  <a
                    href={`/products/${grade.id}`}
                    onClick={(e) => go(e, `/products/${grade.id}`)}
                    className="group inline-flex items-center gap-1.5 text-slate-400 hover:text-[#4ADE80] transition-colors"
                  >
                    <span>{grade.shortName}</span>
                    <span className="text-[11px] font-mono text-slate-500 group-hover:text-[#4ADE80]/80 tabular-nums">
                      ({grade.thicknessRange.replace(' – ', '–')})
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company Navigation */}
          <div className="col-span-5 md:col-span-6 lg:col-span-2 min-w-0">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-white mb-3.5 sm:mb-4">
              {t.footer.company}
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-[13px] sm:text-sm">
              {companyLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => go(e, link.path)}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Mobile-only phone numbers to balance height under Company links */}
            <div className="mt-4 pt-3.5 border-t border-white/10 space-y-2 md:hidden">
              {COMPANY_INFO.phones.map((num) => (
                <a
                  key={`mob-${num}`}
                  href={`tel:${num.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-1.5 font-mono text-[11px] text-slate-200 hover:text-[#4ADE80] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3 h-3 text-[#4ADE80] shrink-0" />
                  <span>{num}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Locations & Email */}
          <div className="col-span-7 md:col-span-6 lg:col-span-3 space-y-3.5 sm:space-y-4 min-w-0">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-white">
              {t.footer.plantOffices}
            </h3>

            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open location in Google Maps"
              className="flex items-start gap-2 sm:gap-2.5 text-[11px] sm:text-xs text-slate-400 hover:text-[#4ADE80] leading-relaxed transition-colors group"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4ADE80] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-slate-200 group-hover:text-[#4ADE80] font-medium mb-0.5 transition-colors">
                  {COMPANY_INFO.plantAddress.title}
                </div>
                {COMPANY_INFO.plantAddress.lines.map((line) => (
                  <div key={line} className="break-words">{line}</div>
                ))}
              </div>
            </a>

            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open location in Google Maps"
              className="flex items-start gap-2 sm:gap-2.5 text-[11px] sm:text-xs text-slate-400 hover:text-[#4ADE80] leading-relaxed transition-colors group"
            >
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-500 group-hover:text-[#4ADE80] shrink-0 mt-0.5 transition-colors" />
              <div className="min-w-0">
                <div className="text-slate-200 group-hover:text-[#4ADE80] font-medium mb-0.5 transition-colors">
                  {COMPANY_INFO.registeredAddress.title}
                </div>
                {COMPANY_INFO.registeredAddress.lines.map((line) => (
                  <div key={line} className="break-words">{line}</div>
                ))}
              </div>
            </a>

            <div className="pt-1 space-y-1.5 min-w-0">
              {COMPANY_INFO.phones.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/[^+\d]/g, '')}`}
                  className="hidden md:flex items-center gap-2 font-mono text-xs text-slate-200 hover:text-[#4ADE80] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                  <span>{num}</span>
                </a>
              ))}
              {COMPANY_INFO.emails.map((addr) => (
                <a
                  key={addr}
                  href={`mailto:${addr}`}
                  className="flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-slate-300 hover:text-[#4ADE80] transition-colors min-w-0"
                >
                  <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#4ADE80] shrink-0" />
                  <span className="truncate">{addr}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications Strip (RoHS, 100% Recyclable, ISO 9001:2015 & FSC C145729) */}
        <div className="mt-7 pt-5 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-md">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-[#4ADE80] mb-1">
              {t.footer.certifications}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Verified responsible forestry, quality management, and 100% recyclable rigid board
              manufacturing standards across every dispatched pallet.
            </p>
          </div>
          <CertificationBadges layout="inline" />
        </div>
      </div>

      {/* Bottom Legal Strip */}
      <div className="border-t border-white/10 bg-[#050B08]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="text-slate-400">
              © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
            </span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-[#4ADE80] transition-colors"
            >
              Greater Noida, UP · New Delhi, India
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-slate-400">
            <span>FSC Certified · 100% Recycled Rigid Paper Boards</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span data-no-translate>
              Design and developed by{' '}
              <a
                href="https://www.jaiviktechnology.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#4ADE80] hover:text-white underline underline-offset-2 transition-colors font-medium"
              >
                Jaivik Technology India Pvt Ltd
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
