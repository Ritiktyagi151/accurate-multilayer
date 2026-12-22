import { useState } from 'react';
import { getFlagUrl } from '../data/countries';

interface CountryFlagProps {
  code: string;
  emoji: string;
  alt?: string;
  className?: string;
}

export function CountryFlag({ code, emoji, alt = '', className = 'w-5 h-3.5' }: CountryFlagProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className={`inline-flex items-center justify-center text-xs leading-none shrink-0 ${className}`}
        aria-hidden={!alt}
      >
        {emoji}
      </span>
    );
  }

  return (
    <img
      src={getFlagUrl(code)}
      alt={alt}
      width={20}
      height={14}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover rounded-[2px] border border-black/10 shrink-0 bg-[#EAE7DF] ${className}`}
    />
  );
}
