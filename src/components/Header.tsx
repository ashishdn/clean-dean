import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { IMAGES, ServiceCategory, SiteContent } from '../data/content';
import { Language } from '../utils/quote';

interface HeaderProps {
  lang: Language;
  content: SiteContent['nav'];
  onToggleLanguage: () => void;
  onSelectServiceCategory: (category: ServiceCategory) => void;
  onGetPriceClick: () => void;
}

export function Header({
  lang,
  content,
  onToggleLanguage,
  onSelectServiceCategory,
  onGetPriceClick,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleCategoryNav = (category: ServiceCategory) => {
    onSelectServiceCategory(category);
    setServicesDropdownOpen(false);
    setMobileOpen(false);
    const el = document.getElementById('services');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[var(--brand-border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Logo */}
        <a
          href="#top"
          className="flex items-center shrink-0 rounded-xl bg-white px-1.5 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-primary)]"
          aria-label="Clean Dean Home"
        >
          <img
            src={IMAGES.logo}
            alt="Clean Dean logo"
            className="h-9 sm:h-10 w-auto object-contain rounded-lg"
          />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[var(--brand-ink)]">
          <a
            href="#about"
            className="hover:text-[var(--brand-primary-dark)] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[var(--brand-primary)]"
          >
            {content.about}
          </a>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesDropdownOpen((prev) => !prev)}
              aria-expanded={servicesDropdownOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 hover:text-[var(--brand-primary-dark)] transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer"
            >
              <span>{content.services}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  servicesDropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesDropdownOpen && (
              <div
                role="menu"
                className="absolute top-full mt-2 start-0 w-52 rounded-2xl bg-white border border-[var(--brand-border)] shadow-lg py-2 z-50"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleCategoryNav('residential')}
                  className="w-full text-start px-4 py-2.5 text-sm text-[var(--brand-ink)] hover:bg-[var(--brand-tint)] hover:text-[var(--brand-primary-dark)] transition-colors cursor-pointer"
                >
                  {content.residential}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleCategoryNav('commercial')}
                  className="w-full text-start px-4 py-2.5 text-sm text-[var(--brand-ink)] hover:bg-[var(--brand-tint)] hover:text-[var(--brand-primary-dark)] transition-colors cursor-pointer"
                >
                  {content.commercial}
                </button>
              </div>
            )}
          </div>

          <a
            href="#our-work"
            className="hover:text-[var(--brand-primary-dark)] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[var(--brand-primary)]"
          >
            {content.ourWork}
          </a>

          <a
            href="#quote"
            className="hover:text-[var(--brand-primary-dark)] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[var(--brand-primary)]"
          >
            {content.contact}
          </a>
        </nav>

        {/* Actions: EN/AR Toggle + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={lang === 'en' ? 'Switch language to Arabic' : 'Switch language to English'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-[var(--brand-border)] text-[var(--brand-secondary)] bg-[var(--brand-tint)] hover:bg-[var(--brand-tint-strong)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[var(--brand-primary-dark)]" aria-hidden="true" />
            <span>{content.langToggleLabel}</span>
          </button>

          <button
            type="button"
            onClick={onGetPriceClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] text-[var(--brand-accent-ink)] shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {content.getPrice}
          </button>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? content.closeMenu : content.openMenu}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--brand-border)] text-[var(--brand-secondary)] hover:bg-[var(--brand-tint)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--brand-border)] bg-white px-4 py-4 space-y-2">
          <a
            href="#about"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-base font-medium text-[var(--brand-ink)] hover:bg-[var(--brand-tint)]"
          >
            {content.about}
          </a>
          <div className="px-3 py-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-muted)] mb-2">
              {content.services}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleCategoryNav('residential')}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-start bg-[var(--brand-tint)] text-[var(--brand-secondary)] hover:bg-[var(--brand-tint-strong)] cursor-pointer"
              >
                {content.residential}
              </button>
              <button
                type="button"
                onClick={() => handleCategoryNav('commercial')}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-start bg-[var(--brand-tint)] text-[var(--brand-secondary)] hover:bg-[var(--brand-tint-strong)] cursor-pointer"
              >
                {content.commercial}
              </button>
            </div>
          </div>
          <a
            href="#our-work"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-base font-medium text-[var(--brand-ink)] hover:bg-[var(--brand-tint)]"
          >
            {content.ourWork}
          </a>
          <a
            href="#quote"
            onClick={() => setMobileOpen(false)}
            className="block px-3 py-2.5 rounded-xl text-base font-medium text-[var(--brand-ink)] hover:bg-[var(--brand-tint)]"
          >
            {content.contact}
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onGetPriceClick();
            }}
            className="w-full mt-2 px-5 py-3 text-base font-semibold rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] text-[var(--brand-accent-ink)] cursor-pointer"
          >
            {content.getPrice}
          </button>
        </div>
      )}
    </header>
  );
}
