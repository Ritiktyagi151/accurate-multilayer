import { BOARD_GRADES, COMPANY_INFO } from '../data/companyData';
import { BrandLogo } from './BrandLogo';
import { RoutePath } from './Navbar';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#0B140F] text-slate-300 border-t border-white/10 py-14">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <a href="/" onClick={(e) => go(e, '/')} aria-label="Accurate Multilayer Home">
              <BrandLogo inverted />
            </a>
            <p className="mt-3 text-xs text-slate-400 leading-relaxed max-w-sm">
              {COMPANY_INFO.legalName} · Plot No. 47, Ecotech Extension-1, Greater Noida - 201308,
              Uttar Pradesh, India.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Product Pages
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              {BOARD_GRADES.map((grade) => (
                <li key={grade.id}>
                  <a
                    href={`/products/${grade.id}`}
                    onClick={(e) => go(e, `/products/${grade.id}`)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {grade.shortName}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Company Pages
            </h3>
            <ul className="space-y-2 text-xs font-medium text-slate-300">
              <li>
                <a href="/" onClick={(e) => go(e, '/')} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => go(e, '/products')}
                  className="hover:text-white transition-colors"
                >
                  All Products
                </a>
              </li>
              <li>
                <a
                  href="/capabilities"
                  onClick={(e) => go(e, '/capabilities')}
                  className="hover:text-white transition-colors"
                >
                  Manufacturing & QA
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => go(e, '/about')}
                  className="hover:text-white transition-colors"
                >
                  About & Sustainability
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => go(e, '/contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact & Request Quote
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p>FSC Certified · 100% Recycled Rigid Paper Boards</p>
        </div>
      </div>
    </footer>
  );
}
