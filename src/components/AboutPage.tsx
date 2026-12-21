import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect } from 'react';
import { COMPANY_INFO, INDUSTRIES } from '../data/companyData';
import { ScrollReveal } from './ScrollReveal';

interface AboutPageProps {
  onBackHome: () => void;
  onOpenProductsDirectory: () => void;
  onOpenContactPage: () => void;
}

const SUSTAINABILITY_PILLARS = [
  {
    title: '01. Waste-to-Wealth Recovery',
    text: 'Every tonne of Accurate rigid board diverts post-consumer and industrial paper scrap from landfills into long-life structural packaging.',
  },
  {
    title: '02. Zero-Pollution Closed Loop',
    text: 'Our Greater Noida plant operates closed-loop water recycling and clean lamination chemistry without toxic effluent discharge.',
  },
  {
    title: '03. FSC Responsible Sourcing',
    text: 'Certified material custody ensures packaging converters and global consumer electronics brands meet strict ESG audits.',
  },
];

export function AboutPage({
  onBackHome,
  onOpenProductsDirectory,
  onOpenContactPage,
}: AboutPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-[#F7F6F2]">
      <section className="pt-8 pb-14 sm:pt-12 sm:pb-16 border-b border-[#E2DFD7]">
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
              <span className="text-[#0F291E] font-medium">About & Sustainability</span>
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                  Established {COMPANY_INFO.established} · Greater Noida, UP
                </p>
                <h1 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#0F291E] [text-wrap:balance]">
                  {COMPANY_INFO.plantHeadline}
                </h1>
                <p className="mt-4 text-sm sm:text-base text-[#4A524D] leading-relaxed">
                  Founded in 2015, {COMPANY_INFO.legalName} pioneered dedicated multilayer rigid
                  board manufacturing in North India—replacing imported chipboard with locally
                  engineered, FSC-certified recycled rigid boards.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={onOpenProductsDirectory}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer"
                >
                  Browse Board Grades
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenContactPage}
                  className="px-5 py-3 text-sm font-semibold text-[#0F291E] border border-[#C9C4B8] hover:bg-[#EAE7DF] rounded-lg transition-colors cursor-pointer"
                >
                  Contact Our Team
                </button>
              </div>
            </div>

            <ScrollReveal variant="right" delayMs={80} className="lg:col-span-6 flex items-center">
              <div className="w-full aspect-[4/3] lg:aspect-[16/11] rounded-2xl overflow-hidden border border-[#E2DFD7] bg-[#EAE7DF]">
                <img
                  src="/src/assets/images/recycled_pulp_sustainability_1797675860012.jpg"
                  alt="Recovered paper bales and eco-friendly rigid board lamination at Accurate Multilayer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-20 bg-[#0F291E] text-white">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <ScrollReveal variant="left">
            <div className="h-full p-7 rounded-2xl bg-white/5 border border-white/12">
              <h2 className="text-xl font-semibold text-white mb-3">01. Our Vision</h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {COMPANY_INFO.vision}
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="right" delayMs={90}>
            <div className="h-full p-7 rounded-2xl bg-white/5 border border-white/12">
              <h2 className="text-xl font-semibold text-white mb-3">02. Our Mission</h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {COMPANY_INFO.mission}
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Sustainability Pillars */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
              Environmental Stewardship
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
              Built on a Zero-Pollution Circular Model
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUSTAINABILITY_PILLARS.map((p, index) => (
              <ScrollReveal key={p.title} variant="up" delayMs={index * 90}>
                <div className="h-full p-6 rounded-xl bg-[#F7F6F2] border border-[#E2DFD7]">
                  <h3 className="text-lg font-semibold text-[#0F291E]">{p.title}</h3>
                  <p className="mt-2 text-sm text-[#4A524D] leading-relaxed">{p.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Gallery */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E] mb-8">
            Sectors Powered by Accurate Boards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind, index) => (
              <ScrollReveal key={ind.title} variant="scale" delayMs={(index % 3) * 80}>
                <div className="h-full rounded-xl overflow-hidden bg-white border border-[#E2DFD7]">
                  <div className="aspect-[4/3] bg-[#EAE7DF]">
                    <img
                      src={ind.image}
                      alt={ind.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-semibold text-[#0F291E]">{ind.title}</h3>
                    <p className="mt-1 text-sm text-[#4A524D]">{ind.subtitle}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
