import { COMPANY_INFO } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AboutSustainabilitySectionProps {
  onOpenAboutPage?: () => void;
}

export function AboutSustainabilitySection({
  onOpenAboutPage,
}: AboutSustainabilitySectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className="relative parallax-bg py-20 sm:py-24 text-white"
      style={{
        backgroundImage:
          "url('/src/assets/images/banner_hero_eco_sustainability_1797837278482.jpg')",
      }}
    >
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#07140D]/82 via-[#0F291E]/74 to-[#07140D]/78"
        aria-hidden="true"
      />
      <div
        className={`relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 reveal-up ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-mono uppercase tracking-wider text-[#4ADE80] mb-3">
              About Accurate Multilayer · Est. {COMPANY_INFO.established}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-white [text-wrap:balance]">
              {COMPANY_INFO.plantHeadline}
            </h2>
            <p className="mt-5 text-base text-slate-300 leading-relaxed">
              Operating on a zero-pollution “Waste to Wealth” model, we transform recovered
              post-consumer and industrial paper streams into precision-laminated rigid boards
              that replace virgin wood and plastic substrates across India and export markets.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-white/5 border border-white/12">
                <h3 className="text-base font-semibold text-white mb-2">01. Our Vision</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {COMPANY_INFO.vision}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/12">
                <h3 className="text-base font-semibold text-white mb-2">02. Our Mission</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {COMPANY_INFO.mission}
                </p>
              </div>
            </div>

            {onOpenAboutPage && (
              <div className="mt-7">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenAboutPage();
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#4ADE80] hover:text-white transition-colors"
                >
                  Read Our Full Sustainability Story →
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#152F23] aspect-[16/10]">
              <img
                src="/src/assets/images/recycled_pulp_sustainability_1797675860012.jpg"
                alt="Recycled paper bales beside freshly laminated rigid paperboard sheets"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
