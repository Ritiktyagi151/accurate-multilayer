import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  Maximize2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { CERTIFICATIONS, COMPANY_INFO } from '../data/companyData';
import { CertificationBadges } from './CertificationBadges';
import { ScrollReveal } from './ScrollReveal';

interface CertificationsPageProps {
  onBackHome: () => void;
  onOpenContactPage: () => void;
  onRequestQuote: () => void;
}

const FSC_CERT_IMAGE = '/assets/certifications/fsc-certificate.jpg';

const CERTIFICATE_DETAILS = [
  { label: 'Certified Entity', value: 'Accurate Multilayer Papers LLP' },
  {
    label: 'Certified Site Address',
    value: 'Plot No. 47, Ecotech Extension 1, Greater Noida, UP 201308, India',
  },
  { label: 'Certificate Type', value: 'Single Site — Chain of Custody (Transfer System)' },
  {
    label: 'Scope of Certification',
    value: 'Conversion and production of various paperboards',
  },
  { label: 'Product Claims', value: 'FSC 100%, FSC Mix, FSC Recycled' },
  {
    label: 'FSC Standards',
    value: 'FSC-STD-40-004 V3-0; FSC-STD-50-001 V2-0',
    mono: true,
  },
  { label: 'Certificate Code', value: 'SCS-COC-006596', mono: true },
  { label: 'Trademark License Code', value: 'FSC-C145729', mono: true },
  { label: 'FSC Accreditation Mark', value: 'FSC® A000521', mono: true },
  {
    label: 'Certification Body',
    value: 'SCS Global Services (Emeryville, CA 94608, USA)',
  },
];

export function CertificationsPage({
  onBackHome,
  onOpenContactPage,
  onRequestQuote,
}: CertificationsPageProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="bg-[#F7F6F2]">
      {/* Dark Hero Banner */}
      <section className="relative bg-[#0B1912] text-white overflow-hidden">
        <img
          src="/src/assets/images/banner_hero_eco_sustainability_1797837278482.jpg"
          alt="FSC certified sustainable paperboard manufacturing at Accurate Multilayer Papers LLP"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07130C]/95 via-[#0B1912]/82 to-[#0B1912]/55"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-14 sm:pt-36 sm:pb-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-300">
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
              <span className="text-white font-medium">Certifications</span>
            </nav>

            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onBackHome();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4ADE80] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Home
            </a>
          </div>

          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#4ADE80] mb-2.5 inline-flex items-center gap-2">
              <Award className="w-4 h-4 shrink-0" />
              Verified Standards &amp; Chain of Custody
            </p>
            <h1 className="font-display text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white [text-wrap:balance]">
              Certifications &amp; Compliance
            </h1>
            <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
              Independent third-party audit credentials confirming responsible forestry sourcing,
              quality management discipline, and environmentally safe rigid paperboard production
              at {COMPANY_INFO.legalName}.
            </p>
          </div>
        </div>
      </section>

      {/* Main FSC Certificate Showcase */}
      <section className="py-16 sm:py-20 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
              FSC™ Chain of Custody · SCS Global Services
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E]">
              Official Forest Stewardship Council Certificate
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Straightened Certificate Document Viewer */}
            <ScrollReveal variant="left" className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl bg-[#F7F6F2] border border-[#DCD8CE] p-3 sm:p-5 shadow-sm">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Enlarge FSC Certificate"
                  className="group relative block w-full rounded-xl overflow-hidden bg-white border border-[#E2DFD7] cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#15803D]"
                >
                  <img
                    src={FSC_CERT_IMAGE}
                    alt="SCS Global Services FSC Chain of Custody Certificate for Accurate Multilayer Papers LLP — SCS-COC-006596, FSC-C145729"
                    className="w-full h-auto block object-contain"
                  />
                  <div className="absolute inset-0 bg-[#0F291E]/0 group-hover:bg-[#0F291E]/18 transition-colors flex items-end justify-end p-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F291E]/85 text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                      Click to Zoom
                    </span>
                  </div>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                    View Full Size
                  </button>

                  <a
                    href={FSC_CERT_IMAGE}
                    download="Accurate-Multilayer-FSC-Certificate.jpg"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0F291E] bg-[#F7F6F2] hover:bg-[#EAE7DF] border border-[#C9C4B8] rounded-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download Copy
                  </a>
                </div>

                <span className="text-xs font-mono text-[#5B635E]" data-no-translate>
                  SCS-COC-006596 · FSC-C145729
                </span>
              </div>
            </ScrollReveal>

            {/* Structured Verified Certificate Metadata */}
            <ScrollReveal variant="right" delayMs={80} className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-[#F7F6F2] border border-[#E2DFD7] overflow-hidden">
                <div className="px-5 py-3.5 bg-[#0F291E] text-white flex items-center justify-between gap-3">
                  <h3 className="font-display text-base font-semibold inline-flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#4ADE80]" />
                    Certificate Summary
                  </h3>
                  <span className="font-mono text-[11px] text-[#4ADE80]" data-no-translate>
                    FSC-C145729
                  </span>
                </div>

                <div className="divide-y divide-[#E6E2D8]">
                  {CERTIFICATE_DETAILS.map((row) => (
                    <div
                      key={row.label}
                      className="px-5 py-3 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <span className="text-xs text-[#5B635E] shrink-0">{row.label}</span>
                      <span
                        data-no-translate={row.mono || row.label === 'Certified Entity' || undefined}
                        className={`text-xs sm:text-[13px] font-semibold text-[#0F291E] sm:text-right leading-snug ${
                          row.mono ? 'font-mono tabular-nums' : ''
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#EEF6F0] border border-[#C6E0CD] space-y-3">
                <p className="text-xs sm:text-[13px] text-[#1D3529] leading-relaxed">
                  For vendor onboarding, ESG audits, or to request our latest renewed compliance
                  certificate PDF directly, reach out to our Greater Noida quality &amp; compliance
                  desk.
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenContactPage}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#0F291E] rounded-lg transition-colors cursor-pointer"
                  >
                    Request Latest PDF
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onRequestQuote}
                    className="px-4 py-2 text-xs font-semibold text-[#0F291E] bg-white hover:bg-[#F7F6F2] border border-[#C6E0CD] rounded-lg transition-colors cursor-pointer"
                  >
                    Request Quote
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Additional Quality & Compliance Standards */}
      <section className="py-16 sm:py-20 bg-[#F7F6F2]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-10 rounded-2xl bg-[#0B1912] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-xl">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#4ADE80] mb-1.5">
                  Mill-Wide Quality &amp; Sustainability
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                  Additional Quality &amp; Safety Standards
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.name} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white" data-no-translate>
                        {cert.name}
                      </strong>{' '}
                      <span className="block text-xs text-slate-300 mt-0.5">{cert.detail}</span>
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

      {/* Fullscreen Zoom Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full size FSC Certificate preview"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close certificate preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <img
            src={FSC_CERT_IMAGE}
            alt="Full size FSC Chain of Custody Certificate — Accurate Multilayer Papers LLP"
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[88vh] rounded-lg shadow-2xl bg-white"
          />
        </div>
      )}
    </div>
  );
}
