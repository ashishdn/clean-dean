import { ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { IMAGES, SiteContent } from '../data/content';

interface AboutStoryProps {
  about: SiteContent['about'];
}

export function AboutStory({ about }: AboutStoryProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="scroll-mt-20 py-16 lg:py-24 bg-[var(--brand-base)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Photo */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-[var(--brand-border)] bg-[var(--brand-tint)] shadow-[var(--shadow-soft)] min-h-[300px]">
              {!imgError ? (
                <img
                  src={IMAGES.aboutTeam}
                  alt={about.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover lg:absolute lg:inset-0"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[var(--brand-tint)]">
                  <ShieldCheck className="w-10 h-10 text-[var(--brand-primary)] mb-2" />
                  <span className="font-display text-lg text-[var(--brand-deep)]">Clean Dean</span>
                </div>
              )}
            </div>
          </div>

          {/* Story Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[var(--brand-primary-dark)] mb-2">
              {about.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--brand-deep)] leading-tight text-balance mb-5">
              {about.title}
            </h2>
            <p className="text-lg font-medium text-[var(--brand-secondary)] leading-relaxed mb-4">
              {about.lead}
            </p>
            <div className="space-y-4 text-base text-[var(--brand-muted)] leading-relaxed mb-8">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[var(--brand-border)]">
              {about.highlights.map((item) => (
                <div key={item.label}>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-[var(--brand-deep)] tabular-nums">
                    {item.value}
                  </div>
                  <div className="text-sm text-[var(--brand-muted)] mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
