import { COMPANY_INFO } from '../data/companyData';

const WHATSAPP_ICON_PATH =
  'M20.52 3.48A11.86 11.86 0 0 0 12.04 0C5.46 0 .1 5.36.1 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.46-8.41ZM12.04 21.8h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.71.97.99-3.62-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.86-9.91 9.86Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z';

const DEFAULT_MESSAGE = encodeURIComponent(
  'Hello Accurate Multilayer Papers, I would like to inquire about your rigid boards.',
);

export function FloatingWhatsApp() {
  const baseHref =
    COMPANY_INFO.socialLinks.find((link) => link.id === 'whatsapp')?.href ??
    'https://wa.me/918010966939';
  const href = `${baseHref}?text=${DEFAULT_MESSAGE}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5 group">
      <span
        aria-hidden="true"
        className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-lg bg-[#0F291E] text-white text-xs font-semibold shadow-lg opacity-0 translate-x-2 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap"
      >
        Chat on WhatsApp
      </span>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="relative inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE57] text-white ring-2 ring-white/90 shadow-[0_6px_20px_rgba(7,19,12,0.38)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
      >
        <span
          aria-hidden="true"
          className="wa-pulse-ring absolute -inset-0.5 rounded-full bg-[#25D366]/35 pointer-events-none"
        />
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          className="relative z-10 block w-6 h-6 sm:w-7 sm:h-7"
          aria-hidden="true"
        >
          <path d={WHATSAPP_ICON_PATH} />
        </svg>
      </a>
    </div>
  );
}
