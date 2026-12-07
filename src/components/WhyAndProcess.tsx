import { Award, Calculator, Clock, HeartHandshake, MapPin, Wrench } from 'lucide-react';
import { SiteContent, WhyItem } from '../data/content';

interface WhyAndProcessProps {
  why: SiteContent['why'];
  howItWorks: SiteContent['howItWorks'];
}

function WhyIcon({ icon }: { icon: WhyItem['icon'] }) {
  const cls = 'w-5 h-5 text-[var(--brand-primary-dark)]';
  switch (icon) {
    case 'karcher':
      return <Wrench className={cls} aria-hidden="true" />;
    case 'team':
      return <Award className={cls} aria-hidden="true" />;
    case 'family':
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case 'remote':
      return <Calculator className={cls} aria-hidden="true" />;
    case 'coverage':
      return <MapPin className={cls} aria-hidden="true" />;
    case 'reliable':
      return <Clock className={cls} aria-hidden="true" />;
  }
}

export function WhyAndProcess({ why, howItWorks }: WhyAndProcessProps) {
  return (
    <>
      {/* Why Clean Dean */}
      <section id="why-clean-dean" className="scroll-mt-20 py-16 lg:py-24 bg-[var(--brand-base)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[var(--brand-primary-dark)] mb-2">
              {why.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--brand-deep)] text-balance mb-3">
              {why.title}
            </h2>
            <p className="text-base text-[var(--brand-muted)]">{why.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {why.items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-[var(--brand-border)] p-6 shadow-[var(--shadow-soft)] hover:border-[var(--brand-primary)]/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[var(--brand-tint)] border border-[var(--brand-border)] flex items-center justify-center mb-4">
                  <WhyIcon icon={item.icon} />
                </div>
                <h3 className="text-lg font-semibold text-[var(--brand-deep)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[var(--brand-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works (3 steps) */}
      <section
        id="how-it-works"
        className="scroll-mt-20 py-16 lg:py-20 bg-[var(--brand-tint)] border-y border-[var(--brand-border)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wide text-[var(--brand-primary-dark)] mb-2">
              {howItWorks.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--brand-deep)] text-balance mb-3">
              {howItWorks.title}
            </h2>
            <p className="text-base text-[var(--brand-muted)]">{howItWorks.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {howItWorks.steps.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-2xl border border-[var(--brand-border)] p-7 shadow-[var(--shadow-soft)] flex flex-col justify-between"
              >
                <div>
                  <div className="font-display text-3xl font-semibold text-[var(--brand-primary)] tabular-nums mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[var(--brand-deep)] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--brand-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
