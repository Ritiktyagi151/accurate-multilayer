import { ArrowLeft, ArrowRight, CheckCircle2, Clock, FileSpreadsheet, Layers } from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogData';
import { ScrollReveal } from './ScrollReveal';

interface BlogDetailPageProps {
  post: BlogPost;
  onBackHome: () => void;
  onBackToBlog: () => void;
  onOpenPost: (postId: string) => void;
  onOpenProduct: (gradeId: string) => void;
  onNavigateGsm: () => void;
  onRequestQuote: (gradeName?: string) => void;
}

export function BlogDetailPage({
  post,
  onBackHome,
  onBackToBlog,
  onOpenPost,
  onOpenProduct,
  onNavigateGsm,
  onRequestQuote,
}: BlogDetailPageProps) {
  const relatedPosts = BLOG_POSTS.filter((item) => item.id !== post.id).slice(0, 3);

  return (
    <div className="bg-[#F7F6F2]">
      {/* Dark Photographic Article Hero */}
      <section className="relative bg-[#0B1912] text-white overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-40"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07130C]/92 via-[#0B1912]/78 to-[#0B1912]/48"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12 sm:pt-36 sm:pb-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-300 mb-5"
          >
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
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onBackToBlog();
              }}
              className="hover:text-[#4ADE80] transition-colors font-medium"
            >
              Blog
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-white font-medium truncate max-w-[240px] sm:max-w-md">
              {post.title}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em] mb-3">
            <span className="text-[#4ADE80] font-semibold">{post.category}</span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-200 inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
            <span className="text-slate-400">·</span>
            <span className="text-slate-300">{post.date}</span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-white max-w-4xl leading-[1.14] [text-wrap:balance]">
            {post.title}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            {post.excerpt}
          </p>

          <p className="mt-4 text-xs font-mono text-slate-300">By {post.author}</p>
        </div>
      </section>

      {/* Main Article Body + Sidebar */}
      <article className="py-12 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onBackToBlog();
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F291E] hover:text-[#076AB1] transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to All Articles
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Editorial Content Column */}
            <div className="lg:col-span-8 space-y-8">
              <div className="rounded-2xl overflow-hidden border border-[#E2DFD7] bg-[#EAE7DF] aspect-[16/9]">
                <img
                  src={post.image}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-white rounded-2xl border border-[#E2DFD7] p-6 sm:p-10 space-y-8">
                {post.sections.map((section) => (
                  <section key={section.heading} className="space-y-3">
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F291E] tracking-tight leading-snug">
                      {section.heading}
                    </h2>
                    <div className="space-y-4 text-sm sm:text-base text-[#3F4541] leading-relaxed">
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            {/* Sticky Right Sidebar: Key Takeaways & Actions */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-[116px]">
              <div className="bg-white rounded-2xl border border-[#E2DFD7] p-6 space-y-4">
                <h2 className="font-display text-base font-bold text-[#0F291E] tracking-tight">
                  Key Takeaways
                </h2>
                <ul className="space-y-3">
                  {post.keyTakeaways.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3F4541] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#0B1912] text-white rounded-2xl p-6 space-y-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-[#4ADE80]">
                  <Layers className="w-3.5 h-3.5" />
                  Recommended Grade
                </div>
                <h3 className="font-display text-lg font-bold leading-snug">
                  {post.recommendedGradeLabel}
                </h3>
                <div className="space-y-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(post.recommendedGradeId)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#07130C] bg-[#4ADE80] hover:bg-white rounded-lg transition-colors cursor-pointer"
                  >
                    View Grade Specs
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuote(post.recommendedGradeLabel)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors cursor-pointer"
                  >
                    Request Sample / Quote
                  </button>
                  <button
                    type="button"
                    onClick={onNavigateGsm}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-[#4ADE80] hover:text-white transition-colors cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5" />
                    Compare on GSM Chart
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="py-12 sm:py-16 bg-white border-t border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-1">
                Continue Reading
              </p>
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F291E]">
                Related Articles
              </h2>
            </div>
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onBackToBlog();
              }}
              className="text-xs font-semibold text-[#076AB1] hover:text-[#0F291E] transition-colors"
            >
              View All Articles →
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((item, idx) => (
              <ScrollReveal key={item.id} variant="up" delayMs={idx * 65} className="flex">
                <a
                  href={`/blog/${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPost(item.id);
                  }}
                  className="group card-lift w-full flex flex-col rounded-2xl overflow-hidden bg-[#F7F6F2] border border-[#E2DFD7] hover:border-[#15803D]"
                >
                  <div className="aspect-[16/10] bg-[#EAE7DF] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#076AB1] mb-1.5">
                        {item.category} · {item.readTime}
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0F291E] group-hover:text-[#15803D] transition-colors leading-snug">
                        {item.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#15803D]">
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
