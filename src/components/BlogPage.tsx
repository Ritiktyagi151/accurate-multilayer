import { ArrowRight, Clock } from 'lucide-react';
import { useState } from 'react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogData';
import { ScrollReveal } from './ScrollReveal';

interface BlogPageProps {
  onBackHome: () => void;
  onNavigateGsm: () => void;
  onOpenPost: (postId: string) => void;
}

export function BlogPage({ onBackHome, onNavigateGsm, onOpenPost }: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof BLOG_CATEGORIES)[number]>('All');

  const visiblePosts =
    activeCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === activeCategory);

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
              {BLOG_CATEGORIES.map((cat) => {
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
                <article className="group card-lift w-full flex flex-col rounded-2xl overflow-hidden bg-white border border-[#E2DFD7] hover:border-[#15803D]/60">
                  <a
                    href={`/blog/${post.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenPost(post.id);
                    }}
                    className="block aspect-[16/9] bg-[#EAE7DF] overflow-hidden"
                    aria-label={`Read ${post.title}`}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </a>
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
                        <a
                          href={`/blog/${post.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenPost(post.id);
                          }}
                          className="hover:text-[#15803D] transition-colors"
                        >
                          {post.title}
                        </a>
                      </h2>
                      <p className="mt-2.5 text-sm text-[#4A524D] leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <a
                      href={`/blog/${post.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onOpenPost(post.id);
                      }}
                      className="inline-flex items-center gap-1.5 self-start text-xs font-semibold text-[#15803D] hover:text-[#076AB1] transition-colors"
                    >
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
