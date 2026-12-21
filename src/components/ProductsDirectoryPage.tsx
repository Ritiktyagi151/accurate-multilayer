import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BOARD_GRADES, BoardCategory } from '../data/companyData';
import { GsmChartSection } from './GsmChartSection';
import { ScrollReveal } from './ScrollReveal';

interface ProductsDirectoryPageProps {
  onBackHome: () => void;
  onOpenProductPage: (gradeId: string) => void;
  onOpenContactPage: () => void;
}

const FILTERS: { id: 'all' | BoardCategory; label: string }[] = [
  { id: 'all', label: 'All Grades (8)' },
  { id: 'standard', label: 'Standard & Duplex' },
  { id: 'specialty', label: 'Food Grade & Black' },
  { id: 'converted', label: 'Rigid Coasters' },
];

export function ProductsDirectoryPage({
  onBackHome,
  onOpenProductPage,
  onOpenContactPage,
}: ProductsDirectoryPageProps) {
  const [filter, setFilter] = useState<'all' | BoardCategory>('all');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const grades =
    filter === 'all' ? BOARD_GRADES : BOARD_GRADES.filter((g) => g.category === filter);

  return (
    <div className="bg-[#F7F6F2]">
      {/* Page Header */}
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
              <span className="text-[#0F291E] font-medium">Products</span>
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

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                Complete Product Directory
              </p>
              <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F291E] [text-wrap:balance]">
                Accurate Multilayer Rigid Board Grades
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#4A524D] leading-relaxed">
                Compare all 8 FSC-certified, 100% recycled rigid paperboard grades engineered for
                luxury packaging, confectionery, bookbinding, and hospitality coasters.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE7DF] rounded-lg self-start lg:self-auto"
              role="tablist"
              aria-label="Filter product grades"
            >
              {FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    filter === f.id
                      ? 'bg-white text-[#0F291E] shadow-xs'
                      : 'text-[#4A524D] hover:text-[#0F291E]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Cards Grid */}
      <section className="py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {grades.map((grade, index) => (
              <ScrollReveal
                key={grade.id}
                variant="scale"
                delayMs={(index % 4) * 70}
                className="flex"
              >
                <article className="w-full rounded-xl overflow-hidden bg-white border border-[#E2DFD7] hover:border-[#15803D] transition-colors flex flex-col justify-between">
                  <div>
                    <a
                      href={`/products/${grade.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProductPage(grade.id);
                      }}
                      className="block aspect-[4/3] bg-[#EAE7DF] overflow-hidden"
                    >
                      <img
                        src={grade.image}
                        alt={grade.imageAlt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                      />
                    </a>

                    <div className="p-5 pb-0">
                      <div className="text-xs text-[#5B635E] mb-2">
                        {grade.categoryLabel} ·{' '}
                        <span className="font-mono tabular-nums">{grade.thicknessRange}</span>
                      </div>
                      <h2 className="text-lg font-semibold text-[#0F291E]">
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
                      </h2>
                      <p className="mt-2 text-sm text-[#4A524D] leading-relaxed">
                        {grade.description}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-4 mt-4 border-t border-[#EFECE4] space-y-3">
                    <div className="text-xs font-mono text-[#0F291E] tabular-nums">
                      {grade.gsmRange}
                    </div>
                    <a
                      href={`/products/${grade.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenProductPage(grade.id);
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors"
                    >
                      Open Full Specs & 3D View
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Side-by-Side Comparison Matrix */}
      <section className="py-14 sm:py-16 bg-white border-t border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-1.5">
                Specification Matrix
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
                Quick Grade Comparison
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenContactPage}
              className="px-4 py-2.5 text-xs font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
            >
              Request Swatch Book
            </button>
          </div>

          <ScrollReveal variant="up" delayMs={80}>
            <div className="overflow-x-auto border border-[#E2DFD7] rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F7F6F2] border-b border-[#E2DFD7] text-xs font-mono uppercase text-[#5B635E]">
                    <th className="py-3.5 px-4">Board Grade</th>
                    <th className="py-3.5 px-4">Caliper Range</th>
                    <th className="py-3.5 px-4">GSM Range</th>
                    <th className="py-3.5 px-4">Surface Finish</th>
                    <th className="py-3.5 px-4">Key Applications</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFECE4]">
                  {BOARD_GRADES.map((g) => (
                    <tr key={g.id} className="hover:bg-[#FAF9F6]">
                      <td className="py-3.5 px-4 font-semibold text-[#0F291E] whitespace-nowrap">
                        <a
                          href={`/products/${g.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenProductPage(g.id);
                          }}
                          className="hover:text-[#15803D]"
                        >
                          {g.name}
                        </a>
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums whitespace-nowrap">
                        {g.thicknessRange}
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums whitespace-nowrap">
                        {g.gsmRange}
                      </td>
                      <td className="py-3.5 px-4 text-[#4A524D]">{g.surfaceFinish}</td>
                      <td className="py-3.5 px-4 text-[#4A524D]">
                        {g.applications.slice(0, 2).join(', ')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <GsmChartSection surface="stone" />
    </div>
  );
}
