import { ArrowLeft, ArrowRight, Camera, CheckCircle2, Leaf } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  CERTIFICATIONS,
  COMPANY_INFO,
  ENGINEERING_SPECS,
  INDUSTRIES,
  PLANT_GALLERY,
} from '../data/companyData';
import { CertificationBadges } from './CertificationBadges';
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

const DESIGNATED_PARTNERS = [
  {
    id: 'akshay-jain',
    name: 'AKSHAY JAIN',
    role: 'Designated Partner',
    initials: 'AJ',
    photo: '/assets/directors/akshay-jain.jpg',
  },
  {
    id: 'amit-kumar-goyal',
    name: 'AMIT KUMAR GOYAL',
    role: 'Designated Partner',
    initials: 'AG',
    photo: '/assets/directors/amit-kumar-goyal.jpg',
  },
  {
    id: 'ashwani-mangal',
    name: 'ASHWANI MANGAL',
    role: 'Designated Partner',
    initials: 'AM',
    photo: '/assets/directors/ashwani-mangal.jpg',
  },
  {
    id: 'ankur-bansal',
    name: 'ANKUR BANSAL',
    role: 'Designated Partner',
    initials: 'AB',
    photo: '/assets/directors/ankur-bansal.jpg',
  },
];

const KEY_FACTS = [
  { value: 'Est. 2015', label: 'Incorporated 24 Jun 2015' },
  { value: '1,500–2,000 MT', label: 'Monthly Mill Capacity' },
  { value: '1.0 – 3.5 mm', label: 'Calendered Caliper (±0.05 mm)' },
  { value: '100% Recycled', label: 'FSC™ C145729 · Zero Pollution' },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Recovered Paper Sourcing',
    text: 'Sorted post-consumer and industrial recovered paper streams feed our closed-loop manufacturing facility in Greater Noida.',
  },
  {
    step: '02',
    title: 'Automated Multi-Ply Lamination',
    text: 'High-speed calender rollers bond multiple plies with onlining paper for uniform density, smooth faces, and zero-warp flatness.',
  },
  {
    step: '03',
    title: 'Micrometer & Moisture QA Lab',
    text: 'Every batch is verified for ±0.05 mm thickness tolerance, ±3% GSM basis weight, and controlled 8 ± 2% moisture balance.',
  },
  {
    step: '04',
    title: 'Custom Sheeting & Dispatch',
    text: 'Standard 31" × 41" / 25" × 36" and custom 550 × 430 mm to 1600 × 1400 mm bundles ship shrink-wrapped and palletized.',
  },
];

export function AboutPage({
  onBackHome,
  onOpenProductsDirectory,
  onOpenContactPage,
}: AboutPageProps) {
  const [missingPhotos, setMissingPhotos] = useState<Record<string, boolean>>({});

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
                <h1 className="font-display text-[clamp(1.65rem,2.6vw,2.35rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0F291E] [text-wrap:balance]">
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

          {/* Verified Key Facts Ribbon */}
          <div className="mt-10 pt-8 border-t border-[#E2DFD7] grid grid-cols-2 lg:grid-cols-4 gap-6">
            {KEY_FACTS.map((fact) => (
              <div key={fact.label}>
                <div className="font-mono text-lg sm:text-2xl font-bold text-[#0F291E] tabular-nums">
                  {fact.value}
                </div>
                <div className="mt-1 text-xs font-mono uppercase tracking-wider text-[#5B635E]">
                  {fact.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story & Zero-Pollution Policy */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <ScrollReveal variant="left" className="lg:col-span-7 space-y-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                  Our Story · Made in India
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E] [text-wrap:balance]">
                  A Journey of Excellence Since 2015
                </h2>
              </div>

              <div className="space-y-4 text-sm sm:text-[15px] text-[#3F4541] leading-relaxed">
                <p>
                  Accurate Multilayer Papers LLP started its journey of excellence in the year 2015
                  and has now become one of the pioneers in the paper packaging industry.
                </p>
                <p>
                  We, at Accurate Multilayer Papers LLP, take pride in the long-lasting association
                  that we have built with our clients and how we live them through. In our
                  commitment to give our clients only the best, we strive to continually improve our
                  technology and expertise to meet and exceed customer expectations and needs. We
                  relentlessly work towards nurturing an ambience of sincerity, jubilance, and
                  perfection.
                </p>
                <p>
                  We design and manufacture custom rigid boards with love and care.{' '}
                  <strong className="font-semibold text-[#0F291E]">Proudly, Made in India.</strong>{' '}
                  Accurate Multilayer Papers LLP is North India&apos;s first Rigid Board
                  Manufacturing Plant and also one of the leading providers of paper-based packaging
                  in India, with operations in North India.
                </p>
                <p>
                  Our experience and expertise create new opportunities for our customers and we are
                  constantly updating our pack design and innovations to provide the optimum choice
                  and Rigid Board Paper packaging supplies.
                </p>
                <p>
                  The key attribute of our products is consistency. We achieve this by using our
                  onlining paper.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delayMs={80} className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F7F6F2] border border-[#E2DFD7] border-l-4 border-l-[#15803D] space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#15803D]">
                  <Leaf className="w-4 h-4 shrink-0" />
                  Sustainability Commitment
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F291E] leading-snug">
                  Zero-Pollution (Environment Friendly) Policy
                </h3>
                <p className="text-sm sm:text-[15px] text-[#3F4541] leading-relaxed">
                  Because these products are 100% recyclable and produced sustainably, we help our
                  customers reduce their environmental footprint. Accurate is a manufacturer of
                  recycled paper rigid board and packaging and follows the ideology of{' '}
                  <strong className="font-semibold text-[#0F291E]">&ldquo;waste to wealth&rdquo;</strong>{' '}
                  and integrates this in every process, product, and practice.
                </p>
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

      {/* Dedicated Directors & Designated Partners Section */}
      <section
        id="directors"
        className="py-16 sm:py-20 bg-[#F7F6F2] border-b border-[#E2DFD7]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
              Leadership · Designated Partners
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
              Our Directors &amp; Leadership
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4A524D] leading-relaxed">
              Guided by our four designated partners overseeing manufacturing excellence,
              sustainability standards, and pan-India growth at Accurate Multilayer Papers LLP.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESIGNATED_PARTNERS.map((partner, idx) => {
              const showFallback = Boolean(missingPhotos[partner.id]);
              return (
                <ScrollReveal key={partner.id} variant="up" delayMs={idx * 70}>
                  <article className="h-full rounded-2xl overflow-hidden bg-white border border-[#E2DFD7] flex flex-col">
                    <div className="relative aspect-[4/5] bg-gradient-to-b from-[#0F291E] to-[#173A2B] flex flex-col items-center justify-center overflow-hidden">
                      {!showFallback ? (
                        <img
                          src={partner.photo}
                          alt={`${partner.name} — ${partner.role}`}
                          loading="lazy"
                          onError={() =>
                            setMissingPhotos((prev) => ({ ...prev, [partner.id]: true }))
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-3 px-4 text-center">
                          <div className="w-20 h-20 rounded-full bg-white/10 border border-white/20 text-[#4ADE80] font-display text-2xl font-bold flex items-center justify-center tracking-wide">
                            {partner.initials}
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-slate-300/80">
                            <Camera className="w-3.5 h-3.5 text-[#4ADE80]" />
                            Photo Upload Ready
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-5 text-center">
                      <h3
                        data-no-translate
                        className="font-display text-base font-bold text-[#0F291E] leading-snug"
                      >
                        {partner.name}
                      </h3>
                      <p className="mt-1 text-xs font-mono uppercase tracking-wider text-[#15803D]">
                        {partner.role}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Manufacturing Process & Facility Showcase */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                Greater Noida Plant · How We Manufacture
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
                Four-Stage Precision Board Manufacturing
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {PROCESS_STEPS.map((item, idx) => (
                <ScrollReveal key={item.step} variant="up" delayMs={idx * 70}>
                  <div className="h-full p-6 rounded-2xl bg-[#F7F6F2] border border-[#E2DFD7] flex flex-col gap-3">
                    <span className="font-mono text-xs font-semibold text-[#15803D] tracking-wider">
                      STEP {item.step}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#0F291E] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4A524D] leading-relaxed">{item.text}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLANT_GALLERY.map((item, idx) => (
              <ScrollReveal key={item.title} variant="up" delayMs={idx * 75}>
                <figure className="h-full rounded-xl overflow-hidden border border-[#E2DFD7] bg-[#F7F6F2] flex flex-col">
                  <div className="aspect-[16/10] bg-[#EAE7DF] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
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

      {/* Capabilities Snapshot & Certifications */}
      <section className="py-16 sm:py-20 bg-[#F7F6F2] border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                Mill Standards &amp; Capacity
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
                Key Engineering Specifications
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {ENGINEERING_SPECS.map((spec) => (
                <div
                  key={spec.label}
                  className="p-5 rounded-xl bg-white border border-[#E2DFD7] space-y-1.5"
                >
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#5B635E]">
                    {spec.label}
                  </div>
                  <div className="font-mono text-sm sm:text-[15px] font-semibold text-[#0F291E] tabular-nums">
                    {spec.value}
                  </div>
                  <div className="text-xs text-[#4A524D] leading-relaxed">{spec.detail}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl bg-[#0B1912] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#4ADE80] mb-1.5">
                  Verified Compliance
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold">
                  Certifications &amp; Quality Standards
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.name} className="flex items-start gap-2 text-xs text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white" data-no-translate>
                        {cert.name}
                      </strong>{' '}
                      — {cert.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="shrink-0">
              <CertificationBadges layout="inline" />
            </div>
          </div>
        </div>
      </section>

      {/* Industries Gallery */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E] mb-8">
            Sectors Powered by Accurate Boards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INDUSTRIES.map((ind, index) => (
              <ScrollReveal key={ind.title} variant="scale" delayMs={(index % 3) * 80}>
                <div className="h-full rounded-xl overflow-hidden bg-[#F7F6F2] border border-[#E2DFD7]">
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

      {/* Closing CTA */}
      <section className="py-14 sm:py-16 bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-1.5">
              Partner With Us · Greater Noida Plant
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
              Need Mill-Direct Rigid Board Supply or Samples?
            </h2>
            <p className="mt-2 text-sm text-[#4A524D] leading-relaxed">
              Connect with our team at {COMPANY_INFO.plantAddress.lines.join(', ')} for custom sheet
              sizes, technical datasheets, and swatch sample kits.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenProductsDirectory}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer"
            >
              Browse All 8 Grades
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenContactPage}
              className="px-5 py-3 text-sm font-semibold text-[#0F291E] bg-white border border-[#C9C4B8] hover:bg-[#EAE7DF] rounded-lg transition-colors cursor-pointer"
            >
              Contact Our Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
