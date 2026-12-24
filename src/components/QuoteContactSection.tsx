import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BOARD_GRADES, COMPANY_INFO } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface QuoteContactSectionProps {
  preselectedGradeName?: string;
  preselectedThickness?: number;
}

export function QuoteContactSection({
  preselectedGradeName,
  preselectedThickness,
}: QuoteContactSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [grade, setGrade] = useState(BOARD_GRADES[0].name);
  const [thickness, setThickness] = useState('2.0 mm');
  const [sheetSize, setSheetSize] = useState('31" × 41" (Standard)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedGradeName) {
      setGrade(preselectedGradeName);
      setSubmitted(false);
    }
    if (preselectedThickness) {
      setThickness(`${preselectedThickness.toFixed(1)} mm`);
    }
  }, [preselectedGradeName, preselectedThickness]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!name.trim() || !company.trim()) {
      setError('Please enter your name and company name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid contact phone number.');
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <section
      id="quote"
      ref={ref}
      className={`py-20 sm:py-24 bg-[#F7F6F2] reveal-up ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Contact & Plant Details */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#15803D] mb-2">
                Direct Mill Supply
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-[#0F291E] [text-wrap:balance]">
                Request Pricing or a Board Swatch Kit
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4A524D] leading-relaxed">
                Share your required board grade, caliper thickness, and custom sheet dimensions.
                Our Greater Noida sales engineering team responds within one business day.
              </p>
            </div>

            <div className="space-y-5 pt-4 border-t border-[#DFDBD0]">
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open location in Google Maps"
                className="flex items-start gap-3 group"
              >
                <MapPin className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0F291E] group-hover:text-[#15803D] transition-colors">
                    {COMPANY_INFO.plantAddress.title}
                  </h3>
                  {COMPANY_INFO.plantAddress.lines.map((line) => (
                    <p key={line} className="text-sm text-[#4A524D] group-hover:text-[#0F291E] transition-colors">
                      {line}
                    </p>
                  ))}
                </div>
              </a>

              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Open location in Google Maps"
                className="flex items-start gap-3 group"
              >
                <MapPin className="w-5 h-5 text-[#525954] group-hover:text-[#15803D] shrink-0 mt-0.5 transition-colors" />
                <div>
                  <h3 className="text-sm font-semibold text-[#0F291E] group-hover:text-[#15803D] transition-colors">
                    {COMPANY_INFO.registeredAddress.title}
                  </h3>
                  {COMPANY_INFO.registeredAddress.lines.map((line) => (
                    <p key={line} className="text-sm text-[#4A524D] group-hover:text-[#0F291E] transition-colors">
                      {line}
                    </p>
                  ))}
                </div>
              </a>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  {COMPANY_INFO.phones.map((num) => (
                    <a
                      key={num}
                      href={`tel:${num.replace(/[^+\d]/g, '')}`}
                      className="block text-sm font-mono text-[#0F291E] hover:text-[#15803D] transition-colors"
                    >
                      {num}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  {COMPANY_INFO.emails.map((addr) => (
                    <a
                      key={addr}
                      href={`mailto:${addr}`}
                      className="block text-sm text-[#0F291E] hover:text-[#15803D] transition-colors"
                    >
                      {addr}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Validated Quote Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E2DFD7] rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#15803D] mx-auto" />
                  <h3 className="text-2xl font-bold text-[#0F291E]">
                    Quote Inquiry Prepared
                  </h3>
                  <p className="text-sm text-[#4A524D] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-medium text-[#0F291E]">{name}</span>. Your
                    specification request for <span className="font-medium">{grade}</span> (
                    <span className="font-mono">{thickness}</span>, {sheetSize}) has been logged
                    for {company}.
                  </p>
                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:sales@accuratemultilayer.com?subject=${encodeURIComponent(
                        `RFQ: ${grade} (${thickness}) - ${company}`,
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nGrade: ${grade}\nThickness: ${thickness}\nSheet Size: ${sheetSize}\nNotes: ${notes}`,
                      )}`}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors"
                    >
                      Send via Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-4 py-2.5 text-sm font-medium text-[#4A524D] hover:text-[#0F291E] border border-[#DFDBD0] rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-name" className="block text-xs font-medium text-[#3F4541] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Rajesh Sharma"
                        className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-company" className="block text-xs font-medium text-[#3F4541] mb-1.5">
                        Company / Organization *
                      </label>
                      <input
                        id="rfq-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Apex Packaging Pvt. Ltd."
                        className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="rfq-email" className="block text-xs font-medium text-[#3F4541] mb-1.5">
                        Business Email *
                      </label>
                      <input
                        id="rfq-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@company.com"
                        className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                      />
                    </div>
                    <div>
                      <label htmlFor="rfq-phone" className="block text-xs font-medium text-[#3F4541] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98100 00000"
                        className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-1">
                      <label htmlFor="rfq-grade" className="block text-xs font-medium text-[#3F4541] mb-1.5">
                        Board Grade
                      </label>
                      <select
                        id="rfq-grade"
                        value={grade}
                        onChange={(e) => setGrade(e.target.value)}
                        className="w-full px-3 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                      >
                        {BOARD_GRADES.map((g) => (
                          <option key={g.id} value={g.name}>
                            {g.shortName}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="rfq-thickness" className="block text-xs font-medium text-[#3F4541] mb-1.5">
                        Caliper Thickness
                      </label>
                      <select
                        id="rfq-thickness"
                        value={thickness}
                        onChange={(e) => setThickness(e.target.value)}
                        className="w-full px-3 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                      >
                        {['1.0 mm', '1.2 mm', '1.5 mm', '1.8 mm', '2.0 mm', '2.2 mm', '2.5 mm', '3.0 mm', '3.5 mm'].map(
                          (t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ),
                        )}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="rfq-size" className="block text-xs font-medium text-[#3F4541] mb-1.5">
                        Sheet Size
                      </label>
                      <select
                        id="rfq-size"
                        value={sheetSize}
                        onChange={(e) => setSheetSize(e.target.value)}
                        className="w-full px-3 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                      >
                        <option value='31" × 41" (Standard)'>31&quot; × 41&quot; (Standard)</option>
                        <option value='25" × 36" (Standard)'>25&quot; × 36&quot; (Standard)</option>
                        <option value="Custom Size (550×430 to 1600×1400 mm)">
                          Custom Size (550×430 – 1600×1400 mm)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-notes" className="block text-xs font-medium text-[#3F4541] mb-1.5">
                      Estimated Quantity / Custom Dimensions
                    </label>
                    <textarea
                      id="rfq-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Specify monthly tonnage, custom deckle/cut size in mm, or sample swatch kit request..."
                      className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    Request Manufacturing Quote
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
