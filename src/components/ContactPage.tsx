import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import { QuoteContactSection } from './QuoteContactSection';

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
      <section className="pt-8 pb-8 sm:pt-12 border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-6">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#5B635E]">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onBackHome();
                }}
                className="hover:text-[#0F291E] font-medium"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#0F291E] font-medium">Contact & Quote</span>
            </nav>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F291E] hover:text-[#15803D]"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                Sales & Sample Dispatch
              </p>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F291E] [text-wrap:balance]">
                Connect With Our Greater Noida Plant Team
              </h1>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/9] rounded-xl overflow-hidden border border-[#E2DFD7] bg-[#EAE7DF]">
                <img
                  src="/src/assets/images/palletized_shrink_dispatch_1797675861953.jpg"
                  alt="Shrink-wrapped rigid board pallets ready for dispatch from Greater Noida warehouse"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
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
