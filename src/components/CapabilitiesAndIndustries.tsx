import {
  ArrowRight,
  Factory,
  Gauge,
  Layers,
  Leaf,
  Maximize2,
  Package,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { APPLICATIONS_SHOWCASE, ENGINEERING_SPECS, PLANT_GALLERY } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ScrollReveal } from './ScrollReveal';

const SPEC_ICONS = [Ruler, Factory, Maximize2, Layers, Gauge, ShieldCheck, Package, Leaf];

interface CapabilitiesAndIndustriesProps {
  onOpenCapabilitiesPage?: () => void;
  onOpenIndustriesPage?: () => void;
  onOpenProductPage?: (gradeId: string) => void;
}

export function CapabilitiesAndIndustries({
  onOpenCapabilitiesPage,
  onOpenIndustriesPage,
  onOpenProductPage,
}: CapabilitiesAndIndustriesProps) {
  const { ref: capRef, isVisible: capVisible } = useScrollReveal<HTMLElement>();
  const { ref: indRef, isVisible: indVisible } = useScrollReveal<HTMLElement>();
  const [failedApps, setFailedApps] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* Manufacturing Capabilities & Tolerances — Fixed Parallax Backdrop */}
      <section
        id="capabilities"
        ref={capRef}
        className="relative parallax-bg py-20 sm:py-28 text-white border-y border-white/10"
        style={{
          backgroundImage:
            "url('/src/assets/images/engineering_precision_backdrop_1797848261274.jpg')",
        }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#050E09]/80 via-[#07150E]/68 to-[#050E09]/86"
          aria-hidden="true"
        />

        <div
          className={`relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 reveal-up ${
            capVisible ? 'is-visible' : ''
          }`}
        >
          {/* Editorial Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/15">
            <div className="max-w-2xl">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#4ADE80] mb-3">
                Engineering & Tolerance Standards
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white [text-wrap:balance] leading-tight">
                Built for High-Speed Box Making & Zero-Defect Conversion
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-xl">
                Every batch undergoes automated thickness gauging, moisture balancing, and surface
                calendering to prevent warping during high-speed grooving and wrapping.
              </p>
            </div>

            {onOpenCapabilitiesPage && (
              <div className="shrink-0">
                <a
                  href="/capabilities"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenCapabilitiesPage();
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#06120B] bg-[#4ADE80] hover:bg-white rounded-lg transition-colors whitespace-nowrap"
                >
                  Explore Plant & QA Lab
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </div>

          {/* 4-Column Precision KPI Ribbon */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-white/15">
            {[
              { value: '1.0–3.5 mm', label: 'Calendered Caliper Range' },
              { value: '1,500–2,000 MT', label: 'Monthly Mill Capacity' },
              { value: '± 0.05 mm', label: 'Thickness Tolerance' },
              { value: '± 3.0%', label: 'Basis Weight (GSM)' },
            ].map((kpi, i) => (
              <div
                key={kpi.label}
                className={`py-5 sm:py-7 pr-3 sm:pr-4 ${
                  i < 2 ? 'border-b border-white/10 lg:border-b-0' : ''
                } ${i > 0 ? 'lg:pl-8 lg:border-l lg:border-white/15' : ''} ${
                  i % 2 === 1 ? 'pl-3 sm:pl-4 border-l border-white/15 lg:pl-8' : ''
                }`}
              >
                <div className="font-mono text-lg sm:text-2xl lg:text-3xl font-semibold text-white tabular-nums tracking-tight break-words">
                  {kpi.value}
                </div>
                <div className="mt-1 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#4ADE80]/90">
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>

          {/* Sleek 4×2 Translucent Specification Cards */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {ENGINEERING_SPECS.map((spec, idx) => {
              const Icon = SPEC_ICONS[idx] ?? Gauge;
              return (
                <ScrollReveal
                  key={spec.label}
                  variant="scale"
                  delayMs={(idx % 4) * 65}
                  className="flex"
                >
                  <div className="w-full p-5 rounded-xl bg-[#07140D]/62 hover:bg-[#0B2015]/82 border border-white/14 hover:border-[#4ADE80]/55 transition-colors flex flex-col gap-3">
                    <div className="w-9 h-9 rounded-lg bg-[#4ADE80]/15 border border-[#4ADE80]/30 text-[#4ADE80] inline-flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-slate-300/80">
                        {spec.label}
                      </div>
                      <div className="mt-1 font-mono text-[15px] font-semibold text-white tabular-nums leading-snug">
                        {spec.value}
                      </div>
                      <div className="mt-1 text-xs text-slate-300 leading-relaxed">
                        {spec.detail}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Compliance Footnote */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-300/85">
            <span>Greater Noida Facility · Plot No. 47, Ecotech Extension-1</span>
            <span className="text-[#4ADE80]">ISO 9001:2015 · FSC™ C145729 · RoHS Compliant</span>
          </div>
        </div>
      </section>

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
