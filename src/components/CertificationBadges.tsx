interface CertificationBadgesProps {
  layout?: 'footer' | 'inline';
  className?: string;
}

/**
 * Official certification badge assets cropped cleanly from Accurate Multilayer's
 * compliance artwork: RoHS Compliant, 100% Recyclable, ISO 9001:2015, and FSC C145729.
 */
export function CertificationBadges({ layout = 'footer', className = '' }: CertificationBadgesProps) {
  const isFooter = layout === 'footer';

  return (
    <div
      className={`flex flex-wrap items-center gap-4 ${
        isFooter ? 'flex-col sm:flex-row sm:items-center lg:flex-col lg:items-start' : ''
      } ${className}`}
    >
      {/* RoHS Compliant + 100% Recyclable + ISO 9001:2015 */}
      <div className="bg-white rounded-xl px-2.5 py-1.5 shadow-sm border border-white/15 inline-flex items-center justify-center max-w-full shrink-0">
        <img
          src="/src/assets/images/cert_badges_strip.png"
          alt="RoHS Compliant, 100% Recyclable, and ISO 9001:2015 Certified"
          referrerPolicy="no-referrer"
          className="h-10 sm:h-[52px] max-w-full w-auto object-contain rounded-md select-none"
        />
      </div>

      {/* FSC C145729 Mark of Responsible Forestry */}
      <div className="bg-white rounded-xl p-1 shadow-md border border-white/15 inline-flex items-center justify-center shrink-0">
        <img
          src="/src/assets/images/cert_fsc_badge.png"
          alt="FSC C145729 — The mark of responsible forestry"
          referrerPolicy="no-referrer"
          className="h-[88px] sm:h-[98px] w-auto object-contain rounded-lg select-none"
        />
      </div>
    </div>
  );
}
