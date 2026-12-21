interface BrandLogoProps {
  inverted?: boolean;
}

/**
 * Preserves the Accurate Multilayer stacked-sheet emblem and crisp wordmark.
 */
export function BrandLogo({ inverted = false }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Top precision sheet */}
        <path
          d="M18 4L32 10.5L18 17L4 10.5L18 4Z"
          fill={inverted ? '#4ADE80' : '#15803D'}
        />
        {/* Middle kraft-core ply */}
        <path
          d="M4 16.5L18 23L32 16.5V19.7L18 26.2L4 19.7V16.5Z"
          fill="#B45309"
        />
        {/* Bottom base ply */}
        <path
          d="M4 23L18 29.5L32 23V26.2L18 32.7L4 26.2V23Z"
          fill={inverted ? '#E2E8F0' : '#0F291E'}
        />
      </svg>
      <span
        className={`font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 ${
          inverted ? 'text-white' : 'text-[#0F291E]'
        }`}
      >
        ACCURATE MULTILAYER
      </span>
    </span>
  );
}
