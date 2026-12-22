import { ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { RoutePath } from './Navbar';
import { ScrollReveal } from './ScrollReveal';

interface ShowcaseBannersProps {
  onNavigate: (path: RoutePath) => void;
}

const GALLERY_STRIP = [
  {
    title: 'Multi-Ply Kappa Sheets',
    caption: 'White & Grey laminated edges',
    image: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
    alt: 'Thick laminated grey and white kappa board sheets fanned neatly',
    path: '/products/white-grey' as RoutePath,
  },
  {
    title: 'Carbon Black & Natural Kraft',
    caption: 'Premium double-faced boards',
    image: '/src/assets/images/black_kraft_rigid_boards_1797675859610.jpg',
    alt: 'Stacked matte carbon black and unbleached natural kraft rigid paperboards',
    path: '/products/both-black' as RoutePath,
  },
  {
    title: 'Hardcover & Jigsaw Boards',
    caption: 'Lay-flat binding & game stock',
    image: '/src/assets/images/stationery_coasters_boards_1797426876855.jpg',
    alt: 'Hardcover bound books, photo albums, puzzles, and drink coasters on limestone',
    path: '/products/both-duplex' as RoutePath,
  },
  {
    title: 'Zero-Effluent Recycling Mill',
    caption: 'FSC recovered paper streams',
    image: '/src/assets/images/recycled_pulp_sustainability_1797675860012.jpg',
    alt: 'Recycled paper bales beside freshly laminated rigid board pallets',
    path: '/about' as RoutePath,
  },
];

export function ShowcaseBanners({ onNavigate }: ShowcaseBannersProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const go = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      ref={ref}
      className={`py-16 sm:py-20 bg-[#F6F5F0] reveal-up ${isVisible ? 'is-visible' : ''}`}
      aria-label="Featured Manufacturing and Packaging Showcases"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Dual Wide Editorial Split Banners */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ScrollReveal variant="left">
            <a
              href="/products/both-black"
              onClick={(e) => go(e, '/products/both-black')}
              className="group relative aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden border border-[#DCD8CE] flex items-end"
            >
              <img
                src="/src/assets/images/luxury_packaging_boxes_1797426876583.jpg"
                alt="Luxury rigid gift boxes, watch cases, and mobile phone packaging made from Accurate kappa board"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08120C]/90 via-[#08120C]/45 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8 max-w-md">
                <p className="text-xs font-mono uppercase tracking-wider text-[#4ADE80] mb-2">
                  Luxury & Electronics
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
                  Kappa Boards Built for Flagship Unboxing
                </h2>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#4ADE80] transition-colors">
                  Explore Black & Duplex Grades
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </ScrollReveal>

          <ScrollReveal variant="right" delayMs={80}>
            <a
              href="/capabilities"
              onClick={(e) => go(e, '/capabilities')}
              className="group relative aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden border border-[#DCD8CE] flex items-end"
            >
              <img
                src="/src/assets/images/palletized_shrink_dispatch_1797675861953.jpg"
                alt="Shrink-wrapped pallets of rigid boards ready for dispatch from Greater Noida warehouse"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08120C]/90 via-[#08120C]/45 to-transparent" />
              <div className="relative z-10 p-6 sm:p-8 max-w-md">
                <p className="text-xs font-mono uppercase tracking-wider text-[#FBBF24] mb-2">
                  Pan-India & Export Dispatch
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
                  Custom Sheet Sizes, Moisture-Guarded Pallets
                </h2>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-[#4ADE80] transition-colors">
                  See Facility & Dispatch Standards
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          </ScrollReveal>
        </div>

        {/* 4-Photo Visual Applications Strip */}
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {GALLERY_STRIP.map((item, idx) => (
            <ScrollReveal key={item.title} variant="up" delayMs={idx * 70}>
              <a
                href={item.path}
                onClick={(e) => go(e, item.path)}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden border border-[#DCD8CE] flex items-end"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/25 to-transparent" />
                <div className="relative z-10 p-3.5 sm:p-4">
                  <div className="text-sm font-semibold text-white leading-snug">{item.title}</div>
                  <div className="text-[11px] text-slate-200 mt-0.5">{item.caption}</div>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
