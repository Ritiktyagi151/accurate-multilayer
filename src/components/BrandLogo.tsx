interface BrandLogoProps {
  inverted?: boolean;
  size?: 'navbar' | 'footer';
}

/**
 * Displays the standalone official Accurate Multilayer Papers LLP transparent PNG logo.
 */
export function BrandLogo({ inverted = false, size }: BrandLogoProps) {
  const isFooter = size ? size === 'footer' : false;
  const sizeClass = isFooter
    ? 'h-[80px] sm:h-[90px]'
    : 'h-[62px] lg:h-[76px]';

  return (
    <span className="inline-flex items-center justify-center shrink-0 select-none">
      <img
        src="/assets/accurate_logo_transparent.png"
        alt="Accurate Multilayer Papers LLP"
        width={isFooter ? 88 : 80}
        height={isFooter ? 85 : 77}
        className={`logo-motion ${sizeClass} w-auto object-contain block shrink-0 ${
          inverted ? 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]' : ''
        }`}
      />
    </span>
  );
}
