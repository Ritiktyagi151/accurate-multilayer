import { ArrowRight, Box } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BOARD_GRADES, BoardCategory } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ScrollReveal } from './ScrollReveal';

interface ProductCatalogSectionProps {
  selectedGradeId: string;
  onInspectIn3D: (gradeId: string) => void;
  onOpenProductPage: (gradeId: string) => void;
  onViewAllProducts?: () => void;
}

const FILTERS: { id: 'all' | BoardCategory; label: string }[] = [
  { id: 'all', label: 'All Grades (8)' },
  { id: 'standard', label: 'Standard & Duplex' },
  { id: 'specialty', label: 'Food Grade & Black' },
  { id: 'converted', label: 'Rigid Coasters' },
];

export function ProductCatalogSection({
  selectedGradeId,
  onInspectIn3D,
  onOpenProductPage,
  onViewAllProducts,
}: ProductCatalogSectionProps) {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | BoardCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const visibleGrades =
    activeFilter === 'all'
      ? BOARD_GRADES
      : BOARD_GRADES.filter((g) => g.category === activeFilter);

  return (
    <section
      id="products"
      ref={ref}
      className={`py-20 sm:py-24 bg-[#F7F6F2] reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
              {t.products.eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-[#0F291E] [text-wrap:balance]">
              {t.products.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Interactive Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-1 p-1 bg-[#EAE7DF] rounded-lg w-full sm:w-auto"
              role="tablist"
              aria-label="Filter product grades"
            >
              {FILTERS.map((f) => {
                const active = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveFilter(f.id)}
                    className={`px-2.5 sm:px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0F291E] shadow-xs'
                        : 'text-[#4A524D] hover:text-[#0F291E]'
                    }`}
                  >
                    {t.products.filters[f.id]}
                  </button>
                );
              })}
            </div>

            {onViewAllProducts && (
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onViewAllProducts();
                }}
                className="text-xs font-semibold text-[#15803D] hover:text-[#0F291E] transition-colors whitespace-nowrap"
              >
                {t.products.compareAllSpecs}
              </a>
            )}
          </div>
        </div>

        {/* Clean Visual Product Grade Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleGrades.map((grade, index) => {
            const isSelectedIn3D = grade.id === selectedGradeId;
            return (
              <ScrollReveal
                key={grade.id}
                variant="scale"
                delayMs={(index % 4) * 70}
                className="flex"
              >
                <article
                  className={`group card-lift w-full flex flex-col rounded-xl overflow-hidden bg-white border ${
                    isSelectedIn3D
                      ? 'border-[#15803D] ring-1 ring-[#15803D]/25'
                      : 'border-[#E2DFD7] hover:border-[#15803D]/60'
                  }`}
                >
                {/* Product Photography Slot */}
                <a
                  href={`/products/${grade.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProductPage(grade.id);
                  }}
                  className="block aspect-[4/3] bg-[#EAE7DF] overflow-hidden relative"
                  aria-label={`View ${grade.name} details`}
                >
                  {!failedImages[grade.id] ? (
                    <img
                      src={grade.image}
                      alt={grade.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [grade.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-4 text-center text-xs font-medium text-[#0F291E]">
                      {grade.name}
                    </div>
                  )}
                </a>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-mono text-[#5B635E] tabular-nums">
                        {grade.thicknessRange}
                      </span>
                      <div className="flex items-center -space-x-1 shrink-0" aria-hidden="true">
                        <span
                          className="w-2.5 h-2.5 rounded-sm border border-black/20"
                          style={{ backgroundColor: grade.layers.topColor }}
                        />
                        <span
                          className="w-2.5 h-2.5 rounded-sm border border-black/20"
                          style={{ backgroundColor: grade.layers.coreColor }}
                        />
                        <span
                          className="w-2.5 h-2.5 rounded-sm border border-black/20"
                          style={{ backgroundColor: grade.layers.bottomColor }}
                        />
                      </div>
                    </div>

                    <h3 className="text-[15px] font-semibold text-[#0F291E] leading-snug">
                      <a
                        href={`/products/${grade.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenProductPage(grade.id);
                        }}
                        className="hover:text-[#15803D] transition-colors"
                      >
                        {grade.shortName}
                      </a>
                    </h3>

                    <p className="mt-1 text-xs text-[#4A524D] leading-relaxed line-clamp-2">
                      {grade.tagline}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F0EDE6] flex items-center justify-between gap-2">
                    <a
                      href={`/products/${grade.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProductPage(grade.id);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F291E] hover:text-[#15803D] transition-colors whitespace-nowrap"
                    >
                      {t.products.viewDetails}
                      <ArrowRight className="w-3.5 h-3.5 text-[#15803D] transition-transform group-hover:translate-x-0.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onInspectIn3D(grade.id)}
                      title={`Inspect ${grade.shortName} in 3D`}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        isSelectedIn3D
                          ? 'bg-[#15803D]/15 text-[#15803D]'
                          : 'bg-[#F3F1EB] text-[#0F291E] hover:bg-[#EAE7DF]'
                      }`}
                    >
                      <Box className="w-3 h-3" />
                      3D
                    </button>
                  </div>
                </div>
              </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
