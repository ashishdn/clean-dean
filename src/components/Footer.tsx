import { Facebook, Instagram, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { useState } from 'react';
import { IMAGES, ServiceCategory, SiteContent } from '../data/content';

interface FooterProps {
  footer: SiteContent['footer'];
  onSelectServiceCategory: (category: ServiceCategory) => void;
}

export function Footer({ footer, onSelectServiceCategory }: FooterProps) {
  const [legalModal, setLegalModal] = useState<'terms' | 'privacy' | null>(null);

  const handleCategoryJump = (category: ServiceCategory) => {
    onSelectServiceCategory(category);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[var(--brand-deep)] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#top"
              className="inline-flex items-center rounded-xl bg-white ps-1 pe-2.5 py-1.5 shadow-xs"
              aria-label="Clean Dean"
            >
              <img
                src={IMAGES.logo}
                alt="Clean Dean logo"
                className="h-9 w-auto object-contain rounded-lg"
              />
            </a>
            <p className="text-sm text-[#DCEAF7] leading-relaxed max-w-sm">{footer.tagline}</p>

            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://wa.me/201201265888"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={footer.whatsappLabel}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[var(--brand-whatsapp)] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com/CleanDean.egy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Facebook ${footer.facebookHandle}`}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[var(--brand-primary)] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/cleandean.egy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${footer.instagramHandle}`}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[var(--brand-primary)] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">{footer.columns.servicesTitle}</h3>
            <ul className="space-y-2.5 text-sm text-[#DCEAF7]">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  {footer.links.services}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryJump('residential')}
                  className="hover:text-white transition-colors cursor-pointer text-start"
                >
                  {footer.links.residential}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleCategoryJump('commercial')}
                  className="hover:text-white transition-colors cursor-pointer text-start"
                >
                  {footer.links.commercial}
                </button>
              </li>
              <li>
                <a href="#our-work" className="hover:text-white transition-colors">
                  Our Work
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">{footer.columns.companyTitle}</h3>
            <ul className="space-y-2.5 text-sm text-[#DCEAF7]">
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {footer.links.about}
                </a>
              </li>
              <li>
                <a href="#why-clean-dean" className="hover:text-white transition-colors">
                  {footer.links.whyCleanDean}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  {footer.links.ourStory}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  {footer.links.faq}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('terms')}
                  className="hover:text-white transition-colors cursor-pointer text-start"
                >
                  {footer.links.terms}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalModal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer text-start"
                >
                  {footer.links.privacy}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">{footer.columns.contactTitle}</h3>
            <ul className="space-y-3 text-sm text-[#DCEAF7]">
              <li>
                <a
                  href="tel:+201201265888"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                  <span>{footer.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${footer.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                  <span>{footer.email}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/201201265888"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                  <span>{footer.whatsappLabel}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/CleanDean.egy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                  <span>{footer.facebookHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/cleandean.egy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[var(--brand-accent)] shrink-0" aria-hidden="true" />
                  <span>{footer.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#AEC9E7]">
          <p>{footer.copyright}</p>
          <a href="#quote" className="hover:text-white transition-colors">
            {footer.links.contact}
          </a>
        </div>
      </div>

      {/* Terms / Privacy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#16203B]/70 backdrop-blur-xs"
          onClick={() => setLegalModal(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
        >
          <div
            className="bg-white text-[var(--brand-ink)] rounded-2xl border border-[var(--brand-border)] max-w-lg w-full p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3
                id="legal-modal-title"
                className="font-display text-2xl font-semibold text-[var(--brand-deep)]"
              >
                {legalModal === 'terms' ? footer.legal.termsTitle : footer.legal.privacyTitle}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close"
                className="w-9 h-9 rounded-xl border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-muted)] hover:text-[var(--brand-deep)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3 text-sm sm:text-base text-[var(--brand-muted)] leading-relaxed">
              {(legalModal === 'terms'
                ? footer.legal.termsParagraphs
                : footer.legal.privacyParagraphs
              ).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
