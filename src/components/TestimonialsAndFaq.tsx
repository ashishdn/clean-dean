import { ChevronDown, ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { useState } from 'react';
import { SiteContent } from '../data/content';
import { wrapCarouselIndex } from '../utils/quote';

interface TestimonialsAndFaqProps {
  testimonials: SiteContent['testimonials'];
  faq: SiteContent['faq'];
}

export function TestimonialsAndFaq({ testimonials, faq }: TestimonialsAndFaqProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(faq.items[0]?.id ?? null);

  const items = testimonials.items;
  const current = items[activeIndex] ?? items[0];

  const handlePrev = () => {
    setActiveIndex((prev) => wrapCarouselIndex(prev - 1, items.length));
  };

  const handleNext = () => {
    setActiveIndex((prev) => wrapCarouselIndex(prev + 1, items.length));
  };

  return (
    <>
      {/* Testimonials Carousel */}
      <section
        id="testimonials"
        className="py-16 lg:py-24 bg-[var(--brand-tint)] border-y border-[var(--brand-border)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[var(--brand-primary-dark)] mb-2">
                {testimonials.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--brand-deep)] text-balance mb-3">
                {testimonials.title}
              </h2>
              <p className="text-base text-[var(--brand-muted)]">{testimonials.subtitle}</p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={testimonials.prevLabel}
                className="w-11 h-11 rounded-xl bg-white border border-[var(--brand-border)] text-[var(--brand-secondary)] hover:bg-[var(--brand-tint-strong)] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={testimonials.nextLabel}
                className="w-11 h-11 rounded-xl bg-white border border-[var(--brand-border)] text-[var(--brand-secondary)] hover:bg-[var(--brand-tint-strong)] transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 rtl:rotate-180" />
              </button>
            </div>
          </div>

          {/* Active Featured Review + Quick Selector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <article className="lg:col-span-8 min-h-[290px] sm:min-h-[310px] bg-white rounded-2xl border border-[var(--brand-border)] p-7 sm:p-9 shadow-[var(--shadow-soft)] flex flex-col justify-between transition-opacity duration-200">
              <div>
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${current.rating} out of 5 stars`}
                  >
                    {Array.from({ length: current.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[var(--brand-accent)] text-[var(--brand-accent)]"
                        aria-hidden="true"
                      />
                    ))}
                    <span className="ms-2 text-xs font-semibold text-[var(--brand-deep)] tabular-nums">
                      {current.rating}.0 / 5
                    </span>
                  </div>
                  <Quote className="w-7 h-7 text-[var(--brand-tint-strong)]" aria-hidden="true" />
                </div>

                <blockquote className="font-display text-xl sm:text-2xl text-[var(--brand-deep)] leading-relaxed mb-8">
                  “{current.quote}”
                </blockquote>
              </div>

              <div className="pt-5 border-t border-[var(--brand-border)] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-base font-semibold text-[var(--brand-deep)]">
                    {current.name}
                  </div>
                  <div className="text-sm text-[var(--brand-muted)]">
                    {current.role} · {current.location}
                  </div>
                </div>
                <div className="text-xs font-medium text-[var(--brand-primary-dark)]">
                  {current.serviceUsed}
                </div>
              </div>
            </article>

            {/* Review Selector Stack */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className={`w-full text-start rounded-2xl border p-4 transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[var(--brand-secondary)] text-white border-[var(--brand-secondary)] shadow-sm'
                        : 'bg-white text-[var(--brand-ink)] border-[var(--brand-border)] hover:bg-white/80 hover:border-[var(--brand-primary)]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-semibold text-sm">{item.name}</span>
                      <span
                        className={`text-xs tabular-nums ${
                          isActive ? 'text-[#DCEAF7]' : 'text-[var(--brand-muted)]'
                        }`}
                      >
                        {item.location}
                      </span>
                    </div>
                    <p
                      className={`text-xs line-clamp-2 ${
                        isActive ? 'text-[#EFF5FB]' : 'text-[var(--brand-muted)]'
                      }`}
                    >
                      {item.serviceUsed}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="scroll-mt-20 py-16 lg:py-24 bg-[var(--brand-base)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold tracking-wide text-[var(--brand-primary-dark)] mb-2">
              {faq.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--brand-deep)] text-balance mb-3">
              {faq.title}
            </h2>
            <p className="text-base text-[var(--brand-muted)]">{faq.subtitle}</p>
          </div>

          <div className="space-y-3">
            {faq.items.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[var(--brand-border)] overflow-hidden shadow-[var(--shadow-soft)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    className="w-full px-6 py-5 text-start flex items-center justify-between gap-4 hover:bg-[var(--brand-tint)]/50 transition-colors duration-200 cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-semibold text-[var(--brand-deep)]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[var(--brand-primary-dark)] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id={`faq-panel-${item.id}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-5 pt-3 text-sm sm:text-base text-[var(--brand-muted)] leading-relaxed border-t border-[var(--brand-border)]/50">
                        {item.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
