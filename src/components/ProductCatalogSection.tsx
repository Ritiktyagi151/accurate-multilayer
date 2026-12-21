import { ArrowRight, Box } from 'lucide-react';
import { useState } from 'react';
import { BOARD_GRADES, BoardCategory } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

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
              Accurate Board Portfolio
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F291E] [text-wrap:balance]">
              Precision Rigid Boards for Every Structural Demand
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Interactive Filter Controls */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE7DF] rounded-lg"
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
                    className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0F291E] shadow-xs'
                        : 'text-[#4A524D] hover:text-[#0F291E]'
                    }`}
                  >
                    {f.label}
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
                Compare All Specs →
              </a>
            )}
          </div>
        </div>

        {/* Visual Product Grade Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleGrades.map((grade) => {
            const isSelectedIn3D = grade.id === selectedGradeId;
            return (
              <article
                key={grade.id}
                className={`group card-lift flex flex-col justify-between rounded-xl overflow-hidden bg-white border ${
                  isSelectedIn3D
                    ? 'border-[#15803D] ring-1 ring-[#15803D]/25'
                    : 'border-[#E2DFD7] hover:border-[#15803D]/60'
                }`}
              >
                {/* Product Photography Slot */}
                <div>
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

                  <div className="p-5 pb-0">
                    {/* Clean Unboxed Metadata Line + Color Stack Swatch */}
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <span className="text-xs text-[#5B635E]">
                        {grade.categoryLabel} ·{' '}
                        <span className="font-mono tabular-nums">{grade.thicknessRange}</span>
                      </span>
                      <div className="flex items-center -space-x-1 shrink-0" aria-hidden="true">
                        <span
                          className="w-3 h-3 rounded-sm border border-black/20"
                          style={{ backgroundColor: grade.layers.topColor }}
                        />
                        <span
                          className="w-3 h-3 rounded-sm border border-black/20"
                          style={{ backgroundColor: grade.layers.coreColor }}
                        />
                        <span
                          className="w-3 h-3 rounded-sm border border-black/20"
                          style={{ backgroundColor: grade.layers.bottomColor }}
                        />
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold text-[#0F291E] leading-snug">
                      <a
                        href={`/products/${grade.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenProductPage(grade.id);
                        }}
                        className="hover:text-[#15803D] transition-colors"
                      >
                        {grade.name}
                      </a>
                    </h3>

                    <p className="mt-2 text-sm text-[#4A524D] leading-relaxed">
                      {grade.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-4 mt-4 border-t border-[#EFECE4] space-y-3">
                  <p className="text-xs text-[#5B635E] leading-relaxed">
                    {grade.applications.join(' · ')}
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`/products/${grade.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProductPage(grade.id);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#0F291E] text-white hover:bg-[#15803D] transition-colors duration-150 whitespace-nowrap"
                    >
                      View Page
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onInspectIn3D(grade.id)}
                      className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        isSelectedIn3D
                          ? 'bg-[#15803D]/15 text-[#15803D] border border-[#15803D]/30'
                          : 'bg-[#F3F1EB] text-[#0F291E] hover:bg-[#EAE7DF]'
                      }`}
                    >
                      <Box className="w-3.5 h-3.5" />
                      3D View
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
