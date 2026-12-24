import { ArrowDownRight, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { RoutePath } from './Navbar';
import { ScrollReveal } from './ScrollReveal';

interface HeroSectionProps {
  onExplore3D: () => void;
  onRequestQuote: () => void;
  onNavigate: (path: RoutePath) => void;
}

interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  image: string;
  thumbLabel: string;
  alt: string;
  primaryLabel: string;
  primaryAction: '3d' | 'products' | 'capabilities' | 'about';
  secondaryLabel: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'kappa-boards',
    eyebrow: 'Greater Noida, India · Rigid Board Manufacturing',
    headline: 'Engineered Multilayer Rigid Boards for Iconic Packaging',
    subcopy:
      'High-density, 100% recycled grey, white, kraft, and carbon-black kappa boards calibrated from 1.0 mm to 4.0 mm (660 to 2,640 GSM) for zero-warp box conversion.',
    image: '/src/assets/images/banner_hero_kappa_showcase_1797837279104.jpg',
    thumbLabel: 'Kappa Boards',
    alt: 'Fanned stack of multilayer charcoal black, kraft, white, and grey rigid kappa boards on dark basalt stone',
    primaryLabel: 'Explore 3D Board Specs',
    primaryAction: '3d',
    secondaryLabel: 'Request Sample Kit',
  },
  {
    id: 'luxury-packaging',
    eyebrow: 'Luxury Rigid Box & Electronics Substrate',
    headline: 'Precision Flatness Built for Sharp 90° Corners',
    subcopy:
      'Powering flagship smartphone boxes, watch presentation cases, cosmetics, and luxury hampers across India with ±0.05 mm thickness consistency.',
    image: '/src/assets/images/banner_hero_luxury_packaging_1797837276838.jpg',
    thumbLabel: 'Luxury Boxes',
    alt: 'Luxury rigid gift boxes, emerald watch cases, and matte black smartphone boxes crafted from kappa board',
    primaryLabel: 'Browse Board Grades',
    primaryAction: 'products',
    secondaryLabel: 'Request Quote',
  },
  {
    id: 'automation-mill',
    eyebrow: '1,500–2,000 MT Monthly Production Capacity',
    headline: "North India's First Automated Rigid Board Plant",
    subcopy:
      'Calendered multi-ply lamination lines and rotary sheeters delivering custom sheet sizes from 550 × 430 mm up to 1600 × 1400 mm on schedule.',
    image: '/src/assets/images/banner_hero_manufacturing_line_1797837277548.jpg',
    thumbLabel: 'Automated Mill',
    alt: 'Automated paperboard calender lamination line and towering pallets of grey rigid boards inside Greater Noida plant',
    primaryLabel: 'View Plant & QA Lab',
    primaryAction: 'capabilities',
    secondaryLabel: 'Book Mill Inquiry',
  },
  {
    id: 'sustainability',
    eyebrow: 'Zero-Pollution Waste to Wealth Model',
    headline: '100% Recycled Strength Without Compromise',
    subcopy:
      'Transforming recovered paper bales into FSC-certified rigid paperboards inside a closed-loop, eco-friendly facility engineered for modern ESG goals.',
    image: '/src/assets/images/banner_hero_eco_sustainability_1797837278482.jpg',
    thumbLabel: 'Eco Recycled',
    alt: 'Recycled natural kraft paper bales beside smooth white and grey rigid board stacks in sunlit studio',
    primaryLabel: 'Our Sustainability Story',
    primaryAction: 'about',
    secondaryLabel: 'Request Quote',
  },
];

const MINI_BANNERS: {
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  path: RoutePath;
}[] = [
  {
    title: 'Grey & White Kappa Boards',
    subtitle: '1.0 – 4.0 mm · Bookbinding & Rigid Boxes',
    image: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
    alt: 'Grey and white laminated rigid kappa board sheets fanned out',
    path: '/products/white-grey',
  },
  {
    title: 'Food-Grade PE Barrier Boards',
    subtitle: 'Grease & Oil Resistant · Mithai & Bakery',
    image: '/src/assets/images/food_grade_packaging_1797426876703.jpg',
    alt: 'Food-grade PE lined paperboard sweet and chocolate cartons',
    path: '/products/pe-food-grey',
  },
  {
    title: 'Black, Kraft & Coasters',
    subtitle: 'Double-Faced Luxury & Die-Cut Hospitality',
    image: '/src/assets/images/rigid_coasters_hospitality_1797675860057.jpg',
    alt: 'Thick die-cut matte black and kraft rigid board drink coasters',
    path: '/products/rigid-coasters',
  },
  {
    title: 'Quality Lab & Dispatch',
    subtitle: '±0.05 mm Caliper · Shrink-Wrap Pallets',
    image: '/src/assets/images/quality_testing_lab_1797675860266.jpg',
    alt: 'Quality technician testing rigid greyboard caliper with digital micrometer',
    path: '/capabilities',
  },
];

export function HeroSection({ onExplore3D, onRequestQuote, onNavigate }: HeroSectionProps) {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const currentCopy = t.hero.slides[activeIndex] ?? t.hero.slides[0];

  const handlePrimaryAction = (action: HeroSlide['primaryAction']) => {
    if (action === '3d') onExplore3D();
    else if (action === 'products') onNavigate('/products');
    else if (action === 'capabilities') onNavigate('/capabilities');
    else onNavigate('/about');
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section id="top" className="bg-[#0B1510]">
      {/* Full-Bleed Cinematic Hero Banner Slider */}
      <div
        className="relative w-full min-h-[640px] sm:h-[660px] lg:h-[700px] xl:h-[720px] overflow-hidden flex flex-col justify-between"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Crossfading Full-Bleed Background Images */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                loading={idx === 0 ? 'eager' : 'lazy'}
                fetchPriority={idx === 0 ? 'high' : 'low'}
                decoding="async"
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover object-center ${
                  isActive && !paused ? 'hero-zoom-active' : ''
                }`}
              />
              {/* Lighter editorial scrim so hero photography shines clearly */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#07100B]/58 via-[#07100B]/30 to-[#07100B]/5" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07100B]/55 via-transparent to-[#07100B]/18" />
            </div>
          );
        })}

        {/* Main Hero Copy Container */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-[104px] sm:pt-[124px] lg:pt-[138px] pb-5 flex-1 flex flex-col justify-start">
          <div className="max-w-2xl">
            <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.14em] text-[#4ADE80] mb-2.5">
              {currentCopy.eyebrow}
            </p>

            <h1 className="font-display text-[clamp(1.7rem,3.4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white [text-wrap:balance]">
              {currentCopy.headline}
            </h1>

            <p className="mt-3.5 text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-xl">
              {currentCopy.subcopy}
            </p>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3.5">
              <button
                type="button"
                onClick={() => handlePrimaryAction(currentSlide.primaryAction)}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#07130C] bg-[#4ADE80] hover:bg-white rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                {currentCopy.primaryLabel}
                {currentSlide.primaryAction === '3d' ? (
                  <ArrowDownRight className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </button>

              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 sm:py-3.5 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4ADE80]"
              >
                {currentCopy.secondaryLabel}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Visual Thumbnail Banner Switcher + Prev/Next Arrows */}
        <div className="relative z-10 max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-7 shrink-0">
          <div className="flex items-end justify-between gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 flex-1 max-w-3xl">
              {HERO_SLIDES.map((slide, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={active}
                    className={`group relative overflow-hidden rounded-lg border text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#4ADE80] ring-1 ring-[#4ADE80]/50'
                        : 'border-white/20 opacity-75 hover:opacity-100 hover:border-white/50'
                    }`}
                  >
                    <div className="relative aspect-[16/9] sm:aspect-[2/1] w-full overflow-hidden">
                      <img
                        src={slide.image}
                        alt=""
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        className={`absolute inset-0 ${
                          active ? 'bg-black/15' : 'bg-black/32 group-hover:bg-black/15'
                        }`}
                      />
                      <span className="absolute inset-x-2.5 bottom-2 text-[11px] sm:text-xs font-semibold text-white truncate">
                        {t.hero.slides[idx]?.thumbLabel ?? slide.thumbLabel}
                      </span>
                    </div>
                    {active && !paused && (
                      <div
                        key={`prog-${activeIndex}`}
                        className="h-[2.5px] w-full bg-[#4ADE80] hero-progress-bar"
                      />
                    )}
                    {active && paused && <div className="h-[2.5px] w-full bg-[#4ADE80]" />}
                  </button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous hero banner"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next hero banner"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Card Visual Category Banner Strip directly beneath main slider */}
      <div className="bg-[#0B1510] border-t border-white/10 py-6 sm:py-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MINI_BANNERS.map((banner, idx) => (
              <ScrollReveal key={banner.title} variant="up" delayMs={idx * 65}>
                <a
                  href={banner.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(banner.path);
                  }}
                  className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-white/15 hover:border-[#4ADE80] transition-colors flex items-end"
                >
                  <img
                    src={banner.image}
                    alt={banner.alt}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/62 via-black/22 to-transparent" />
                  <div className="relative z-10 p-4 w-full">
                    <div className="text-sm font-semibold text-white leading-snug flex items-center justify-between gap-2">
                      <span>{banner.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#4ADE80] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                    </div>
                    <p className="text-[11px] text-slate-300 mt-1">{banner.subtitle}</p>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>

          {/* 4-Column Quantitative Proof Strip */}
          <ScrollReveal variant="up" delayMs={80}>
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {t.hero.metrics.map((metric) => (
                <div key={metric.value} className="space-y-0.5">
                  <div className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white tabular-nums">
                    {metric.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-300">{metric.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
