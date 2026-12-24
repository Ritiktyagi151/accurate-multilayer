import { ArrowRight } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface GlobalReachVideoSectionProps {
  onRequestQuote: () => void;
}

const VIDEO_SRC = '/assets/aistudio/worldshow-video_249889c0.mp4';

const DISPATCH_FACTS = [
  {
    label: 'Manufacturing Origin',
    value: 'Greater Noida, India',
    detail: 'Plot No. 47, Ecotech Extension-1',
  },
  {
    label: 'Export Protection',
    value: 'Shrink-Wrapped Pallets',
    detail: 'Moisture-guarded sheets for transit stability',
  },
  {
    label: 'Monthly Capacity',
    value: '1,500–2,000 MT',
    detail: 'Consistent mill-direct supply & custom sizes',
  },
];

export function GlobalReachVideoSection({
  onRequestQuote,
}: GlobalReachVideoSectionProps) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;

    const tryPlay = () => {
      video.muted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    };

    tryPlay();
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          tryPlay();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(video);

    return () => {
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="global-reach"
      ref={ref}
      className="py-12 sm:py-14 bg-[#232323] text-white border-y border-white/10"
      aria-label="Worldwide Excellence Delivered"
    >
      <div
        className={`max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 reveal-up ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.16em] text-[#4ADE80] mb-1.5">
              Global Reach · Made in India
            </p>
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-white [text-wrap:balance] leading-tight">
              Worldwide Excellence Delivered from Our Greater Noida Mill
            </h2>
          </div>

          <button
            type="button"
            onClick={onRequestQuote}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#06120B] bg-[#4ADE80] hover:bg-white rounded-lg transition-colors cursor-pointer self-start md:self-auto shrink-0"
          >
            Request Export Quote
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="w-full max-w-[880px] mx-auto">
          <div className="relative rounded-2xl overflow-hidden border border-white/12 bg-[#2B2B2B] shadow-2xl shadow-black/40 aspect-video max-h-[62vh] mx-auto">
            <video
              ref={videoRef}
              src={VIDEO_SRC}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label="Animated world map showing Accurate Multilayer Papers LLP global delivery reach from India"
              className="w-full h-full object-contain block"
            />
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-[880px] mx-auto">
          {DISPATCH_FACTS.map((item) =>
            item.label === 'Manufacturing Origin' ? (
              <a
                key={item.label}
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  {item.label}
                </div>
                <div className="mt-1 font-display text-sm sm:text-base font-semibold text-white group-hover:text-[#4ADE80] transition-colors">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs text-slate-300/80 group-hover:text-white transition-colors">
                  {item.detail}
                </div>
              </a>
            ) : (
              <div key={item.label}>
                <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                  {item.label}
                </div>
                <div className="mt-1 font-display text-sm sm:text-base font-semibold text-white">
                  {item.value}
                </div>
                <div className="mt-0.5 text-xs text-slate-300/80">{item.detail}</div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
