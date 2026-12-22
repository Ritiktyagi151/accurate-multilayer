import { CheckCircle2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { BOARD_GRADES } from '../data/companyData';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedGradeName?: string;
  preselectedThickness?: number;
}

export function QuoteModal({
  isOpen,
  onClose,
  preselectedGradeName,
  preselectedThickness,
}: QuoteModalProps) {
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
    if (isOpen) {
      if (preselectedGradeName) {
        setGrade(preselectedGradeName);
      }
      if (preselectedThickness) {
        setThickness(`${preselectedThickness.toFixed(1)} mm`);
      }
      setError(null);
      setSubmitted(false);
    }
  }, [isOpen, preselectedGradeName, preselectedThickness]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#07100B]/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-white border border-[#DCD8CE] shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-[#E6E2D8] px-4 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#15803D]">
              Direct Mill Pricing · Greater Noida
            </p>
            <h2 id="quote-modal-title" className="font-display text-lg sm:text-xl font-bold text-[#0F291E]">
              Request a Manufacturing Quote
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote form"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-[#4A524D] hover:text-[#0F291E] hover:bg-[#F3F1EB] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-[#15803D] mx-auto" />
              <h3 className="text-2xl font-bold text-[#0F291E]">Quote Inquiry Ready</h3>
              <p className="text-sm text-[#4A524D] max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-medium text-[#0F291E]">{name}</span>. Your
                request for <span className="font-medium">{grade}</span> (
                <span className="font-mono">{thickness}</span>, {sheetSize}) is ready for{' '}
                {company}.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:sales@accuratemultilayer.com?subject=${encodeURIComponent(
                    `RFQ: ${grade} (${thickness}) - ${company}`,
                  )}&body=${encodeURIComponent(
                    `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nEmail: ${email}\nGrade: ${grade}\nThickness: ${thickness}\nSheet Size: ${sheetSize}\nNotes: ${notes}`,
                  )}`}
                  className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors"
                >
                  Send via Email Client
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#4A524D] hover:text-[#0F291E] border border-[#DFDBD0] rounded-lg transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="modal-rfq-name"
                    className="block text-xs font-medium text-[#3F4541] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-rfq-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rajesh Sharma"
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-rfq-company"
                    className="block text-xs font-medium text-[#3F4541] mb-1.5"
                  >
                    Company / Organization *
                  </label>
                  <input
                    id="modal-rfq-company"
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
                  <label
                    htmlFor="modal-rfq-email"
                    className="block text-xs font-medium text-[#3F4541] mb-1.5"
                  >
                    Business Email *
                  </label>
                  <input
                    id="modal-rfq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="procurement@company.com"
                    className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-rfq-phone"
                    className="block text-xs font-medium text-[#3F4541] mb-1.5"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="modal-rfq-phone"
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
                <div>
                  <label
                    htmlFor="modal-rfq-grade"
                    className="block text-xs font-medium text-[#3F4541] mb-1.5"
                  >
                    Board Grade
                  </label>
                  <select
                    id="modal-rfq-grade"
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
                  <label
                    htmlFor="modal-rfq-thickness"
                    className="block text-xs font-medium text-[#3F4541] mb-1.5"
                  >
                    Caliper Thickness
                  </label>
                  <select
                    id="modal-rfq-thickness"
                    value={thickness}
                    onChange={(e) => setThickness(e.target.value)}
                    className="w-full px-3 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                  >
                    {[
                      '1.0 mm',
                      '1.2 mm',
                      '1.5 mm',
                      '1.8 mm',
                      '2.0 mm',
                      '2.2 mm',
                      '2.5 mm',
                      '3.0 mm',
                      '3.5 mm',
                    ].map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="modal-rfq-size"
                    className="block text-xs font-medium text-[#3F4541] mb-1.5"
                  >
                    Sheet Size
                  </label>
                  <select
                    id="modal-rfq-size"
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
                <label
                  htmlFor="modal-rfq-notes"
                  className="block text-xs font-medium text-[#3F4541] mb-1.5"
                >
                  Quantity / Custom Dimensions
                </label>
                <textarea
                  id="modal-rfq-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share estimated tonnage, custom size in mm, or swatch kit request..."
                  className="w-full px-3.5 py-2.5 text-base sm:text-sm bg-[#F7F6F2] border border-[#DCD8CE] rounded-lg focus:outline-none focus:border-[#15803D]"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-lg"
                >
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-sm font-medium text-[#4A524D] hover:text-[#0F291E] border border-[#DFDBD0] rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0F291E] hover:bg-[#15803D] rounded-lg transition-colors cursor-pointer"
                >
                  Submit Quote Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
