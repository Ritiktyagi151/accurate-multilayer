import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { OFFICIAL_GSM_NOTES } from '../data/companyData';
import { GsmChartSection } from './GsmChartSection';

interface GsmChartPageProps {
  onBackHome: () => void;
  onOpenProductsDirectory: () => void;
  onRequestQuote: (gradeName?: string, thicknessMm?: number) => void;
}

export function GsmChartPage({
  onBackHome,
  onOpenProductsDirectory,
  onRequestQuote,
}: GsmChartPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-[#F7F6F2]">
      {/* Photographic Hero Banner */}
      <section className="relative bg-[#0B1912] text-white overflow-hidden">
        <img
          src="/src/assets/images/banner_hero_kappa_showcase_1797837279104.jpg"
          alt="Stacked multilayer rigid kappa board sheets displaying crisp thickness and smooth finishes"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-42"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07130C]/94 via-[#0B1912]/80 to-[#0B1912]/48"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pt-36 sm:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onBackHome();
                }}
                className="hover:text-white font-medium transition-colors"
              >
                Home
              </a>
              <span aria-hidden="true" className="text-slate-500">
                /
              </span>
              <span className="text-[#4ADE80] font-medium">GSM Chart</span>
            </nav>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4ADE80] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </a>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#4ADE80] mb-2">
                Accurate Multilayer Mill Standards
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance] leading-[1.08]">
                Rigid Board GSM Chart
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                {OFFICIAL_GSM_NOTES.standardSizeNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onRequestQuote()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#07130C] bg-[#4ADE80] hover:bg-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Request Quote
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProductsDirectory();
                }}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
              >
                Browse Grades
              </a>
            </div>
          </div>
        </div>
      </section>

      <GsmChartSection surface="white" showHeading={false} onRequestQuote={onRequestQuote} />
    </div>
  );
}
