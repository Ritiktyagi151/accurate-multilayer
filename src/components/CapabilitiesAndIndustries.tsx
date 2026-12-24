import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { APPLICATIONS_SHOWCASE, PLANT_GALLERY } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ScrollReveal } from './ScrollReveal';

interface CapabilitiesAndIndustriesProps {
  onOpenCapabilitiesPage?: () => void;
  onOpenIndustriesPage?: () => void;
  onOpenProductPage?: (gradeId: string) => void;
}

export function CapabilitiesAndIndustries({
  onOpenIndustriesPage,
  onOpenProductPage,
}: CapabilitiesAndIndustriesProps) {
  const { ref: indRef, isVisible: indVisible } = useScrollReveal<HTMLElement>();
  const [failedApps, setFailedApps] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* 3-Photo Facility & Quality Showcase Strip */}
      <section className="py-14 sm:py-16 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANT_GALLERY.map((item, idx) => (
              <ScrollReveal key={item.title} variant="up" delayMs={idx * 80} className="flex">
                <figure className="card-lift w-full rounded-xl overflow-hidden border border-[#E2DFD7] bg-[#F7F6F2] flex flex-col">
                  <div className="aspect-[16/10] bg-[#EAE7DF] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <figcaption className="p-4 flex-1">
                    <div className="text-sm font-semibold text-[#0F291E]">{item.title}</div>
                    <p className="mt-1 text-xs text-[#4A524D] leading-relaxed">{item.caption}</p>
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full 12-Image End-Use Applications Showcase */}
      <section
        id="applications"
        ref={indRef}
        className={`py-20 sm:py-24 bg-[#F7F6F2] reveal-up ${indVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                Applications Gallery · 12 End-Uses
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-[#0F291E] [text-wrap:balance]">
                Trusted Across Packaging, Publishing & Hospitality
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#4A524D] leading-relaxed">
                Explore how converters transform Accurate Multilayer rigid boards into everyday
                flagship boxes, books, puzzles, hampers, and coasters.
              </p>
            </div>

            {onOpenIndustriesPage && (
              <a
                href="/industries"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenIndustriesPage();
                }}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#15803D] hover:text-[#0F291E] transition-colors shrink-0 self-start md:self-auto"
              >
                Explore All Industries
                <ArrowRight className="w-4 h-4" />
              </a>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPLICATIONS_SHOWCASE.map((app, idx) => (
              <ScrollReveal
                key={app.title}
                variant="up"
                delayMs={(idx % 4) * 65}
                className="flex"
              >
                <a
                  href={`/products/${app.gradeId}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenProductPage?.(app.gradeId);
                  }}
                  className="group card-lift w-full rounded-xl overflow-hidden bg-white border border-[#E2DFD7] hover:border-[#15803D] flex flex-col"
                >
                  <div className="aspect-[4/3] bg-[#EAE7DF] overflow-hidden relative">
                    {!failedApps[app.title] ? (
                      <img
                        src={app.image}
                        alt={app.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedApps((prev) => ({ ...prev, [app.title]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm font-medium text-[#0F291E]">
                        {app.title}
                      </div>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#15803D]">
                        {app.category}
                      </div>
                      <h3 className="mt-1 text-sm font-semibold text-[#0F291E] group-hover:text-[#15803D] transition-colors leading-snug">
                        {app.title}
                      </h3>
                    </div>
                    <div className="pt-2 border-t border-[#F1EFE9] flex items-center justify-between text-xs text-[#525954]">
                      <span>{app.gradeLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#15803D] transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
