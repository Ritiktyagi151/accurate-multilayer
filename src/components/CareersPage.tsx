import { ArrowRight, Briefcase, CheckCircle2, MapPin } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { ScrollReveal } from './ScrollReveal';

interface CareersPageProps {
  onBackHome: () => void;
}

interface Role {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
}

const OPEN_ROLES: Role[] = [
  {
    id: 'production-supervisor',
    title: 'Production Shift Supervisor (Lamination Line)',
    department: 'Manufacturing',
    location: 'Greater Noida Plant',
    type: 'Full-Time',
    summary:
      'Oversee automated multi-ply rigid board lamination, calendering pressure settings, and shift throughput targets.',
  },
  {
    id: 'store-manager',
    title: 'Store Manager',
    department: 'Store & Inventory',
    location: 'Greater Noida Plant',
    type: 'Full-Time',
    summary:
      'Oversee raw material and finished rigid board inventory, maintain accurate inward/outward stock records, and coordinate smooth dispatch operations at our Greater Noida plant.',
  },
  {
    id: 'b2b-sales',
    title: 'B2B Sales Executive — Packaging & Paperboards',
    department: 'Sales & Growth',
    location: 'Delhi NCR / Pan-India Travel',
    type: 'Full-Time',
    summary:
      'Build long-term supply partnerships with luxury rigid box makers, FMCG confectionery brands, and export converters.',
  },
  {
    id: 'dispatch-coordinator',
    title: 'Logistics & Dispatch Coordinator',
    department: 'Supply Chain',
    location: 'Greater Noida Plant',
    type: 'Full-Time',
    summary:
      'Coordinate shrink-wrap palletization, custom sheet scheduling, and timely Pan-India freight dispatch.',
  },
];

const BENEFITS = [
  {
    title: 'Modern Automated Plant',
    desc: "Work at North India's pioneer FSC-certified rigid board facility.",
  },
  {
    title: 'Long-Term Growth',
    desc: 'Hands-on training across automated manufacturing, QA labs, and B2B packaging sales.',
  },
  {
    title: 'Sustainable Purpose',
    desc: 'Contribute directly to our zero-pollution Waste-to-Wealth circular paperboard model.',
  },
];

export function CareersPage({ onBackHome }: CareersPageProps) {
  const [selectedRole, setSelectedRole] = useState<string>(OPEN_ROLES[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F6F2]">
      {/* Dark Photographic Hero Banner */}
      <section className="relative bg-[#0B1912] text-white overflow-hidden">
        <img
          src="/src/assets/images/manufacturing_plant_facility_1797426874296.jpg"
          alt="Accurate Multilayer Papers automated rigid board plant in Greater Noida"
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
            <span className="text-white font-medium">Careers</span>
          </nav>

          <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#4ADE80] mb-2">
            Join Our Team · Greater Noida &amp; New Delhi
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl [text-wrap:balance]">
            Careers at Accurate Multilayer
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
            Help build North India’s most reliable 100% recycled rigid paperboard mill alongside
            experienced engineers, quality specialists, and packaging professionals.
          </p>
        </div>
      </section>

      {/* Benefits Strip */}
      <section className="py-12 bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {BENEFITS.map((b) => (
            <div key={b.title} className="space-y-1.5">
              <h2 className="text-base font-bold text-[#0F291E]">{b.title}</h2>
              <p className="text-sm text-[#4A524D] leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Roles + Application Form */}
      <section className="py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F291E] mb-2">
              Open Positions
            </h2>

            {OPEN_ROLES.map((role, idx) => (
              <ScrollReveal key={role.id} variant="up" delayMs={idx * 60}>
                <article className="rounded-xl bg-white border border-[#E2DFD7] p-5 hover:border-[#076AB1] transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#076AB1] font-semibold">
                        {role.department}
                      </span>
                      <h3 className="text-lg font-bold text-[#0F291E] mt-0.5">{role.title}</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRole(role.title);
                        setSubmitted(false);
                        document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F291E] hover:bg-[#076AB1] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Apply
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="mt-2.5 text-sm text-[#4A524D] leading-relaxed">{role.summary}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[#5B635E]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#15803D]" />
                      {role.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-[#076AB1]" />
                      {role.type}
                    </span>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div id="apply-form" className="lg:col-span-5 scroll-mt-24">
            <div className="rounded-2xl bg-white border border-[#E2DFD7] p-6 sm:p-7 shadow-xs">
              <div className="h-1 -mx-6 -mt-6 sm:-mx-7 sm:-mt-7 mb-6 rounded-t-2xl bg-gradient-to-r from-[#076AB1] via-[#15803D] to-[#4ADE80]" />
              <h2 className="font-display text-xl font-bold text-[#0F291E]">Quick Application</h2>
              <p className="text-xs text-[#5B635E] mt-1">
                Or email your resume directly to{' '}
                <a
                  href={`mailto:${COMPANY_INFO.emails[0]}?subject=${encodeURIComponent(
                    `Application: ${selectedRole}`,
                  )}`}
                  className="text-[#076AB1] font-medium hover:underline"
                >
                  {COMPANY_INFO.emails[0]}
                </a>
                .
              </p>

              {submitted ? (
                <div className="mt-6 p-5 rounded-xl bg-[#ECFDF3] border border-[#BBF7D0] text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-[#15803D] mx-auto" />
                  <p className="text-sm font-semibold text-[#0F291E]">
                    Thank you, {name || 'Applicant'}!
                  </p>
                  <p className="text-xs text-[#3F4541]">
                    Click below to attach your CV in an email to our HR desk for{' '}
                    <span className="font-semibold">{selectedRole}</span>.
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.emails[0]}?subject=${encodeURIComponent(
                      `Job Application: ${selectedRole} - ${name}`,
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nRole: ${selectedRole}\n\n${note}`,
                    )}`}
                    className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#15803D] hover:bg-[#0F291E] rounded-lg transition-colors"
                  >
                    Send Resume via Email
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              ) : (
                <form onSubmit={handleApply} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0F291E] mb-1">
                      Position
                    </label>
                    <select
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="w-full h-10 px-3 text-sm rounded-lg border border-[#D8D3C8] bg-[#FAF9F6] text-[#0F291E] focus:outline-none focus:border-[#076AB1]"
                    >
                      {OPEN_ROLES.map((r) => (
                        <option key={r.id} value={r.title}>
                          {r.title}
                        </option>
                      ))}
                      <option value="General Application">General Application</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F291E] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full h-10 px-3 text-sm rounded-lg border border-[#D8D3C8] bg-white text-[#0F291E] focus:outline-none focus:border-[#076AB1]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#0F291E] mb-1">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-10 px-3 text-sm rounded-lg border border-[#D8D3C8] bg-white text-[#0F291E] focus:outline-none focus:border-[#076AB1]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0F291E] mb-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="w-full h-10 px-3 text-sm rounded-lg border border-[#D8D3C8] bg-white text-[#0F291E] focus:outline-none focus:border-[#076AB1]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0F291E] mb-1">
                      Experience Summary
                    </label>
                    <textarea
                      rows={3}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Years of experience, current role, and location..."
                      className="w-full p-3 text-sm rounded-lg border border-[#D8D3C8] bg-white text-[#0F291E] focus:outline-none focus:border-[#076AB1]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#076AB1] rounded-lg transition-colors cursor-pointer"
                  >
                    Continue to Send Resume
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
