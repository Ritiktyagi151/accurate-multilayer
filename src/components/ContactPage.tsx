import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { QuoteContactSection } from './QuoteContactSection';
import { VisitorCounter } from './VisitorCounter';

interface ContactPageProps {
  onBackHome: () => void;
  preselectedGradeName?: string;
  preselectedThickness?: number;
}

export function ContactPage({
  onBackHome,
  preselectedGradeName,
  preselectedThickness,
}: ContactPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-[#F7F6F2]">
      {/* Photographic Hero Banner */}
      <section className="relative bg-[#0B1912] text-white overflow-hidden">
        <img
          src="/src/assets/images/palletized_shrink_dispatch_1797675861953.jpg"
          alt="Shrink-wrapped rigid board pallets ready for dispatch from Greater Noida warehouse"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07130C]/94 via-[#0B1912]/80 to-[#0B1912]/50"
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
              <span className="text-[#4ADE80] font-medium">Contact & Quote</span>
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
                Sales & Sample Dispatch
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance] leading-[1.08]">
                Connect With Our Greater Noida Plant Team
              </h1>
              <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
                Request mill-direct pricing, custom cut-to-size sheet quotes, or physical swatch
                sample kits with fast dispatch across India and export markets.
              </p>
            </div>

            <div className="shrink-0">
              <VisitorCounter />
            </div>
          </div>
        </div>
      </section>

      <QuoteContactSection
        preselectedGradeName={preselectedGradeName}
        preselectedThickness={preselectedThickness}
      />
    </div>
  );
}
