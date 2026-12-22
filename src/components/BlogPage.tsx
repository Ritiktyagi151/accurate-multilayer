import { ArrowRight, Clock, X } from 'lucide-react';
import { useState } from 'react';
import { ScrollReveal } from './ScrollReveal';

interface BlogPageProps {
  onBackHome: () => void;
  onNavigateGsm: () => void;
}

interface BlogPost {
  id: string;
  category: 'Technical Guide' | 'Packaging Design' | 'Sustainability';
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  content: string[];
  image: string;
}

const POSTS: BlogPost[] = [
  {
    id: 'gsm-to-mm-guide',
    category: 'Technical Guide',
    readTime: '4 min read',
    date: 'Mill Reference',
    title: 'How to Choose the Right Kappa Board Thickness (1.0 mm to 4.0 mm)',
    excerpt:
      'Understanding GSM density, ±0.05 mm caliper tolerance, and shrink-wrap bundle counts when specifying rigid boards for luxury boxes and bookbinding.',
    content: [
      'Selecting the right caliper thickness directly controls box rigidity, V-groove fold sharpness, and pallet freight efficiency. For lightweight presentation sleeves and stationery covers, 1.0 mm to 1.5 mm (660–990 GSM in Grey/Grey) offers crisp flexibility without cracking.',
      'Flagship smartphone packaging, cosmetics, and watch presentation boxes typically specify 2.0 mm to 2.5 mm boards (1320–1650 GSM), where ±0.05 mm thickness consistency prevents automated wrapping machines from jamming.',
      'Heavy luxury hampers, liquor boxes, and archival binders rely on 3.0 mm to 4.0 mm multi-ply boards (1980–2640 GSM) paired with controlled 8 ± 2% moisture content to stay completely warp-free during humid transit.',
    ],
    image: '/src/assets/images/grey_white_kappa_sheets_1797675859075.jpg',
  },
  {
    id: 'pe-food-grade-barrier',
    category: 'Packaging Design',
    readTime: '3 min read',
    date: 'Product Insight',
    title: 'Why Confectionery & Mithai Brands Choose PE-Lined Rigid Boards',
    excerpt:
      'Eliminate grease stains and moisture absorption inside sweet, chocolate, and bakery gift boxes using food-contact safe PE barrier lamination.',
    content: [
      'Traditional uncoated chipboard absorbs oil and sugar syrup within hours, dulling luxury outer wraps and compromising food safety standards. Our Accurate PE (Food Grade) / Grey board integrates a clean polyethylene barrier ply across the interior face.',
      'Available in 1.0 mm to 2.0 mm calipers (710–1420 GSM), the PE surface shields against ghee, cocoa butter, and condensation while keeping the structural strength of a 100% recycled rigid core.',
      'Converters can run PE-lined boards on standard die-cutting and rigid box lines while meeting hygienic food-packaging expectations across retail and festive export markets.',
    ],
    image: '/src/assets/images/food_grade_packaging_1797426876703.jpg',
  },
  {
    id: 'waste-to-wealth-fsc',
    category: 'Sustainability',
    readTime: '5 min read',
    date: 'ESG & Recycling',
    title: 'Inside Our Zero-Pollution Waste-to-Wealth Manufacturing Model',
    excerpt:
      'How recovered paper bales are transformed into FSC™ C145729 certified, 100% recyclable rigid paperboards in Greater Noida.',
    content: [
      'Global brands are phasing out plastic trays and virgin-fiber substrates in favor of verifiable circular paperboards. Since 2015, Accurate Multilayer Papers LLP has operated a closed-loop facility turning post-consumer and industrial recovered paper into premium multi-ply kappa boards.',
      'Calendered lamination bonds recovered plies under tightly regulated moisture and pressure — producing high compression strength and glassy flatness without toxic solvents or heavy-metal inks.',
      'Every pallet ships RoHS-compliant, ISO 9001:2015 inspected, and FSC-certified so packaging buyers can hit corporate ESG commitments with zero compromise on shelf aesthetics.',
    ],
    image: '/src/assets/images/recycled_pulp_sustainability_1797675860012.jpg',
  },
  {
    id: 'sharp-90-grooving',
    category: 'Technical Guide',
    readTime: '4 min read',
    date: 'Converter Tips',
    title: 'Preventing Board Warp & Achieving Sharp 90° V-Groove Corners',
    excerpt:
      'Moisture balance, grain direction, and adhesive selection tips used by North India’s leading rigid box converters.',
    content: [
      'Even slight moisture imbalance between inner and outer wraps can curl a lid before it reaches the customer. Storing shrink-wrapped pallets off the floor in climate-stable rooms preserves the mill-calibrated 8 ± 2% moisture window.',
      'Pair V-groove blades calibrated to leave a clean hinge ply with fast-tack low-water adhesives. Our calendered Grey/Grey and Both Side Black grades maintain uniform internal density so grooves cut smoothly without fuzzy dust or delamination.',
    ],
    image: '/src/assets/images/app_smartphone_electronics_box_1797846217774.jpg',
  },
];

const CATEGORIES = ['All', 'Technical Guide', 'Packaging Design', 'Sustainability'] as const;

export function BlogPage({ onBackHome, onNavigateGsm }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const visiblePosts =
    activeCategory === 'All' ? POSTS : POSTS.filter((p) => p.category === activeCategory);

  return (
    <div className="bg-[#F7F6F2]">
      {/* Dark Photographic Hero Banner */}
      <section className="relative bg-[#0B1912] text-white overflow-hidden">
        <img
          src="/src/assets/images/banner_hero_eco_sustainability_1797837278482.jpg"
          alt="Recycled kraft and grey kappa board stacks illustrating packaging engineering insights"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07130C]/94 via-[#0B1912]/80 to-[#0B1912]/50"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pt-36 sm:pb-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300 mb-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="hover:text-[#4ADE80] transition-colors font-medium"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium">Blog</span>
          </nav>

          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#4ADE80] mb-2">
            Packaging Knowledge Hub · Converter Guides
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl [text-wrap:balance]">
            Blog &amp; Technical Insights
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Practical guides on rigid board thickness selection, moisture control, PE food-grade
            barriers, and sustainable paperboard manufacturing.
          </p>
        </div>
      </section>

      {/* Filter & Posts */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#EAE7DF]">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active ? 'bg-white text-[#0F291E] shadow-xs' : 'text-[#4A524D] hover:text-[#0F291E]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onNavigateGsm}
              className="text-xs font-semibold text-[#076AB1] hover:text-[#0F291E] transition-colors cursor-pointer"
            >
              Open Official GSM Chart →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visiblePosts.map((post, idx) => (
              <ScrollReveal key={post.id} variant="up" delayMs={(idx % 2) * 70} className="flex">
                <article className="card-lift w-full flex flex-col rounded-2xl overflow-hidden bg-white border border-[#E2DFD7]">
                  <div className="aspect-[16/9] bg-[#EAE7DF] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-wider mb-2.5">
                        <span className="text-[#076AB1] font-semibold">{post.category}</span>
                        <span className="text-[#9BA39D]">·</span>
                        <span className="text-[#5B635E] inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#0F291E] leading-snug">
                        {post.title}
                      </h2>
                      <p className="mt-2.5 text-sm text-[#4A524D] leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedPost(post)}
                      className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#15803D] hover:text-[#076AB1] transition-colors cursor-pointer"
                    >
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07130C]/70"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white border border-[#DCD8CE] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] bg-[#EAE7DF]">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Close article"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#0F291E] inline-flex items-center justify-center shadow-sm hover:bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-wider">
                <span className="text-[#076AB1] font-semibold">{selectedPost.category}</span>
                <span className="text-[#9BA39D]">·</span>
                <span className="text-[#5B635E]">{selectedPost.readTime}</span>
              </div>
              <h2 className="font-display text-2xl font-bold text-[#0F291E] leading-tight">
                {selectedPost.title}
              </h2>
              <div className="space-y-4 pt-2 text-sm sm:text-base text-[#3F4541] leading-relaxed">
                {selectedPost.content.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
