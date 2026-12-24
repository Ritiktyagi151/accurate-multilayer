import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { ScrollReveal } from './ScrollReveal';

interface ExhibitionsPageProps {
  onBackHome: () => void;
  onRequestQuote: () => void;
}

interface EventItem {
  id: string;
  title: string;
  type: 'Trade Exhibition' | 'Industry Summit' | 'Mill Showcase';
  date: string;
  venue: string;
  city: string;
  status: 'Upcoming' | 'Recurring Annual' | 'Recent Highlight';
  summary: string;
  highlights: string[];
  image: string;
}

const EVENTS: EventItem[] = [
  {
    id: 'paperex-india',
    title: 'Paperex — International Pulp & Paper Expo',
    type: 'Trade Exhibition',
    date: 'Biennial Edition · Q4',
    venue: 'India Expo Centre & Mart',
    city: 'Greater Noida, India',
    status: 'Upcoming',
    summary:
      'Visit our team near our home manufacturing hub to inspect live 1.0–4.0 mm kappa board samples, FSC™ C145729 sustainability specs, and custom sheet cutting tolerances.',
    highlights: [
      'Full 8-grade swatch kit available on site',
      'Live digital micrometer flatness demos',
      'Direct mill scheduling for bulk converters',
    ],
    image: '/src/assets/images/banner_hero_manufacturing_line_1797837277548.jpg',
  },
  {
    id: 'printpack-india',
    title: 'PrintPack India — Printing & Converting',
    type: 'Trade Exhibition',
    date: 'Annual / Biennial Showcase',
    venue: 'India Expo Centre',
    city: 'Greater Noida, UP',
    status: 'Recurring Annual',
    summary:
      'Connecting luxury rigid box makers, commercial printers, and bookbinders with calibrated Grey/Grey, White/Grey, and Both Side Black paperboards engineered for sharp 90° grooving.',
    highlights: [
      'High-speed grooving & V-cut board trials',
      'Hardcover album & spine warping solutions',
      'Custom size planning (550×430 to 1600×1400 mm)',
    ],
    image: '/src/assets/images/banner_hero_luxury_packaging_1797837276838.jpg',
  },
  {
    id: 'packplus-india',
    title: 'PackPlus — Packaging & Supply Chain Expo',
    type: 'Trade Exhibition',
    date: 'Annual Industry Showcase',
    venue: 'Bharat Mandapam (Pragati Maidan)',
    city: 'New Delhi, India',
    status: 'Recurring Annual',
    summary:
      'Demonstrating food-contact safe PE barrier boards for confectionery, sweets, bakery, and FMCG brands seeking grease-resistant, 100% recyclable rigid packaging.',
    highlights: [
      'PE (Food Grade) oil & moisture barrier samples',
      'Die-cut hospitality rigid coaster showcase',
      'Export shrink-wrap pallet packaging overview',
    ],
    image: '/src/assets/images/food_grade_packaging_1797426876703.jpg',
  },
  {
    id: 'eco-packaging-roundtable',
    title: 'Waste-to-Wealth Recycled Board Briefing',
    type: 'Mill Showcase',
    date: 'Quarterly · By Appointment',
    venue: 'Plot No. 47, Ecotech Extension-1',
    city: 'Greater Noida Plant',
    status: 'Recent Highlight',
    summary:
      'Private plant walkthroughs for packaging buyers, brand ESG leads, and export sourcing teams to audit our zero-pollution closed-loop lamination and QA lab firsthand.',
    highlights: [
      'Closed-loop recycled pulp & lamination tour',
      'Moisture & GSM tolerance lab verification',
      'Direct contract pricing consultation',
    ],
    image: '/src/assets/images/quality_testing_lab_1797675860266.jpg',
  },
];

export function ExhibitionsPage({ onBackHome, onRequestQuote }: ExhibitionsPageProps) {
  return (
    <div className="bg-[#F7F6F2]">
      {/* Dark Photographic Hero Banner */}
      <section className="relative bg-[#0B1912] text-white overflow-hidden">
        <img
          src="/src/assets/images/banner_hero_kappa_showcase_1797837279104.jpg"
          alt="Accurate Multilayer Papers rigid kappa board samples displayed for trade exhibitions"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-42"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#07130C]/94 via-[#0B1912]/80 to-[#0B1912]/50"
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
              <span className="text-white font-medium">Exhibitions & Events</span>
            </nav>
          </div>

          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#4ADE80] mb-2">
            Industry Presence · Trade Shows & Plant Briefings
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl [text-wrap:balance]">
            Exhibitions &amp; Events
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Meet our technical and sales teams at India’s premier paper, printing, and rigid
            packaging exhibitions — or book a private plant briefing in Greater Noida.
          </p>
        </div>
      </section>

      {/* Events Showcase Grid */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EVENTS.map((event, idx) => (
              <ScrollReveal key={event.id} variant="up" delayMs={(idx % 2) * 80} className="flex">
                <article className="card-lift w-full flex flex-col rounded-2xl overflow-hidden bg-white border border-[#E2DFD7]">
                  <div className="relative aspect-[16/9] bg-[#EAE7DF] overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-white/95 text-[#0F291E] font-semibold">
                      {event.type}
                    </span>
                    <span className="absolute top-3 right-3 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#076AB1] text-white font-semibold">
                      {event.status}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#0F291E] leading-snug">
                        {event.title}
                      </h2>

                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#5B635E]">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="w-3.5 h-3.5 text-[#076AB1]" />
                          {event.date}
                        </span>
                        {event.venue.includes('Plot No. 47') ? (
                          <a
                            href={COMPANY_INFO.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[#15803D] hover:text-[#0F291E] underline decoration-[#C6E0CD] underline-offset-2 transition-colors"
                          >
                            <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
                            {event.venue}, {event.city}
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
                            {event.venue}, {event.city}
                          </span>
                        )}
                      </div>

                      <p className="mt-3.5 text-sm text-[#4A524D] leading-relaxed">
                        {event.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 text-xs text-[#3F4541]">
                        {event.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#076AB1] mt-1.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={onRequestQuote}
                      className="inline-flex items-center justify-center gap-2 w-full sm:w-auto self-start px-5 py-2.5 text-xs font-semibold text-white bg-[#0F291E] hover:bg-[#076AB1] rounded-lg transition-colors cursor-pointer"
                    >
                      Book a Meeting / Sample Kit
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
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
