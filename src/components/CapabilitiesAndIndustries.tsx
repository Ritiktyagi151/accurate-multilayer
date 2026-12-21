import { useState } from 'react';
import { ENGINEERING_SPECS, INDUSTRIES, PLANT_GALLERY } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface CapabilitiesAndIndustriesProps {
  onOpenCapabilitiesPage?: () => void;
}

export function CapabilitiesAndIndustries({
  onOpenCapabilitiesPage,
}: CapabilitiesAndIndustriesProps) {
  const { ref: capRef, isVisible: capVisible } = useScrollReveal<HTMLElement>();
  const { ref: indRef, isVisible: indVisible } = useScrollReveal<HTMLElement>();
  const [plantImgFailed, setPlantImgFailed] = useState(false);
  const [failedIndustries, setFailedIndustries] = useState<Record<string, boolean>>({});

  return (
    <>
      {/* Manufacturing Capabilities & Tolerances */}
      <section
        id="capabilities"
        ref={capRef}
        className={`py-20 sm:py-24 bg-white border-y border-[#E2DFD7] reveal-up ${
          capVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Plant Image */}
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#E2DFD7] bg-[#EAE7DF]">
                {!plantImgFailed ? (
                  <img
                    src="/src/assets/images/manufacturing_plant_facility_1797426874296.jpg"
                    alt="Accurate Multilayer Papers automated lamination and rotary sheeting facility in Greater Noida"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setPlantImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-display text-lg font-semibold text-[#0F291E]">
                      Greater Noida Manufacturing Plant
                    </span>
                    <span className="text-sm text-[#525954] mt-1">
                      Plot No. 47, Ecotech Extension-1
                    </span>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6">
                  <p className="text-xs font-mono text-white">
                    Automated Calendering · Rotary Sheeting · Zero-Effluent Recycling
                  </p>
                </div>
              </div>
            </div>

            {/* Technical Specifications Table */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                  Engineering & Tolerance Standards
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F291E] [text-wrap:balance]">
                  Built for High-Speed Box Making & Zero-Defect Conversion
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#4A524D] leading-relaxed">
                  Every batch undergoes automated thickness gauging, moisture balancing, and
                  surface smoothness calibration to prevent warping during high-speed grooving and
                  wrapping.
                </p>
              </div>

              <div className="mt-8 border-t border-[#E2DFD7] divide-y divide-[#EFECE4]">
                {ENGINEERING_SPECS.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4"
                  >
                    <div className="text-sm font-medium text-[#1A1D1B]">{spec.label}</div>
                    <div className="sm:text-right">
                      <span className="font-mono text-sm font-medium text-[#0F291E] tabular-nums">
                        {spec.value}
                      </span>
                      <span className="block text-xs text-[#646D67]">{spec.detail}</span>
                    </div>
                  </div>
                ))}
              </div>

              {onOpenCapabilitiesPage && (
                <div className="mt-6">
                  <a
                    href="/capabilities"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCapabilitiesPage();
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#15803D] hover:text-[#0F291E] transition-colors"
                  >
                    Explore Full Plant & QA Lab Gallery →
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* 3-Photo Facility & Quality Showcase Strip */}
          <div className="mt-14 pt-12 border-t border-[#E2DFD7] grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANT_GALLERY.map((item) => (
              <figure
                key={item.title}
                className="rounded-xl overflow-hidden border border-[#E2DFD7] bg-[#F7F6F2]"
              >
                <div className="aspect-[16/10] bg-[#EAE7DF] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="p-4">
                  <div className="text-sm font-semibold text-[#0F291E]">{item.title}</div>
                  <p className="mt-1 text-xs text-[#4A524D] leading-relaxed">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served Showcase */}
      <section
        ref={indRef}
        className={`py-20 sm:py-24 bg-[#F7F6F2] reveal-up ${indVisible ? 'is-visible' : ''}`}
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
              Industries Served
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0F291E] [text-wrap:balance]">
              Trusted Across Packaging, Publishing & Hospitality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind) => (
              <div
                key={ind.title}
                className="rounded-xl overflow-hidden bg-white border border-[#E2DFD7] flex flex-col"
              >
                <div className="aspect-[4/3] bg-[#EAE7DF] overflow-hidden">
                  {!failedIndustries[ind.title] ? (
                    <img
                      src={ind.image}
                      alt={ind.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIndustries((prev) => ({ ...prev, [ind.title]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm font-medium text-[#0F291E]">
                      {ind.title}
                    </div>
                  )}
                </div>
                <div className="p-5 flex-1">
                  <h3 className="text-lg font-semibold text-[#0F291E]">{ind.title}</h3>
                  <p className="mt-1.5 text-sm text-[#4A524D] leading-relaxed">{ind.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
