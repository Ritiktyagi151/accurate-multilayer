import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BOARD_GRADES, INDUSTRY_SECTORS } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CertificationBadges } from './CertificationBadges';

interface IndustriesPageProps {
  onBackHome: () => void;
  onOpenProductPage: (gradeId: string) => void;
  onRequestQuote: (gradeName?: string) => void;
}

function RevealBlock({
  id,
  className = '',
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  return (
    <div
      id={id}
      ref={ref}
      className={`reveal-up ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export function IndustriesPage({
  onBackHome,
  onOpenProductPage,
  onRequestQuote,
}: IndustriesPageProps) {
  const scrollToSector = (id: string) => {
    const el = document.getElementById(`industry-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="bg-[#F7F6F2] min-h-screen">
      {/* Photographic Hero Header */}
      <div className="relative bg-[#0B1912] text-white overflow-hidden">
        <img
          src="/src/assets/images/banner_hero_luxury_packaging_1797837276838.jpg"
          alt="Rigid packaging boxes, confectionery cartons, and hospitality coasters made from multilayer paperboard"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07130C]/95 via-[#0B1912]/80 to-[#0B1912]/55" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pt-36 sm:pb-16">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4ADE80] hover:text-white transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </button>

          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#4ADE80] mb-2">
              Industries We Serve
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white [text-wrap:balance]">
              Engineered Rigid Boards for Every Packaging & Publishing Sector
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              From flagship smartphone boxes and grease-proof mithai cartons to lay-flat hardcover
              books and absorbent hospitality coasters, Accurate Multilayer supplies precision-cut
              FSC-certified boards tailored to high-speed converting lines.
            </p>
          </div>

          {/* Quick Jump Bar */}
          <div className="mt-8 flex flex-wrap gap-2">
            {INDUSTRY_SECTORS.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() => scrollToSector(sector.id)}
                className="px-3.5 py-2 rounded-lg text-xs font-medium bg-white/10 hover:bg-[#4ADE80] hover:text-[#07130C] text-white border border-white/15 transition-colors cursor-pointer"
              >
                {sector.shortLabel}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sector Detail Alternating Bands */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16 sm:space-y-20">
        {INDUSTRY_SECTORS.map((sector, index) => {
          const reverse = index % 2 === 1;
          const recommendedGrades = sector.recommendedGradeIds
            .map((id) => BOARD_GRADES.find((g) => g.id === id))
            .filter(Boolean);

          return (
            <RevealBlock
              key={sector.id}
              id={`industry-${sector.id}`}
              className="scroll-mt-24 pb-14 sm:pb-16 border-b border-[#E2DFD7] last:border-b-0 last:pb-0"
            >
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Image */}
              <div
                className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-[#EAE7DF] border border-[#DDD9CF] shadow-sm">
                  <img
                    src={sector.image}
                    alt={sector.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Copy & Recommended Grades */}
              <div
                className={`lg:col-span-6 space-y-5 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#15803D] mb-2">
                    <span className="uppercase tracking-[0.12em]">
                      0{index + 1} · {sector.shortLabel}
                    </span>
                    <span className="text-[#9AA19C]">·</span>
                    <span className="text-[#4A524D] tabular-nums">
                      Typical Caliper: {sector.typicalCaliper}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
                    {sector.title}
                  </h2>
                  <p className="mt-1.5 text-sm font-medium text-[#15803D]">{sector.tagline}</p>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#3F4541] leading-relaxed">
                    {sector.description}
                  </p>
                </div>

                {/* Key Applications */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {sector.applications.map((app) => (
                    <div
                      key={app}
                      className="flex items-center gap-2 text-sm text-[#1A1D1B]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                      <span>{app}</span>
                    </div>
                  ))}
                </div>

                {/* Recommended Board Grades */}
                <div className="pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#5B635E] mb-2.5">
                    Recommended Board Grades
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recommendedGrades.map((grade) =>
                      grade ? (
                        <button
                          key={grade.id}
                          type="button"
                          onClick={() => onOpenProductPage(grade.id)}
                          className="group inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-[#DCD8CE] hover:border-[#15803D] text-xs font-semibold text-[#0F291E] hover:text-[#15803D] transition-colors cursor-pointer"
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-black/20 shrink-0"
                            style={{ backgroundColor: grade.layers.topColor }}
                          />
                          <span>{grade.shortName}</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#15803D] transition-transform group-hover:translate-x-0.5" />
                        </button>
                      ) : null,
                    )}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onRequestQuote(recommendedGrades[0]?.name)
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer"
                  >
                    Request Samples for {sector.shortLabel}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              </article>
            </RevealBlock>
          );
        })}

        {/* Compliance & Certification Strip */}
        <RevealBlock className="rounded-2xl bg-[#0F291E] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#4ADE80] mb-2">
              Certified Mill Standards
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Quality & Sustainability You Can Audit
            </h2>
            <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
              Every pallet dispatched from our Greater Noida facility complies with international
              safety, recyclability, and responsible forestry standards for domestic and export
              converters.
            </p>
          </div>

          <CertificationBadges layout="inline" className="shrink-0" />
        </RevealBlock>
      </div>
    </section>
  );
}
