import { useEffect, useState } from 'react';
import { AboutStory } from './components/AboutStory';
import { FinalCtaQuote } from './components/FinalCtaQuote';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { OurWorkSection } from './components/OurWorkSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsAndFaq } from './components/TestimonialsAndFaq';
import { WhyAndProcess } from './components/WhyAndProcess';
import { CONTENT, ServiceCategory } from './data/content';
import { Language } from './utils/quote';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('residential');
  const [preselectedService, setPreselectedService] = useState<string>('');

  const content = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRequestServiceQuote = (serviceTitle: string) => {
    setPreselectedService(serviceTitle);
    scrollToQuote();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--brand-base)] text-[var(--brand-ink)]">
      <Header
        lang={lang}
        content={content.nav}
        onToggleLanguage={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onSelectServiceCategory={setActiveCategory}
        onGetPriceClick={scrollToQuote}
      />

      <main className="flex-1">
        <Hero
          hero={content.hero}
          trustStrip={content.trustStrip}
          onGetPriceClick={scrollToQuote}
        />

        <AboutStory about={content.about} />

        <ServicesSection
          services={content.services}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onRequestServiceQuote={handleRequestServiceQuote}
        />

        <WhyAndProcess why={content.why} howItWorks={content.howItWorks} />

        <OurWorkSection ourWork={content.ourWork} />

        <TestimonialsAndFaq testimonials={content.testimonials} faq={content.faq} />

        <FinalCtaQuote
          lang={lang}
          finalCta={content.finalCta}
          servicesList={content.services.items}
          preselectedService={preselectedService}
        />
      </main>

      <Footer
        footer={content.footer}
        onSelectServiceCategory={setActiveCategory}
      />

      <FloatingWhatsApp
        label={content.floatingWhatsappLabel}
        shortText={lang === 'ar' ? 'واتساب' : 'WhatsApp'}
      />
    </div>
  );
}
