interface BrandLogoProps {
  inverted?: boolean;
}

/**
 * Displays the standalone official Accurate Multilayer Papers LLP logo.
 */
export function BrandLogo({ inverted = false }: BrandLogoProps) {
  if (inverted) {
    return (
      <span className="inline-flex items-center justify-center bg-white rounded-xl p-2 shrink-0 shadow-xs select-none">
        <img
          src="/assets/aistudio/image_72cc4168.png"
          alt="Accurate Multilayer Papers LLP"
          width={86}
          height={84}
          className="h-[76px] sm:h-[84px] w-auto object-contain block"
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center shrink-0 select-none">
      <img
        src="/assets/aistudio/image_72cc4168.png"
        alt="Accurate Multilayer Papers LLP"
        width={68}
        height={66}
        className="h-[60px] sm:h-[66px] w-auto object-contain mix-blend-multiply shrink-0 block"
      />
    </span>
  );
}
