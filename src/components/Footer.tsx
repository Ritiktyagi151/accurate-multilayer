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
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand & Overview */}
          <div className="lg:col-span-4 space-y-4">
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
              food-grade PE boards, and die-cut hospitality coasters since {COMPANY_INFO.established}.
            </p>
            <div className="pt-2 text-xs text-slate-300 font-mono leading-relaxed">
              FSC Certified · 1,500–2,000 MT/mo · Zero-Pollution Process
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-sm">
              {COMPANY_INFO.phones.map((num) => (
                <a
                  key={num}
                  href={`tel:${num.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-200 hover:text-[#4ADE80] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#4ADE80]" />
                  {num}
                </a>
              ))}
            </div>

            <div className="pt-3">
              <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-400 mb-2.5">
                {t.footer.followConnect}
              </div>
              <SocialLinks inverted />
            </div>
          </div>

          {/* Column 2: All 8 Product Pages */}
          <div className="lg:col-span-3">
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
          <div className="lg:col-span-2">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-white mb-4">
              {t.footer.company}
            </h3>
            <ul className="space-y-2.5 text-sm">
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
          </div>

          {/* Column 4: Locations & Email */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-white">
              {t.footer.plantOffices}
            </h3>

            <div className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed">
              <MapPin className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
              <div>
                <div className="text-slate-200 font-medium mb-0.5">
                  {COMPANY_INFO.plantAddress.title}
                </div>
                {COMPANY_INFO.plantAddress.lines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-xs text-slate-400 leading-relaxed">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
              <div>
                <div className="text-slate-200 font-medium mb-0.5">
                  {COMPANY_INFO.registeredAddress.title}
                </div>
                {COMPANY_INFO.registeredAddress.lines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>

            <div className="pt-1 space-y-1.5">
              {COMPANY_INFO.emails.map((addr) => (
                <a
                  key={addr}
                  href={`mailto:${addr}`}
                  className="flex items-center gap-2 text-xs text-slate-300 hover:text-[#4ADE80] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                  <span className="truncate">{addr}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications Strip (RoHS, 100% Recyclable, ISO 9001:2015 & FSC C145729) */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-md">
            <h3 className="text-xs font-mono uppercase tracking-[0.12em] text-[#4ADE80] mb-1.5">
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
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-20 sm:pb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-slate-400">
              © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
            </span>
            <span aria-hidden="true">·</span>
            <span>Greater Noida, UP · New Delhi, India</span>
          </div>

          <span className="text-slate-400">FSC Certified · 100% Recycled Rigid Paper Boards</span>
        </div>
      </div>
    </footer>
  );
}
