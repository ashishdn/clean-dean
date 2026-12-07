import {
  Anchor,
  ArrowUpRight,
  Building2,
  CalendarCheck,
  Check,
  DoorOpen,
  HardHat,
  KeyRound,
  ShieldAlert,
  Sofa,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { ServiceCategory, ServiceIconKey, ServiceItem, SiteContent } from '../data/content';

interface ServicesSectionProps {
  services: SiteContent['services'];
  activeCategory: ServiceCategory;
  onChangeCategory: (category: ServiceCategory) => void;
  onRequestServiceQuote: (serviceTitle: string) => void;
}

function ServiceIcon({ iconKey }: { iconKey: ServiceIconKey }) {
  const cls = 'w-5 h-5 text-[var(--brand-primary-dark)]';
  switch (iconKey) {
    case 'sofa':
      return <Sofa className={cls} aria-hidden="true" />;
    case 'hardHat':
      return <HardHat className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'shieldBug':
      return <ShieldAlert className={cls} aria-hidden="true" />;
    case 'calendarCheck':
      return <CalendarCheck className={cls} aria-hidden="true" />;
    case 'anchor':
      return <Anchor className={cls} aria-hidden="true" />;
    case 'keyRound':
      return <KeyRound className={cls} aria-hidden="true" />;
    case 'building2':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'doorOpen':
      return <DoorOpen className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({
  services,
  activeCategory,
  onChangeCategory,
  onRequestServiceQuote,
}: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const visibleServices = services.items.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedService(null);
      }
    };
    if (selectedService) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedService]);

  return (
    <section id="services" className="scroll-mt-20 py-16 lg:py-24 bg-[var(--brand-tint)] border-y border-[var(--brand-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--brand-primary-dark)] mb-2">
              {services.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--brand-deep)] text-balance mb-3">
              {services.title}
            </h2>
            <p className="text-base text-[var(--brand-muted)]">{services.subtitle}</p>
          </div>

          <div
            role="tablist"
            aria-label={services.eyebrow}
            className="inline-flex items-center p-1.5 rounded-2xl bg-white border border-[var(--brand-border)] shadow-xs self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'residential'}
              onClick={() => onChangeCategory('residential')}
              className={`px-5 py-2.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'residential'
                  ? 'bg-[var(--brand-secondary)] text-white shadow-xs'
                  : 'text-[var(--brand-muted)] hover:text-[var(--brand-deep)]'
              }`}
            >
              {services.tabs.residential}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'commercial'}
              onClick={() => onChangeCategory('commercial')}
              className={`px-5 py-2.5 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'commercial'
                  ? 'bg-[var(--brand-secondary)] text-white shadow-xs'
                  : 'text-[var(--brand-muted)] hover:text-[var(--brand-deep)]'
              }`}
            >
              {services.tabs.commercial}
            </button>
          </div>
        </div>

        {/* Service Cards Grid */}
        <div
          role="tabpanel"
          className={`grid grid-cols-1 md:grid-cols-2 ${
            visibleServices.length === 5 ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          } gap-6`}
        >
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="group bg-white rounded-2xl border border-[var(--brand-border)] p-6 sm:p-7 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-elevated)] hover:border-[var(--brand-primary)]/45 transition-[box-shadow,border-color] duration-200 ease-out flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[var(--brand-tint)] border border-[var(--brand-border)] flex items-center justify-center shrink-0">
                    <ServiceIcon iconKey={service.icon} />
                  </div>
                  {service.badgeNote && (
                    <span className="text-xs font-medium text-[var(--brand-primary-dark)] pt-1">
                      {service.badgeNote}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-semibold text-[var(--brand-deep)] mb-2.5">
                  {service.title}
                </h3>

                <p className="text-sm sm:text-base text-[var(--brand-muted)] leading-relaxed mb-6">
                  {service.shortDesc}
                </p>
              </div>

              <div className="pt-4 border-t border-[var(--brand-border)]/70 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--brand-primary-dark)] hover:text-[var(--brand-secondary)] transition-colors cursor-pointer"
                >
                  <span>{services.learnMore}</span>
                  <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16203B]/60 backdrop-blur-xs"
          onClick={() => setSelectedService(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div
            className="bg-white rounded-2xl border border-[var(--brand-border)] max-w-lg w-full p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[var(--brand-tint)] border border-[var(--brand-border)] flex items-center justify-center shrink-0">
                  <ServiceIcon iconKey={selectedService.icon} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--brand-primary-dark)]">
                    {services.modalTitlePrefix}
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-display text-2xl font-semibold text-[var(--brand-deep)]"
                  >
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label={services.closeLabel}
                className="w-9 h-9 rounded-xl border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-muted)] hover:text-[var(--brand-deep)] hover:bg-[var(--brand-tint)] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-base text-[var(--brand-ink)] leading-relaxed mb-6">
              {selectedService.fullDesc}
            </p>

            <div className="rounded-xl bg-[var(--brand-tint)] border border-[var(--brand-border)] p-4 mb-6">
              <h4 className="text-xs font-semibold tracking-wide text-[var(--brand-secondary)] mb-3">
                {services.modalIncludedTitle}
              </h4>
              <ul className="space-y-2.5">
                {selectedService.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--brand-ink)]">
                    <Check
                      className="w-4 h-4 text-[var(--brand-primary-dark)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                const title = selectedService.title;
                setSelectedService(null);
                onRequestServiceQuote(title);
              }}
              className="w-full py-3.5 px-6 text-base font-semibold rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] text-[var(--brand-accent-ink)] transition-colors cursor-pointer"
            >
              {services.modalCta}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
