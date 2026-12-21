import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { BUYER_FAQS, ENGINEERING_SPECS, PLANT_GALLERY } from '../data/companyData';

interface CapabilitiesPageProps {
  onBackHome: () => void;
  onOpenContactPage: () => void;
}

const PROCESS_STEPS = [
  {
    step: '01. Fiber Selection & Pulping',
    detail:
      'Sorted FSC-certified recovered fiber and clean kraft streams are hydropulped in a closed-loop zero-effluent water system.',
  },
  {
    step: '02. Multi-Ply Lamination',
    detail:
      'Individual base plies are bonded with high-strength starch adhesives under calibrated hydraulic pressure for zero delamination.',
  },
  {
    step: '03. Machine Calendering',
    detail:
      'Precision steel calendar stacks compress boards to exact caliper tolerances (±0.05 mm) while delivering mirror-smooth surfaces.',
  },
  {
    step: '04. Rotary Sheeting & Shrink Dispatch',
    detail:
      'Sheets are cut from 550 × 430 mm up to 1600 × 1400 mm, moisture-verified, and shrink-wrapped on export-grade wooden pallets.',
  },
];

export function CapabilitiesPage({ onBackHome, onOpenContactPage }: CapabilitiesPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-[#F7F6F2]">
      {/* Header */}
      <section className="pt-8 pb-12 sm:pt-12 sm:pb-14 border-b border-[#E2DFD7]">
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
              <span className="text-[#0F291E] font-medium">Capabilities</span>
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

          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
              Greater Noida Manufacturing Facility
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F291E] [text-wrap:balance]">
              Automated Rigid Board Production & Quality Assurance
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#4A524D] leading-relaxed">
              Producing 1,500–2,000 metric tonnes per month at Plot No. 47, Ecotech Extension-1,
              Greater Noida with precision inline gauging and custom sheet conversion.
            </p>
          </div>
        </div>
      </section>

      {/* 3-Photo Facility & QA Lab Showcase */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANT_GALLERY.map((item) => (
              <figure
                key={item.title}
                className="rounded-2xl overflow-hidden border border-[#E2DFD7] bg-[#F7F6F2]"
              >
                <div className="aspect-[16/10] bg-[#EAE7DF] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <h2 className="text-lg font-semibold text-[#0F291E]">{item.title}</h2>
                  <p className="mt-1.5 text-sm text-[#4A524D] leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Stage Process & Full Engineering Table */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                Production Workflow
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
                Four-Stage Precision Conversion
              </h2>
            </div>

            <div className="space-y-4">
              {PROCESS_STEPS.map((s) => (
                <div key={s.step} className="p-5 rounded-xl bg-white border border-[#E2DFD7]">
                  <h3 className="text-base font-semibold text-[#0F291E]">{s.step}</h3>
                  <p className="mt-1.5 text-sm text-[#4A524D] leading-relaxed">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E2DFD7]">
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                Mill Standards
              </p>
              <h2 className="text-2xl font-bold text-[#0F291E] mb-6">
                Engineering Tolerances & Dispatch Specs
              </h2>

              <div className="border-t border-[#E2DFD7] divide-y divide-[#EFECE4]">
                {ENGINEERING_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <span className="text-sm font-medium text-[#1A1D1B]">{spec.label}</span>
                    <div className="sm:text-right">
                      <span className="font-mono text-sm font-medium text-[#0F291E] tabular-nums">
                        {spec.value}
                      </span>
                      <span className="block text-xs text-[#646D67]">{spec.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onOpenContactPage}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer"
                >
                  Schedule a Plant Visit or Request Specs
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Buyer FAQ Section */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
              Technical FAQs
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
              Procurement & Sizing Questions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BUYER_FAQS.map((faq) => (
              <div key={faq.q} className="p-6 rounded-xl bg-[#F7F6F2] border border-[#E2DFD7]">
                <h3 className="text-base font-semibold text-[#0F291E]">{faq.q}</h3>
                <p className="mt-2 text-sm text-[#4A524D] leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
