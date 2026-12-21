import { ArrowLeft, ArrowRight, Check, Layers } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BOARD_GRADES, BoardGrade } from '../data/companyData';
import { BoardVisualizer3D } from './BoardVisualizer3D';
import { GsmChartSection } from './GsmChartSection';
import { QuoteContactSection } from './QuoteContactSection';
import { ScrollReveal } from './ScrollReveal';

interface ProductDetailPageProps {
  grade: BoardGrade;
  onBackHome: () => void;
  onOpenProductsDirectory: () => void;
  onSelectProductPage: (gradeId: string) => void;
  onRequestQuote: (gradeName: string, thicknessMm: number) => void;
}

export function ProductDetailPage({
  grade,
  onBackHome,
  onOpenProductsDirectory,
  onSelectProductPage,
  onRequestQuote,
}: ProductDetailPageProps) {
  const [quoteThickness, setQuoteThickness] = useState(grade.defaultThicknessMm);
  const [activePhoto, setActivePhoto] = useState<'main' | 'app'>('main');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setQuoteThickness(grade.defaultThicknessMm);
    setActivePhoto('main');
    setImgFailed(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [grade.id, grade.defaultThicknessMm]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const otherGrades = BOARD_GRADES.filter((g) => g.id !== grade.id);

  const specRows = [
    { label: 'Thickness / Caliper Range', value: grade.thicknessRange },
    { label: 'Basis Weight (GSM)', value: grade.gsmRange },
    { label: 'Moisture Content', value: grade.moistureSpec },
    { label: 'Surface Finish', value: grade.surfaceFinish },
    { label: 'Standard Sheet Sizes', value: grade.standardSizes },
    { label: 'Custom Cut-to-Size Range', value: grade.customSizes },
    { label: 'Thickness Tolerance', value: '± 0.05 mm' },
    { label: 'Top Ply Material', value: grade.layers.topLabel },
    { label: 'Core Construction', value: grade.layers.coreLabel },
    { label: 'Bottom Ply Material', value: grade.layers.bottomLabel },
    { label: 'Packaging & Dispatch', value: 'Shrink-Wrap Palletized Bundles' },
    { label: 'Sustainability Compliance', value: 'FSC Certified · 100% Recyclable' },
  ];

  const shownImg = activePhoto === 'main' ? grade.image : grade.applicationImage;
  const shownAlt = activePhoto === 'main' ? grade.imageAlt : grade.applicationImageAlt;

  return (
    <div className="bg-[#F7F6F2]">
      {/* Breadcrumb & Product Hero */}
      <section className="pt-8 pb-14 sm:pt-12 sm:pb-16 border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#5B635E]">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onBackHome();
                }}
                className="hover:text-[#0F291E] font-medium transition-colors"
              >
                Home
              </a>
              <span aria-hidden="true">/</span>
              <a
                href="/products"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenProductsDirectory();
                }}
                className="hover:text-[#0F291E] font-medium transition-colors"
              >
                Products
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-[#0F291E] font-medium">{grade.shortName}</span>
            </nav>

            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onOpenProductsDirectory();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F291E] hover:text-[#15803D] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              All Products
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-3">
                {grade.categoryLabel} · {grade.thicknessRange}
              </p>

              <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F291E] [text-wrap:balance]">
                {grade.name}
              </h1>

              <p className="mt-3 text-base sm:text-lg font-medium text-[#3F4541]">
                {grade.tagline}
              </p>

              <p className="mt-4 text-sm sm:text-base text-[#4A524D] leading-relaxed max-w-2xl">
                {grade.description}
              </p>

              <ul className="mt-6 space-y-2.5">
                {grade.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#1A1D1B]">
                    <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onRequestQuote(grade.name, quoteThickness)}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request Quote for {grade.shortName}
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('visualizer')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0F291E] border border-[#C9C4B8] hover:bg-[#EAE7DF] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Layers className="w-4 h-4" />
                  Inspect 3D Cross-Section
                </button>
              </div>
            </div>

            {/* Product Gallery + Layer Stack Summary */}
            <div className="lg:col-span-6 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-[#E2DFD7] bg-[#EAE7DF] aspect-[4/3]">
                {!imgFailed ? (
                  <img
                    src={shownImg}
                    alt={shownAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-6 text-sm font-medium text-[#0F291E]">
                    {grade.name}
                  </div>
                )}
              </div>

              {/* Thumbnail Switcher */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActivePhoto('main');
                    setImgFailed(false);
                  }}
                  className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    activePhoto === 'main'
                      ? 'bg-white border-[#15803D]'
                      : 'bg-white/70 border-[#E2DFD7] hover:border-[#B9B3A5]'
                  }`}
                >
                  <img
                    src={grade.image}
                    alt={grade.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-16 h-12 rounded-lg object-cover shrink-0 bg-[#EAE7DF]"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#0F291E]">Sheet Finish</div>
                    <div className="text-[11px] text-[#5B635E] truncate">{grade.shortName}</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActivePhoto('app');
                    setImgFailed(false);
                  }}
                  className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    activePhoto === 'app'
                      ? 'bg-white border-[#15803D]'
                      : 'bg-white/70 border-[#E2DFD7] hover:border-[#B9B3A5]'
                  }`}
                >
                  <img
                    src={grade.applicationImage}
                    alt={grade.applicationImageAlt}
                    referrerPolicy="no-referrer"
                    className="w-16 h-12 rounded-lg object-cover shrink-0 bg-[#EAE7DF]"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#0F291E]">End-Use Showcase</div>
                    <div className="text-[11px] text-[#5B635E] truncate">
                      {grade.applications[0]}
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* End-Use Applications Photo Grid */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-1.5">
              End-Use Applications
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
              What Converters Build With {grade.shortName}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {grade.applicationGallery.map((item, idx) => (
              <ScrollReveal key={item.title} variant="scale" delayMs={idx * 70} className="flex">
                <figure className="w-full rounded-xl overflow-hidden border border-[#E2DFD7] bg-[#F7F6F2] flex flex-col">
                  <div className="aspect-[4/3] bg-[#EAE7DF] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-3.5 text-sm font-semibold text-[#0F291E]">
                    {item.title}
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3D Product Visualizer focused on this grade */}
      <BoardVisualizer3D
        selectedGradeId={grade.id}
        onSelectGrade={onSelectProductPage}
        onRequestSampleQuote={(_, thickness) => {
          setQuoteThickness(thickness);
          onRequestQuote(grade.name, thickness);
        }}
      />

      {/* Complete Technical Datasheet Table */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
              Technical Datasheet
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
              {grade.name} Specifications
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 border-t border-[#E2DFD7]">
            {specRows.map((row) => (
              <div
                key={row.label}
                className="py-3.5 border-b border-[#EFECE4] flex items-baseline justify-between gap-4"
              >
                <span className="text-sm text-[#4A524D]">{row.label}</span>
                <span className="text-sm font-mono font-medium text-[#0F291E] text-right tabular-nums">
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Thickness-to-GSM Chart focused on this grade */}
      <GsmChartSection
        key={grade.id}
        surface="stone"
        initialGradeId={grade.id}
        onRequestQuote={onRequestQuote}
      />

      {/* Switch to Other Product Pages */}
      <section className="py-16 sm:py-20 bg-[#F7F6F2] border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-1.5">
                Other Product Pages
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
                Explore More Accurate Board Grades
              </h2>
            </div>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onOpenProductsDirectory();
              }}
              className="text-sm font-semibold text-[#15803D] hover:text-[#0F291E] transition-colors self-start sm:self-auto"
            >
              View All 8 Grades →
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherGrades.map((other) => (
              <a
                key={other.id}
                href={`/products/${other.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectProductPage(other.id);
                }}
                className="text-left rounded-xl overflow-hidden bg-white border border-[#E2DFD7] hover:border-[#15803D] transition-colors flex flex-col justify-between"
              >
                <div className="aspect-[4/3] bg-[#EAE7DF] overflow-hidden">
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-mono text-[#5B635E]">
                      {other.thicknessRange}
                    </span>
                    <div className="text-sm font-semibold text-[#0F291E] mt-0.5">{other.name}</div>
                  </div>
                  <span className="text-xs font-semibold text-[#15803D]">View Product →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-filled Quote Form */}
      <div id="product-quote">
        <QuoteContactSection
          preselectedGradeName={grade.name}
          preselectedThickness={quoteThickness}
        />
      </div>
    </div>
  );
}
