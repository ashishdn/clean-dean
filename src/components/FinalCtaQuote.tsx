import { CheckCircle2, MessageCircle, Phone, Send } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { ServiceItem, SiteContent } from '../data/content';
import {
  buildWhatsAppQuoteUrl,
  Language,
  QuoteFormErrors,
  QuoteFormInput,
  validateQuoteForm,
} from '../utils/quote';

interface FinalCtaQuoteProps {
  lang: Language;
  finalCta: SiteContent['finalCta'];
  servicesList: ServiceItem[];
  preselectedService: string;
}

export function FinalCtaQuote({
  lang,
  finalCta,
  servicesList,
  preselectedService,
}: FinalCtaQuoteProps) {
  const [form, setForm] = useState<QuoteFormInput>({
    name: '',
    phone: '',
    service: preselectedService,
    location: '',
  });
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedQuote, setSubmittedQuote] = useState<QuoteFormInput | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
      setSubmittedQuote(null);
    }
  }, [preselectedService]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateQuoteForm(form, lang);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedQuote(form);
  };

  return (
    <section id="quote" className="scroll-mt-20 cta-gradient py-16 lg:py-24 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left CTA Copy */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-wide text-[#AEC9E7] mb-3">
              {finalCta.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-tight text-balance mb-5">
              {finalCta.headline}
            </h2>
            <p className="text-base sm:text-lg text-[#DCEAF7] leading-relaxed max-w-xl mb-8">
              {finalCta.subhead}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="https://wa.me/201201265888"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold rounded-xl bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] text-white shadow-sm transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>{finalCta.whatsappBtn}</span>
              </a>

              <a
                href="tel:+201201265888"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/25 transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">{finalCta.callBtn}</span>
              </a>
            </div>
          </div>

          {/* Right Quote Form Card */}
          <div className="lg:col-span-6">
            <div className="bg-white text-[var(--brand-ink)] rounded-2xl p-6 sm:p-8 shadow-2xl border border-[var(--brand-border)]">
              {!submittedQuote ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <h3 className="font-display text-2xl font-semibold text-[var(--brand-deep)] mb-2">
                    {finalCta.formTitle}
                  </h3>

                  <div>
                    <label
                      htmlFor="quote-name"
                      className="block text-sm font-semibold text-[var(--brand-deep)] mb-1.5"
                    >
                      {finalCta.fields.nameLabel}
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder={finalCta.fields.namePlaceholder}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-[var(--brand-base)] focus:outline-2 focus:outline-[var(--brand-primary)] ${
                        errors.name ? 'border-red-600' : 'border-[var(--brand-border)]'
                      }`}
                    />
                    {errors.name && (
                      <p role="alert" className="text-xs font-medium text-red-700 mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-phone"
                      className="block text-sm font-semibold text-[var(--brand-deep)] mb-1.5"
                    >
                      {finalCta.fields.phoneLabel}
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder={finalCta.fields.phonePlaceholder}
                      className={`w-full px-4 py-3 rounded-xl border text-sm bg-[var(--brand-base)] focus:outline-2 focus:outline-[var(--brand-primary)] ${
                        errors.phone ? 'border-red-600' : 'border-[var(--brand-border)]'
                      }`}
                    />
                    {errors.phone && (
                      <p role="alert" className="text-xs font-medium text-red-700 mt-1">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="quote-service"
                        className="block text-sm font-semibold text-[var(--brand-deep)] mb-1.5"
                      >
                        {finalCta.fields.serviceLabel}
                      </label>
                      <select
                        id="quote-service"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-[var(--brand-base)] focus:outline-2 focus:outline-[var(--brand-primary)] ${
                          errors.service ? 'border-red-600' : 'border-[var(--brand-border)]'
                        }`}
                      >
                        <option value="">{finalCta.fields.servicePlaceholder}</option>
                        {servicesList.map((srv) => (
                          <option key={srv.id} value={srv.title}>
                            {srv.title}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p role="alert" className="text-xs font-medium text-red-700 mt-1">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-location"
                        className="block text-sm font-semibold text-[var(--brand-deep)] mb-1.5"
                      >
                        {finalCta.fields.locationLabel}
                      </label>
                      <select
                        id="quote-location"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                        className={`w-full px-4 py-3 rounded-xl border text-sm bg-[var(--brand-base)] focus:outline-2 focus:outline-[var(--brand-primary)] ${
                          errors.location ? 'border-red-600' : 'border-[var(--brand-border)]'
                        }`}
                      >
                        <option value="">{finalCta.fields.locationPlaceholder}</option>
                        {finalCta.locations.map((loc) => (
                          <option key={loc} value={loc}>
                            {loc}
                          </option>
                        ))}
                      </select>
                      {errors.location && (
                        <p role="alert" className="text-xs font-medium text-red-700 mt-1">
                          {errors.location}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 text-base font-semibold rounded-xl bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-hover)] text-[var(--brand-accent-ink)] shadow-sm transition-colors inline-flex items-center justify-center gap-2 cursor-pointer mt-2"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>{finalCta.submitBtn}</span>
                  </button>
                </form>
              ) : (
                <div className="py-4 space-y-5" role="status">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-[var(--brand-deep)]">
                        {finalCta.successTitle}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[var(--brand-muted)] leading-relaxed">
                    {finalCta.successBody}
                  </p>

                  <div className="rounded-xl bg-[var(--brand-tint)] border border-[var(--brand-border)] p-4 text-sm space-y-1.5">
                    <div>
                      <span className="font-semibold text-[var(--brand-deep)]">
                        {finalCta.fields.nameLabel}:{' '}
                      </span>
                      <span>{submittedQuote.name}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[var(--brand-deep)]">
                        {finalCta.fields.phoneLabel}:{' '}
                      </span>
                      <span className="tabular-nums">{submittedQuote.phone}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[var(--brand-deep)]">
                        {finalCta.fields.serviceLabel}:{' '}
                      </span>
                      <span>{submittedQuote.service}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-[var(--brand-deep)]">
                        {finalCta.fields.locationLabel}:{' '}
                      </span>
                      <span>{submittedQuote.location}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={buildWhatsAppQuoteUrl(submittedQuote, lang)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-3.5 px-5 rounded-xl bg-[var(--brand-whatsapp)] hover:bg-[var(--brand-whatsapp-hover)] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>{finalCta.successWhatsappCta}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedQuote(null);
                        setForm({ name: '', phone: '', service: '', location: '' });
                      }}
                      className="py-3.5 px-5 rounded-xl border border-[var(--brand-border)] text-[var(--brand-secondary)] hover:bg-[var(--brand-tint)] font-semibold text-sm transition-colors cursor-pointer"
                    >
                      {finalCta.resetFormBtn}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
