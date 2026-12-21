import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
  onExplore3D: () => void;
  onRequestQuote: () => void;
}

const KEY_METRICS = [
  { value: 'Est. 2015', label: "North India's 1st Rigid Board Plant" },
  { value: '1,500–2,000 MT', label: 'Monthly Production Capacity' },
  { value: '1.0 – 3.5 mm', label: 'Calibrated Multi-Ply Thickness' },
  { value: '100% Recycled', label: 'FSC Certified · Zero Pollution' },
];

export function HeroSection({ onExplore3D, onRequestQuote }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="top" className="pt-10 pb-16 sm:pt-14 sm:pb-20 bg-[#F7F6F2]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-4">
                Greater Noida, India · FSC Certified Manufacturing
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.028em] text-[#0F291E] [text-wrap:balance]">
                Engineered Multilayer Rigid Boards for Sustainable Packaging
              </h1>

              <p className="mt-6 text-base sm:text-lg text-[#454C47] leading-relaxed max-w-xl">
                Accurate Multilayer Papers LLP manufactures high-strength, 100% recycled rigid
                kappa boards, food-grade PE boards, and precision die-cut coasters—delivering
                maximum thickness with minimum weight for global brands.
              </p>
            </div>

            <div className="mt-8 pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExplore3D}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#15803D]"
              >
                Explore 3D Board Specs
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F291E] bg-transparent hover:bg-[#EAE7DF] border border-[#C9C4B8] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
              >
                Request Sample Kit
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Hero Photography with Stretched Height & Zero-Broken-Image Fallback */}
          <div className="lg:col-span-6">
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[360px] rounded-2xl overflow-hidden border border-[#DCD8CE] bg-[#E5E2D9]">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/hero_rigid_board_stack_1797426876671.jpg"
                  alt="Precision-cut multilayer grey boards, white-lined boards, kraft boards, and black kappa boards"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#E5E2D9] to-[#D6D1C4]">
                  <span className="font-display text-lg font-semibold text-[#0F291E]">
                    Multilayer Rigid Board Stack
                  </span>
                  <span className="text-sm text-[#454C47] mt-1">
                    1.0 mm – 3.5 mm Caliper · Greater Noida Plant
                  </span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-mono text-[#E2E8F0] tracking-wide">
                  550 × 430 mm to 1600 × 1400 mm · Custom Sheet Conversion
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Quantitative Proof Strip */}
        <div className="mt-10 sm:mt-14 pt-8 border-t border-[#DFDBD0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {KEY_METRICS.map((metric) => (
            <div key={metric.value} className="space-y-1">
              <div className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#0F291E] tabular-nums">
                {metric.value}
              </div>
              <div className="text-sm text-[#525954]">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
