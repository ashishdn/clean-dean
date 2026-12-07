import { ArrowRight, Clock, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SiteContent } from '../data/content';
import { PartnerLogos } from './PartnerLogos';

interface HeroProps {
  hero: SiteContent['hero'];
  trustStrip: SiteContent['trustStrip'];
  onGetPriceClick: () => void;
}

export function Hero({ hero, trustStrip, onGetPriceClick }: HeroProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});

  const slides = hero.slides;

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => {
        setPrevSlide(current);
        return (current + 1) % slides.length;
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const handleSelectSlide = (index: number) => {
    if (index === activeSlide) return;
    setPrevSlide(activeSlide);
    setActiveSlide(index);
  };

  return (
    <section id="top" className="hero-gradient border-b border-[var(--brand-border)]">
      {/* Main Hero Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[var(--brand-primary-dark)] mb-3">
              {hero.eyebrow}
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.12] tracking-tight text-[var(--brand-deep)] text-balance mb-5">
              {hero.headline}
            </h1>

            <p className="text-base sm:text-lg text-[var(--brand-ink)] leading-relaxed max-w-xl mb-4">
              {hero.subhead}
            </p>

            <p className="text-sm font-medium text-[var(--brand-muted)] leading-relaxed max-w-xl mb-8">
              {hero.regionsLine}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onGetPriceClick}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] text-[var(--brand-accent-ink)] shadow-sm transition-colors duration-200 whitespace-nowrap cursor-pointer"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </button>

              <a
                href="https://wa.me/201201265888"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold rounded-xl bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] text-white shadow-sm transition-colors duration-200 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right Multi-Photo Ken Burns Zoom Showcase */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-[var(--brand-border)] bg-[var(--brand-tint)] shadow-[var(--shadow-elevated)] min-h-[280px] sm:min-h-[360px] lg:min-h-[430px]">
              {slides.map((slide, idx) => {
                const isActive = idx === activeSlide;
                const isFadingOut = idx === prevSlide;
                const keepZoom = isActive || isFadingOut;
                const isFailed = Boolean(failedSlides[idx]);

                return (
                  <div
                    key={slide.src}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                      isActive ? 'opacity-100 z-10' : isFadingOut ? 'opacity-0 z-[5]' : 'opacity-0 z-0'
                    }`}
                  >
                    {!isFailed ? (
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedSlides((prev) => ({ ...prev, [idx]: true }))
                        }
                        className={`w-full h-full object-cover ${
                          keepZoom ? 'hero-slide-zoom' : 'hero-slide-idle'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFF5FB] to-[#DCEAF7]">
                        <Sparkles className="w-10 h-10 text-[var(--brand-primary)] mb-3" />
                        <span className="font-display text-xl text-[var(--brand-deep)]">
                          Clean Dean
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Measured Scrim & Caption + Slide Selector */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-20 bg-gradient-to-t from-[#16203B]/75 via-[#16203B]/30 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 z-30 px-5 py-4 flex items-center justify-between gap-4">
                <p className="text-xs sm:text-sm font-medium text-white/95 truncate">
                  {slides[activeSlide]?.caption}
                </p>

                <div className="flex items-center gap-2 shrink-0" role="tablist" aria-label="Hero photos">
                  {slides.map((slide, idx) => {
                    const isSelected = idx === activeSlide;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={slide.caption}
                        onClick={() => handleSelectSlide(idx)}
                        className={`h-2 rounded-full transition-[width,background-color] duration-300 cursor-pointer ${
                          isSelected
                            ? 'w-6 bg-white'
                            : 'w-2 bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Strip Directly Under Hero */}
      <div className="bg-white/95 border-t border-[var(--brand-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8 border-b border-[var(--brand-border)]">
            {trustStrip.pillars.map((pillar, idx) => {
              const Icon = idx === 0 ? ShieldCheck : idx === 1 ? Sparkles : Clock;
              return (
                <div key={pillar.title} className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[var(--brand-tint)] border border-[var(--brand-border)] flex items-center justify-center shrink-0 text-[var(--brand-primary-dark)]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-[var(--brand-deep)]">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-[var(--brand-muted)] mt-0.5">{pillar.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-7">
            <p className="text-xs font-semibold tracking-wide text-center text-[var(--brand-muted)] mb-5">
              {trustStrip.partnersLabel}
            </p>
            <PartnerLogos />
          </div>
        </div>
      </div>
    </section>
  );
}
