import { Language } from '../utils/quote';

export type ServiceCategory = 'residential' | 'commercial';

export type ServiceIconKey =
  | 'sofa'
  | 'hardHat'
  | 'sparkles'
  | 'shieldBug'
  | 'calendarCheck'
  | 'anchor'
  | 'keyRound'
  | 'building2'
  | 'doorOpen';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  icon: ServiceIconKey;
  title: string;
  badgeNote?: string;
  shortDesc: string;
  fullDesc: string;
  checklist: string[];
}

export interface WhyItem {
  id: string;
  icon: 'karcher' | 'team' | 'family' | 'remote' | 'coverage' | 'reliable';
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface WorkProject {
  id: string;
  title: string;
  location: string;
  category: string;
  caption: string;
  beforeImg: string;
  afterImg: string;
  beforeAlt: string;
  afterAlt: string;
  beforeLabel: string;
  afterLabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  serviceUsed: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

export interface SiteContent {
  nav: {
    about: string;
    services: string;
    residential: string;
    commercial: string;
    ourWork: string;
    contact: string;
    getPrice: string;
    langToggleLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subhead: string;
    regionsLine: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    slides: HeroSlide[];
  };
  trustStrip: {
    pillars: {
      title: string;
      detail: string;
    }[];
    partnersLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    paragraphs: string[];
    highlights: { value: string; label: string }[];
    imageAlt: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabs: {
      residential: string;
      commercial: string;
    };
    learnMore: string;
    modalTitlePrefix: string;
    modalIncludedTitle: string;
    modalCta: string;
    closeLabel: string;
    items: ServiceItem[];
  };
  why: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: WhyItem[];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: ProcessStep[];
  };
  ourWork: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sliderInstruction: string;
    projects: WorkProject[];
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    prevLabel: string;
    nextLabel: string;
    items: TestimonialItem[];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  finalCta: {
    eyebrow: string;
    headline: string;
    subhead: string;
    whatsappBtn: string;
    callBtn: string;
    formTitle: string;
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      serviceLabel: string;
      servicePlaceholder: string;
      locationLabel: string;
      locationPlaceholder: string;
    };
    locations: string[];
    submitBtn: string;
    successTitle: string;
    successBody: string;
    successWhatsappCta: string;
    resetFormBtn: string;
  };
  footer: {
    tagline: string;
    columns: {
      servicesTitle: string;
      companyTitle: string;
      contactTitle: string;
    };
    links: {
      services: string;
      residential: string;
      commercial: string;
      about: string;
      whyCleanDean: string;
      ourStory: string;
      faq: string;
      terms: string;
      privacy: string;
      contact: string;
    };
    phoneDisplay: string;
    email: string;
    whatsappLabel: string;
    facebookHandle: string;
    instagramHandle: string;
    copyright: string;
    legal: {
      termsTitle: string;
      termsParagraphs: string[];
      privacyTitle: string;
      privacyParagraphs: string[];
    };
  };
  floatingWhatsappLabel: string;
}

export const IMAGES = {
  logo: '/assets/aistudio/image_baae2948.png',
  heroVilla: '/src/assets/images/hero_luxury_villa_1796634795414.jpg',
  heroCairo: '/src/assets/images/hero_cairo_penthouse_1796635452642.jpg',
  heroYacht: '/src/assets/images/hero_yacht_salon_1796635453675.jpg',
  aboutTeam: '/src/assets/images/about_family_heritage_1796634796350.jpg',
  schneiderBefore: '/src/assets/images/work_schneider_before_1796634797258.jpg',
  schneiderAfter: '/src/assets/images/work_schneider_after_1796634797392.jpg',
  coastalBefore: '/src/assets/images/work_coastal_before_1796634797460.jpg',
  coastalAfter: '/src/assets/images/work_coastal_after_1796634797455.jpg',
} as const;

export const CONTENT: Record<Language, SiteContent> = {
  en: {
    nav: {
      about: 'About Us',
      services: 'Services',
      residential: 'Residential',
      commercial: 'Commercial',
      ourWork: 'Our Work',
      contact: 'Contact Us',
      getPrice: 'Get a price',
      langToggleLabel: 'العربية',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'Lebanese Family Heritage · Now Across Egypt',
      headline: 'New Era Of Cleaning',
      subhead:
        'Hotel-grade residential and commercial cleaning, deep sanitizing, and pest control—now serving Cairo, North Coast, and El Gouna.',
      regionsLine:
        'Sahel · Ain Sokhna · Soma Bay · Makadi Bay · Sahl Hasheesh · Hurghada · Sharm El Sheikh',
      primaryCta: 'Get a price',
      secondaryCta: 'WhatsApp us',
      imageAlt:
        'Spotless sunlit coastal villa interior in El Gouna overlooking turquoise water after Clean Dean deep cleaning',
      slides: [
        {
          src: IMAGES.heroVilla,
          alt: 'Spotless sunlit coastal villa interior in El Gouna overlooking turquoise water after Clean Dean deep cleaning',
          caption: 'El Gouna · Coastal Villa Deep Cleaning',
        },
        {
          src: IMAGES.heroCairo,
          alt: 'Immaculate luxury residence living and dining salon in New Cairo with gleaming marble floors',
          caption: 'New Cairo · Residence & Marble Care',
        },
        {
          src: IMAGES.heroYacht,
          alt: 'Pristine luxury motor yacht salon docked at Red Sea marina after Clean Dean marine interior detailing',
          caption: 'Red Sea Marina · Yacht Interior Detailing',
        },
        {
          src: IMAGES.coastalAfter,
          alt: 'Crystal-clear beachfront terrace lounge in North Coast Sahel after seasonal turnaround',
          caption: 'North Coast (Sahel) · Seasonal Turnaround',
        },
      ],
    },
    trustStrip: {
      pillars: [
        {
          title: 'Family Business from Lebanon',
          detail: 'Hands-on hospitality standards trusted across borders',
        },
        {
          title: 'Kärcher Professional Equipment',
          detail: 'Industrial steam, extraction, and surface precision',
        },
        {
          title: 'No On-Site Consultation Needed',
          detail: 'Receive transparent pricing remotely in minutes',
        },
      ],
      partnersLabel: 'Trusted by leading enterprises & equipment partners',
    },
    about: {
      eyebrow: 'Our Story',
      title: 'A multinational family business built on Lebanese hospitality.',
      lead: 'Clean Dean began as a family-run cleaning house in Lebanon with one clear rule: treat every home, villa, and corporate workspace with the care of a five-star concierge.',
      paragraphs: [
        'After building a loyal base of families, residences, and commercial clients across Lebanon, Clean Dean expanded into Egypt—bringing our trained teams, disciplined checklists, and industrial Kärcher systems to Cairo and Egypt’s premier coastal destinations.',
        'Whether preparing a summer villa in Sahel before your arrival, restoring a corporate headquarters after fit-out, or maintaining short-stay apartments in El Gouna, our family leadership remains personally accountable for every finish.',
      ],
      highlights: [
        { value: '2 Countries', label: 'Lebanon roots, Egypt operations' },
        { value: '8+ Resorts', label: 'Coastal & Cairo coverage' },
        { value: '0 Visits', label: 'Needed before quoting' },
      ],
      imageAlt:
        'Clean Dean uniformed specialists operating a Kärcher extraction machine inside a bright marble villa foyer',
    },
    services: {
      eyebrow: 'Services',
      title: 'Tailored care for private residences and commercial spaces.',
      subtitle:
        'Select Residential or Commercial below to explore every Clean Dean service, equipment standard, and scope.',
      tabs: {
        residential: 'Residential',
        commercial: 'Commercial',
      },
      learnMore: 'Learn more',
      modalTitlePrefix: 'Service Scope',
      modalIncludedTitle: 'What Clean Dean includes',
      modalCta: 'Get a price for this service',
      closeLabel: 'Close service details',
      items: [
        {
          id: 'carpet-furniture',
          category: 'residential',
          icon: 'sofa',
          title: 'Carpet and Furniture Cleaning',
          shortDesc:
            'Deep hot-water extraction for rugs, sofas, mattresses, and delicate upholstery using Kärcher systems.',
          fullDesc:
            'We remove embedded sand, salt haze, allergens, and stubborn stains from carpets, fabric lounges, curtains, and mattresses without over-wetting fibers.',
          checklist: [
            'Kärcher spray-extraction deep fiber wash and fast moisture recovery',
            'Spot pre-treatment tailored for linen, velvet, wool, and outdoor cushions',
            'Odor neutralization and allergen reduction for coastal and city homes',
          ],
        },
        {
          id: 'post-construction',
          category: 'residential',
          icon: 'hardHat',
          title: 'Post-Construction Cleaning',
          shortDesc:
            'Fine plaster dust removal, paint-speck detailing, and full sanitization after renovation or handover.',
          fullDesc:
            'Renovation dust settles into tracks, marble pores, and HVAC vents. Clean Dean transforms newly built or remodeled villas and apartments into move-in ready spaces.',
          checklist: [
            'HEPA vacuuming of ceilings, cornices, window tracks, and cabinetry',
            'Safe removal of grout haze, adhesive residue, and silicone traces on glass',
            'Multi-stage marble, ceramic, and parquet surface detailing',
          ],
        },
        {
          id: 'deep-cleaning',
          category: 'residential',
          icon: 'sparkles',
          title: 'Deep Cleaning',
          badgeNote: 'Recommended twice a year',
          shortDesc:
            'Top-to-bottom seasonal restoration of kitchens, bathrooms, glazing, and hard-to-reach zones—recommended twice a year.',
          fullDesc:
            'Designed for seasonal openings in Sahel or Gouna and semi-annual home resets, our Deep Cleaning reaches behind appliances, inside cabinetry, and across high glass facades.',
          checklist: [
            'Recommended twice a year to preserve marble, stone, and woodwork finishes',
            'Steam degreasing of kitchen hoods, tiles, grouting, and bathroom fixtures',
            'Interior & exterior accessible glass, shutters, terraces, and light fittings',
          ],
        },
        {
          id: 'pest-rodent',
          category: 'residential',
          icon: 'shieldBug',
          title: 'Pest and Rodent Control',
          shortDesc:
            'Targeted, low-odor treatments protecting villas, gardens, and apartments from insects and rodents.',
          fullDesc:
            'Coastal villas and ground-floor residences require proactive protection. Clean Dean applies targeted barrier and baiting protocols with strict household safety.',
          checklist: [
            'Targeted gel and perimeter treatments for ants, cockroaches, and crawling pests',
            'Discreet, tamper-resistant rodent control stations for exteriors and storage',
            'Safe formulations suitable for family residences once dry',
          ],
        },
        {
          id: 'event-cleaning',
          category: 'commercial',
          icon: 'calendarCheck',
          title: 'Event Cleaning',
          shortDesc:
            'Pre-event polishing, discreet on-site support, and rapid post-event restoration for private and corporate gatherings.',
          fullDesc:
            'From beachfront receptions in North Coast to corporate launches in Cairo, Clean Dean keeps lounges, restrooms, and hospitality zones immaculate before, during, and after your event.',
          checklist: [
            'Pre-guest setup detailing for glass, flooring, and VIP lounges',
            'Optional uniformed attendants during live event hours',
            'Overnight or next-morning full site reset and waste clearing',
          ],
        },
        {
          id: 'yacht-cleaning',
          category: 'commercial',
          icon: 'anchor',
          title: 'Yacht Cleaning',
          shortDesc:
            'Marine-safe interior cabin detailing, upholstery extraction, and salt-residue removal across Red Sea marinas.',
          fullDesc:
            'Serving El Gouna, Hurghada, and Soma Bay marinas, our team cares for delicate teak-adjacent interiors, leather, cabin carpets, and panoramic salon glass.',
          checklist: [
            'Salt-film removal from exterior railings, glazing, and helm surfaces',
            'Deep upholstery and mattress sanitization inside guest cabins',
            'Galley, head, and high-gloss lacquer detailing with marine-safe solutions',
          ],
        },
        {
          id: 'checkin-checkout',
          category: 'commercial',
          icon: 'keyRound',
          title: 'Check-in/Check-out Apartment Cleaning',
          shortDesc:
            'Fast, hotel-standard turnovers between short-term rental guests with inspection-ready presentation.',
          fullDesc:
            'Built for property managers and Airbnb/resort hosts across Cairo, Sahel, and El Gouna. Every turnover follows a strict hospitality checklist so guests step into an immaculate unit.',
          checklist: [
            'Full bathroom, kitchen, and floor sanitization between guest stays',
            'Linen & bed presentation, towel staging, and high-touch disinfection',
            'Photo confirmation sent upon completion for remote property owners',
          ],
        },
        {
          id: 'commercial-housekeeping',
          category: 'commercial',
          icon: 'building2',
          title: 'Commercial Housekeeping',
          shortDesc:
            'Scheduled office, showroom, and clinic care using Diversey and Kärcher commercial hygiene standards.',
          fullDesc:
            'Maintain a polished corporate impression for employees and visiting clients with reliable scheduled housekeeping tailored to offices, banks, and retail showrooms.',
          checklist: [
            'Workstation, glass partition, boardroom, and pantry sanitization',
            'High-traffic floor care and restroom hygiene replenishment',
            'Flexible before-hours or after-hours teams to avoid disrupting operations',
          ],
        },
        {
          id: 'move-in-cleaning',
          category: 'commercial',
          icon: 'doorOpen',
          title: 'Move-in Cleaning',
          shortDesc:
            'Thorough pre-occupancy sanitizing, cabinet-to-floor detailing, and glass polishing so your new space is spotless on day one.',
          fullDesc:
            'Before staff, tenants, or families unpack a single box, Clean Dean sanitizes every empty shelf, wardrobe, bathroom, and floor surface so you move into complete peace of mind.',
          checklist: [
            'Inside-and-out cleaning of wardrobes, kitchen cabinets, and drawers',
            'Full bathroom descaling, drain sanitizing, and mirror/glass polishing',
            'Deep floor scrubbing and air-vent dusting ready for immediate occupancy',
          ],
        },
      ],
    },
    why: {
      eyebrow: 'Why Clean Dean',
      title: 'Six standards that set our work apart.',
      subtitle:
        'We combine European industrial tooling with attentive family-business accountability.',
      items: [
        {
          id: 'karcher',
          icon: 'karcher',
          title: 'Professional Kärcher Equipment',
          description:
            'Every crew arrives with commercial-grade Kärcher steam cleaners, extractors, and HEPA vacuums—never household shortcuts.',
        },
        {
          id: 'team',
          icon: 'team',
          title: 'Trained & Vetted Team',
          description:
            'Uniformed specialists trained in surface safety for natural marble, delicate fabrics, glass facades, and corporate interiors.',
        },
        {
          id: 'family',
          icon: 'family',
          title: 'Family Business Values',
          description:
            'Founded in Lebanon and active in Egypt, our family leadership oversees quality directly with pride, discretion, and respect.',
        },
        {
          id: 'remote',
          icon: 'remote',
          title: 'Remote Pricing, Zero Visits',
          description:
            'No waiting around for an on-site estimator. Share your space details or photos and receive an accurate quote fast.',
        },
        {
          id: 'coverage',
          icon: 'coverage',
          title: 'Cairo & Coastal Coverage',
          description:
            'Dedicated mobilization across Cairo, Sahel, Ain Sokhna, El Gouna, Soma Bay, Makadi Bay, Sahl Hasheesh, Hurghada, and Sharm El Sheikh.',
        },
        {
          id: 'reliable',
          icon: 'reliable',
          title: 'Reliable, On-Time Delivery',
          description:
            'Clear arrival windows, structured room-by-room checklists, and post-service walkthroughs—even when you manage your property remotely.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'How It Works',
      title: 'From quote to spotless in three clear steps.',
      subtitle:
        'Designed for busy homeowners, facility managers, and coastal property owners.',
      steps: [
        {
          number: '01',
          title: 'Send details',
          description:
            'Tell us your location, service type, and approximate space size—or send quick photos on WhatsApp.',
        },
        {
          number: '02',
          title: 'Get your price',
          description:
            'We calculate a clear, transparent quote remotely with no on-site consultation needed.',
        },
        {
          number: '03',
          title: 'We clean',
          description:
            'Our uniformed Clean Dean team arrives on schedule with Kärcher equipment and delivers a hotel-grade finish.',
        },
      ],
    },
    ourWork: {
      eyebrow: 'Our Work',
      title: 'Visible precision, before and after.',
      subtitle:
        'Drag the comparison handle across recent commercial and coastal projects in Egypt.',
      sliderInstruction: 'Drag or use arrow keys to compare Before and After',
      projects: [
        {
          id: 'schneider-electric',
          title: 'Schneider Electric Office Project',
          location: 'Cairo, Egypt',
          category: 'Post-Construction & Commercial Detailing',
          caption:
            'Full post-fit-out restoration across glass-partitioned meeting rooms, executive floors, and workstations—removing fine construction dust and adhesive residue ahead of corporate handover.',
          beforeImg: IMAGES.schneiderBefore,
          afterImg: IMAGES.schneiderAfter,
          beforeAlt:
            'Schneider Electric Cairo office before Clean Dean post-construction cleaning with renovation dust on floor and glass',
          afterAlt:
            'Schneider Electric Cairo office spotless after Clean Dean post-construction cleaning with gleaming floor and clear glass partitions',
          beforeLabel: 'Before',
          afterLabel: 'After',
        },
        {
          id: 'coastal-villa',
          title: 'North Coast & El Gouna Villa Turnaround',
          location: 'Sahel & Red Sea',
          category: 'Seasonal Deep Cleaning & Upholstery Extraction',
          caption:
            'Complete seasonal opening for a beachfront residence: salt-haze removal on panoramic sliding glass, stone floor restoration, and Kärcher upholstery extraction.',
          beforeImg: IMAGES.coastalBefore,
          afterImg: IMAGES.coastalAfter,
          beforeAlt:
            'Coastal villa lounge before Clean Dean seasonal deep cleaning showing salt film on glass and sand on stone floor',
          afterAlt:
            'Coastal villa lounge gleaming after Clean Dean seasonal deep cleaning with crystal-clear ocean view glass',
          beforeLabel: 'Before',
          afterLabel: 'After',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Client Reviews',
      title: 'Trusted by homeowners and corporate teams across Egypt.',
      subtitle:
        'Verified feedback from residential villas, short-stay hosts, and office facilities.',
      prevLabel: 'Previous testimonial',
      nextLabel: 'Next testimonial',
      items: [
        {
          id: 't1',
          name: 'Tarek El-Masry',
          role: 'Facilities & Workplace Lead',
          location: 'Cairo',
          rating: 5,
          serviceUsed: 'Post-Construction & Commercial Housekeeping',
          quote:
            'Clean Dean handled our office handover on a tight corporate deadline. Every glass partition, floor joint, and boardroom table was spotless on the first walkthrough—with zero disruption to our launch schedule.',
        },
        {
          id: 't2',
          name: 'Nadia Mansour',
          role: 'Villa Owner',
          location: 'El Gouna',
          rating: 5,
          serviceUsed: 'Deep Cleaning & Furniture Extraction',
          quote:
            'Getting a clear price over WhatsApp without waiting days for an inspection saved us so much time. We arrived from Cairo to an immaculate villa—even the outdoor cushions and terrace glass looked brand new.',
        },
        {
          id: 't3',
          name: 'Karim Haddad',
          role: 'Short-Stay Property Host',
          location: 'North Coast (Sahel)',
          rating: 5,
          serviceUsed: 'Check-in/Check-out Apartment Cleaning',
          quote:
            'We manage multiple summer apartments in Sahel and rely on Clean Dean for every guest turnover. Their Lebanese hospitality standards show in the small details, and their Kärcher machines keep our upholstery fresh all season.',
        },
        {
          id: 't4',
          name: 'Salma Abdelrahman',
          role: 'Homeowner',
          location: 'New Cairo & Ain Sokhna',
          rating: 5,
          serviceUsed: 'Move-in Cleaning & Pest Control',
          quote:
            'The crew arrived right on time, protected our marble floors, and left every wardrobe and kitchen cabinet sanitized before our furniture arrived. Respectful, thorough, and completely transparent pricing.',
        },
      ],
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Common questions, answered clearly.',
      subtitle: 'Everything you need to know before booking Clean Dean.',
      items: [
        {
          id: 'faq-1',
          question: 'Do you really need zero on-site consultation to give a price?',
          answer:
            'Yes. Share your property type, approximate square meters or room count, service needed, and location via our quote form or WhatsApp. You can also send a few photos or a quick video walkthrough so we confirm an accurate, transparent price remotely.',
        },
        {
          id: 'faq-2',
          question: 'Which areas in Egypt does Clean Dean serve?',
          answer:
            'We operate across Greater Cairo as well as Egypt’s top coastal destinations: North Coast (Sahel), El Gouna, Ain Sokhna, Soma Bay, Makadi Bay, Sahl Hasheesh, Hurghada, and Sharm El Sheikh.',
        },
        {
          id: 'faq-3',
          question: 'What equipment and cleaning products do you use?',
          answer:
            'Our teams use professional-grade Kärcher steam, spray-extraction, and HEPA vacuum equipment paired with commercial hygiene solutions from trusted partners like Diversey and Mafra—safe for fine marble, upholstery, and corporate spaces.',
        },
        {
          id: 'faq-4',
          question: 'How often should we schedule Deep Cleaning?',
          answer:
            'We recommend a full Deep Cleaning twice a year—especially before and after coastal summer seasons or dusty spring winds—to preserve stone surfaces, fabrics, and indoor air quality.',
        },
        {
          id: 'faq-5',
          question: 'Is your Pest and Rodent Control safe for families and pets?',
          answer:
            'Yes. We use targeted, low-odor professional formulations and enclosed bait stations placed discreetly out of reach. Our team briefs you on brief ventilation or drying windows before normal use resumes.',
        },
        {
          id: 'faq-6',
          question: 'How far in advance should I book for Sahel or El Gouna?',
          answer:
            'During peak summer months and holiday weekends, we recommend booking 3–5 days in advance so we can lock in your preferred arrival window. For urgent check-in/check-out turnovers, message us directly on WhatsApp.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'Instant Remote Quote',
      headline: 'Get a price with no on-site consultation',
      subhead:
        'Send your details below for a fast estimate, or message our coordination team directly on WhatsApp.',
      whatsappBtn: 'WhatsApp us directly',
      callBtn: 'Call 01201265888',
      formTitle: 'Request your quote',
      fields: {
        nameLabel: 'Full Name',
        namePlaceholder: 'e.g. Nadia Mansour',
        phoneLabel: 'Phone / WhatsApp',
        phonePlaceholder: 'e.g. 01201265888',
        serviceLabel: 'Service Needed',
        servicePlaceholder: 'Select a service',
        locationLabel: 'Location',
        locationPlaceholder: 'Select your area',
      },
      locations: [
        'Cairo / New Cairo / Sheikh Zayed',
        'North Coast (Sahel)',
        'El Gouna',
        'Ain Sokhna',
        'Soma Bay',
        'Makadi Bay',
        'Sahl Hasheesh',
        'Hurghada',
        'Sharm El Sheikh',
      ],
      submitBtn: 'Get my remote price',
      successTitle: 'Quote request prepared',
      successBody:
        'Thank you. Your details are ready—tap below to send them straight to our Clean Dean team on WhatsApp for the fastest response, or we will reach out shortly.',
      successWhatsappCta: 'Send on WhatsApp now',
      resetFormBtn: 'Submit another request',
    },
    footer: {
      tagline:
        'A family-owned cleaning company from Lebanon, delivering hotel-grade residential and commercial care across Egypt.',
      columns: {
        servicesTitle: 'Services',
        companyTitle: 'Company',
        contactTitle: 'Contact',
      },
      links: {
        services: 'All Services',
        residential: 'Residential',
        commercial: 'Commercial',
        about: 'About Us',
        whyCleanDean: 'Why Clean Dean',
        ourStory: 'Our Story',
        faq: 'FAQ',
        terms: 'Terms and Conditions',
        privacy: 'Privacy Policy',
        contact: 'Contact Us',
      },
      phoneDisplay: '01201265888',
      email: 'info@clean-dean.com',
      whatsappLabel: 'WhatsApp',
      facebookHandle: 'CleanDean.egy',
      instagramHandle: 'cleandean.egy',
      copyright: 'Copyright © 2026 Clean Dean. All rights reserved.',
      legal: {
        termsTitle: 'Terms and Conditions',
        termsParagraphs: [
          'Remote price quotes are calculated based on the property size, condition, and service scope shared at booking. Any major scope changes observed upon arrival are confirmed transparently with the client before work begins.',
          'Please ensure water and electricity supply are active at the scheduled property during service hours, particularly in seasonal villas in North Coast, Ain Sokhna, and Red Sea resorts.',
          'Rescheduling or cancellations are accepted free of charge with at least 24 hours notice via phone (01201265888) or WhatsApp.',
        ],
        privacyTitle: 'Privacy Policy',
        privacyParagraphs: [
          'Clean Dean collects your name, phone number, service preference, and property location solely to prepare your remote price quote and coordinate your requested cleaning appointment.',
          'We never sell or share client contact details or property photos with third-party marketers. Photos shared for remote estimation are handled confidentially by our operations coordinators.',
          'For data access or deletion requests, email info@clean-dean.com.',
        ],
      },
    },
    floatingWhatsappLabel: 'Chat with Clean Dean on WhatsApp',
  },
  ar: {
    nav: {
      about: 'من نحن',
      services: 'الخدمات',
      residential: 'سكني',
      commercial: 'تجاري',
      ourWork: 'أعمالنا',
      contact: 'تواصل معنا',
      getPrice: 'احصل على سعر',
      langToggleLabel: 'English',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
    },
    hero: {
      eyebrow: 'إرث عائلي لبناني · الآن في جميع أنحاء مصر',
      headline: 'عصر جديد من التنظيف',
      subhead:
        'خدمات تنظيف فندقية للمنازل والشركات، تعقيم عميق، ومكافحة الآفات — نخدم الآن القاهرة والساحل الشمالي والجونة.',
      regionsLine:
        'الساحل · العين السخنة · سوما باي · مكادي باي · سهل حشيش · الغردقة · شرم الشيخ',
      primaryCta: 'احصل على سعر',
      secondaryCta: 'تواصل واتساب',
      imageAlt:
        'فيلا ساحلية فاخرة مشرقة في الجونة مطلة على المياه الفيروزية بعد التنظيف العميق من كلين دين',
      slides: [
        {
          src: IMAGES.heroVilla,
          alt: 'فيلا ساحلية فاخرة مشرقة في الجونة مطلة على المياه الفيروزية بعد التنظيف العميق من كلين دين',
          caption: 'الجونة · التنظيف العميق للفيلات الساحلية',
        },
        {
          src: IMAGES.heroCairo,
          alt: 'صالة منزلية فاخرة في القاهرة الجديدة بأرضيات رخامية لامعة بعد العناية من كلين دين',
          caption: 'القاهرة الجديدة · عناية المنازل والرخام',
        },
        {
          src: IMAGES.heroYacht,
          alt: 'صالون يخت فاخر في مرسى البحر الأحمر بعد التنظيف البحري المتخصص من كلين دين',
          caption: 'مرسى البحر الأحمر · تنظيف اليخوت الفاخرة',
        },
        {
          src: IMAGES.coastalAfter,
          alt: 'صالة شاطئية ناصعة في الساحل الشمالي بواجهة زجاجية صافية بعد التجهيز الموسمي',
          caption: 'الساحل الشمالي · تجهيز الفيلات الموسمية',
        },
      ],
    },
    trustStrip: {
      pillars: [
        {
          title: 'شركة عائلية من لبنان',
          detail: 'معايير ضيافة دقيقة موثوقة عبر الحدود',
        },
        {
          title: 'معدات Kärcher الاحترافية',
          detail: 'تنظيف بالبخار والاستخلاص الصناعي الدقيق',
        },
        {
          title: 'بدون معاينة ميدانية',
          detail: 'احصل على عرض سعر واضح عن بُعد خلال دقائق',
        },
      ],
      partnersLabel: 'شركاء المعدات والجهات التي نعتز بخدمتها',
    },
    about: {
      eyebrow: 'قصتنا',
      title: 'شركة عائلية متعددة الجنسيات بروح الضيافة اللبنانية.',
      lead: 'انطلقت كلين دين كشركة تنظيف عائلية في لبنان بقاعدة واحدة واضحة: العناية بكل منزل وفيلا ومقر عمل بمعايير فنادق الخمس نجوم.',
      paragraphs: [
        'بعد بناء قاعدة عملاء واسعة من العائلات والشركات في لبنان، توسعت كلين دين إلى مصر لتقديم فرقنا المدربة، قوائم الفحص الدقيقة، وأنظمة Kärcher الاحترافية في القاهرة وأرقى المنتجعات الساحلية.',
        'سواء كنت تجهز فيلتك الصيفية في الساحل قبل الوصول، أو تسلّم مقراً إدارياً بعد التشطيب، أو تدير شققاً فندقية في الجونة، تبقى إدارتنا العائلية مسؤولة شخصياً عن كل تفصيلة.',
      ],
      highlights: [
        { value: 'دولتان', label: 'جذور لبنانية وعمليات في مصر' },
        { value: '+8 وجهات', label: 'تغطية القاهرة والمنتجعات الساحلية' },
        { value: '0 معاينات', label: 'لا حاجة لزيارة مسبقة للتسعير' },
      ],
      imageAlt: 'فريق كلين دين بالزي الرسمي يستخدم جهاز Kärcher الاحترافي في بهو فيلا رخامي',
    },
    services: {
      eyebrow: 'الخدمات',
      title: 'عناية متخصصة للمنازل الخاصة والمنشآت التجارية.',
      subtitle:
        'اختر بين الخدمات السكنية أو التجارية لاستكشاف تفاصيل كل خدمة ومعداتها.',
      tabs: {
        residential: 'الخدمات السكنية',
        commercial: 'الخدمات التجارية',
      },
      learnMore: 'اعرف المزيد',
      modalTitlePrefix: 'تفاصيل الخدمة',
      modalIncludedTitle: 'ما يشمله فريق كلين دين',
      modalCta: 'اطلب سعراً لهذه الخدمة',
      closeLabel: 'إغلاق تفاصيل الخدمة',
      items: [
        {
          id: 'carpet-furniture',
          category: 'residential',
          icon: 'sofa',
          title: 'تنظيف السجاد والمفروشات',
          shortDesc:
            'استخلاص عميق بالماء الساخن للسجاد والكنب والمراتب والأقمشة الحساسة بمعدات Kärcher.',
          fullDesc:
            'نزيل الرمال الدقيقة وآثار الملوحة ومسببات الحساسية والبقع العنيدة من السجاد والأرائك والستائر والمراتب دون إشباع الأنسجة بالرطوبة.',
          checklist: [
            'تنظيف عميق بالرش والاستخلاص من Kärcher مع سرعة جفاف عالية',
            'معالجة مخصصة للبقع على الكتان والمخمل والصوف ووسائد الحدائق',
            'تعادل الروائح وتقليل مسببات الحساسية للمنازل الساحلية والمدنية',
          ],
        },
        {
          id: 'post-construction',
          category: 'residential',
          icon: 'hardHat',
          title: 'تنظيف ما بعد البناء والتشطيب',
          shortDesc:
            'إزالة غبار التشطيب وبقع الدهان وتطهير شامل بعد التجديد أو الاستلام.',
          fullDesc:
            'يتغلغل غبار البناء في مجاري النوافذ ومسام الرخام وفتحات التكييف. تحول كلين دين الوحدات الجديدة إلى مساحات جاهزة للسكن الفوري.',
          checklist: [
            'شفط احترافي بفلاتر HEPA للأسقف والكرانيش ومجاري الألوميتال والخزائن',
            'إزالة آمنة لبقايا الأسمنت والسيليكون والملصقات من الزجاج',
            'تلميع متعدد المراحل للرخام والسيراميك والباركيه',
          ],
        },
        {
          id: 'deep-cleaning',
          category: 'residential',
          icon: 'sparkles',
          title: 'التنظيف العميق',
          badgeNote: 'موصى به مرتين سنوياً',
          shortDesc:
            'تنظيف موسمي شامل للمطابخ والحمامات والزجاج والزوايا الصعبة — موصى به مرتين سنوياً.',
          fullDesc:
            'مصمم لافتتاح الفيلات الموسمية في الساحل والجونة أو التجديد نصف السنوي، حيث يصل فريقنا خلف الأجهزة وداخل الخزائن والواجهات الزجاجية.',
          checklist: [
            'موصى به مرتين سنوياً للحفاظ على الرخام والأخشاب والمفروشات',
            'إزالة الدهون بالبخار للشفاطات والسيراميك والفواصل والحمامات',
            'تنظيف الزجاج الداخلي والخارجي المتاح والشرفات ووحدات الإضاءة',
          ],
        },
        {
          id: 'pest-rodent',
          category: 'residential',
          icon: 'shieldBug',
          title: 'مكافحة الحشرات والقوارض',
          shortDesc:
            'معالجات دقيقة منخفضة الرائحة لحماية الفيلات والحدائق والشقق من الحشرات والقوارض.',
          fullDesc:
            'تحتاج الفيلات الساحلية والأدوار الأرضية إلى حماية وقائية مستمرة. تطبق كلين دين حلولاً دقيقة آمنة لأفراد الأسرة.',
          checklist: [
            'معالجات جل وحواجز دقيقة ضد النمل والصراصير والحشرات الزاحفة',
            'محطات آمنة ومخفية لمكافحة القوارض في الحدائق والمخازن',
            'تركيبات معتمدة وآمنة للاستخدام المنزلي بعد الجفاف',
          ],
        },
        {
          id: 'event-cleaning',
          category: 'commercial',
          icon: 'calendarCheck',
          title: 'تنظيف الفعاليات والمناسبات',
          shortDesc:
            'تجهيز ما قبل الحفل، دعم متواصل أثناء الفعالية، وإعادة الترتيب السريعة بعد الانتهاء.',
          fullDesc:
            'من الحفلات الشاطئية في الساحل إلى إطلاق المنتجات في القاهرة، تحافظ كلين دين على أناقة القاعات والضيافة قبل وأثناء وبعد الفعالية.',
          checklist: [
            'تلميع الزجاج والأرضيات وصالات كبار الشخصيات قبل وصول الضيوف',
            'توفير فريق بالزي الرسمي طوال ساعات الفعالية عند الطلب',
            'تنظيف كامل وإزالة المخلفات في نفس الليلة أو صباح اليوم التالي',
          ],
        },
        {
          id: 'yacht-cleaning',
          category: 'commercial',
          icon: 'anchor',
          title: 'تنظيف اليخوت',
          shortDesc:
            'عناية بحرية متخصصة بالكبائن الداخلية والمفروشات وإزالة ترسبات الملح في مراسي البحر الأحمر.',
          fullDesc:
            'نخدم مراسي الجونة والغردقة وسوما باي بعناية خاصة للجلود وأسرة الكبائن والأرضيات والزجاج البانورامي.',
          checklist: [
            'إزالة آثار الملح من الزجاج والدرابزين ومنطقة القيادة',
            'تعقيم وتنظيف المفروشات والمراتب داخل كبائن الضيوف',
            'تنظيف المطبخ والحمامات والأسطح اللامعة بمواد آمنة بحرياً',
          ],
        },
        {
          id: 'checkin-checkout',
          category: 'commercial',
          icon: 'keyRound',
          title: 'تنظيف شقق تسليم واستلام النزلاء',
          shortDesc:
            'تجهيز سريع بمعايير فندقية بين حجوزات الإيجار القصير لتسليم وحدة مثالية لكل نزيل.',
          fullDesc:
            'مصمم لملاك ومشغلي الوحدات الفندقية في القاهرة والساحل والجونة، مع قائمة فحص دقيقة وتأكيد بالصور عند الإنجاز.',
          checklist: [
            'تعقيم كامل للحمامات والمطابخ والأرضيات بين كل إقامة وأخرى',
            'تنسيق الأسرّة والمناشف وتعقيم نقاط اللمس المتكررة',
            'إرسال صور تأكيد الجاهزية لملاك الوحدات عن بُعد',
          ],
        },
        {
          id: 'commercial-housekeeping',
          category: 'commercial',
          icon: 'building2',
          title: 'النظافة التجارية والمكتبية',
          shortDesc:
            'رعاية دورية للمكاتب والمعارض والعيادات وفق معايير Diversey وKärcher التجارية.',
          fullDesc:
            'حافظ على واجهة احترافية لموظفيك وزوارك عبر جداول تنظيف مرنة قبل أو بعد ساعات العمل دون تعطيل سير الأعمال.',
          checklist: [
            'تعقيم المكاتب والفواصل الزجاجية وقاعات الاجتماعات والمطابخ',
            'العناية بالأرضيات ذات الحركة الكثيفة وتعقيم دورات المياه',
            'مواعيد مرنة تناسب الشركات والبنوك والمعارض التجارية',
          ],
        },
        {
          id: 'move-in-cleaning',
          category: 'commercial',
          icon: 'doorOpen',
          title: 'تنظيف ما قبل الانتقال والسكن',
          shortDesc:
            'تعقيم شامل للوحدة الفارغة من الخزائن حتى الأرضيات وتلميع الزجاج لتبدأ يومك الأول في مكان ناصع.',
          fullDesc:
            'قبل نقل الأثاث أو تفريغ الصناديق، يعقم فريق كلين دين كل رف وخزانة وحمام وأرضية لضمان انتقال مريح وآمن من اللحظة الأولى.',
          checklist: [
            'تنظيف داخلي وخارجي للدواليب وخزائن المطبخ والأدراج',
            'إزالة الترسبات وتعقيم المصارف وتلميع المرايا والزجاج',
            'غسيل عميق للأرضيات وتنظيف فتحات التكييف استعداداً للسكن',
          ],
        },
      ],
    },
    why: {
      eyebrow: 'لماذا كلين دين',
      title: 'ستة معايير تميز عملنا في كل زيارة.',
      subtitle: 'نجمع بين المعدات الأوروبية الاحترافية ومسؤولية الإدارة العائلية المباشرة.',
      items: [
        {
          id: 'karcher',
          icon: 'karcher',
          title: 'معدات Kärcher الاحترافية',
          description:
            'يصل كل فريق مزوداً بأجهزة بخار واستخلاص ومكانس HEPA تجارية من Kärcher دون حلول منزلية تقليدية.',
        },
        {
          id: 'team',
          icon: 'team',
          title: 'فريق مدرب وموثوق',
          description:
            'متخصصون بالزي الرسمي مدربون على التعامل الآمن مع الرخام الطبيعي والأقمشة الحساسة والزجاج.',
        },
        {
          id: 'family',
          icon: 'family',
          title: 'قيم الشركة العائلية',
          description:
            'تأسست في لبنان وتعمل في مصر بإشراف عائلي مباشر يضمن الأمانة والخصوصية والدقة.',
        },
        {
          id: 'remote',
          icon: 'remote',
          title: 'تسعير عن بُعد بدون معاينة',
          description:
            'لا حاجة لانتظار زيارة معاينة. أرسل تفاصيل المساحة أو صوراً سريعة واحصل على السعر فوراً.',
        },
        {
          id: 'coverage',
          icon: 'coverage',
          title: 'تغطية القاهرة والساحل والبحر الأحمر',
          description:
            'جاهزية تامة في القاهرة، الساحل، العين السخنة، الجونة، سوما باي، مكادي باي، سهل حشيش، الغردقة، وشرم الشيخ.',
        },
        {
          id: 'reliable',
          icon: 'reliable',
          title: 'التزام تام بالمواعيد',
          description:
            'مواعيد وصول دقيقة وقوائم فحص لكل غرفة ومراجعة نهائية حتى لو كنت تتابع العقار عن بُعد.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'كيف نعمل',
      title: 'من طلب السعر إلى النظافة الكاملة في ثلاث خطوات.',
      subtitle: 'إجراءات سريعة ومريحة لأصحاب المنازل ومديري العقارات والشركات.',
      steps: [
        {
          number: '01',
          title: 'أرسل التفاصيل',
          description:
            'شاركنا موقعك ونوع الخدمة والمساحة التقريبية — أو أرسل صوراً سريعة عبر واتساب.',
        },
        {
          number: '02',
          title: 'احصل على السعر',
          description: 'نرسل لك عرض سعر واضحاً وشفافاً عن بُعد دون الحاجة لأي معاينة ميدانية.',
        },
        {
          number: '03',
          title: 'نبدأ التنظيف',
          description:
            'يصل فريق كلين دين في الموعد المحدد بمعدات Kärcher لإتمام الخدمة بأعلى جودة فندقية.',
        },
      ],
    },
    ourWork: {
      eyebrow: 'أعمالنا',
      title: 'نتائج ملموسة، قبل وبعد التنفيذ.',
      subtitle: 'اسحب المؤشر للمقارنة بين حالة الموقع قبل وبعد تدخل فريق كلين دين.',
      sliderInstruction: 'اسحب أو استخدم الأسهم للمقارنة بين قبل وبعد',
      projects: [
        {
          id: 'schneider-electric',
          title: 'مشروع مكاتب شنايدر إلكتريك (Schneider Electric)',
          location: 'القاهرة، مصر',
          category: 'تنظيف ما بعد التشطيب والمقرات الإدارية',
          caption:
            'تنظيف شامل بعد أعمال التشطيب لغرف الاجتماعات الزجاجية والأرضيات ومساحات العمل لإزالة غبار البناء وآثار اللاصق قبل التسليم الرسمي.',
          beforeImg: IMAGES.schneiderBefore,
          afterImg: IMAGES.schneiderAfter,
          beforeAlt: 'مكتب شنايدر إلكتريك في القاهرة قبل تنظيف كلين دين مع غبار البناء على الأرضية والزجاج',
          afterAlt: 'مكتب شنايدر إلكتريك في القاهرة بعد تنظيف كلين دين بأرضيات لامعة وزجاج نقي',
          beforeLabel: 'قبل',
          afterLabel: 'بعد',
        },
        {
          id: 'coastal-villa',
          title: 'تجديد فيلا ساحلية في الساحل والجونة',
          location: 'الساحل الشمالي والبحر الأحمر',
          category: 'تنظيف عميق موسمي واستخلاص المفروشات',
          caption:
            'تجهيز موسمي كامل لوحدة شاطئية شمل إزالة ترسبات الملح عن الواجهات الزجاجية، تلميع الأرضيات الحجرية، وغسيل المفروشات بمعدات Kärcher.',
          beforeImg: IMAGES.coastalBefore,
          afterImg: IMAGES.coastalAfter,
          beforeAlt: 'صالة فيلا ساحلية قبل التنظيف العميق من كلين دين وتظهر آثار الملح والرمال',
          afterAlt: 'صالة فيلا ساحلية ناصعة بعد التنظيف العميق من كلين دين مع واجهة زجاجية صافية',
          beforeLabel: 'قبل',
          afterLabel: 'بعد',
        },
      ],
    },
    testimonials: {
      eyebrow: 'آراء العملاء',
      title: 'ثقة العائلات والشركات في مصر.',
      subtitle: 'تقييمات حقيقية من ملاك الفيلات ومديري المكاتب ومضيفي الوحدات السياحية.',
      prevLabel: 'التقييم السابق',
      nextLabel: 'التقييم التالي',
      items: [
        {
          id: 't1',
          name: 'طارق المصري',
          role: 'مدير المرافق وبيئة العمل',
          location: 'القاهرة',
          rating: 5,
          serviceUsed: 'تنظيف ما بعد البناء والنظافة التجارية',
          quote:
            'أنجز فريق كلين دين تسليم مقرنا الإداري في وقت قياسي. كل فاصل زجاجي وأرضية وقاعة اجتماعات كانت ناصعة من المعاينة الأولى دون أي تأخير في جدول الافتتاح.',
        },
        {
          id: 't2',
          name: 'نادية منصور',
          role: 'مالكة فيلا',
          location: 'الجونة',
          rating: 5,
          serviceUsed: 'التنظيف العميق وتنظيف المفروشات',
          quote:
            'الحصول على السعر عبر واتساب دون انتظار زيارة معاينة وفر علينا وقتاً كبيراً. وصلنا من القاهرة إلى فيلا جاهزة بالكامل وبمستوى فندقي رائع.',
        },
        {
          id: 't3',
          name: 'كريم حداد',
          role: 'مدير وحدات إيجار سياحي',
          location: 'الساحل الشمالي',
          rating: 5,
          serviceUsed: 'تنظيف تسليم واستلام النزلاء',
          quote:
            'نعتمد على كلين دين في تجهيز شقق الساحل بين النزلاء طوال الصيف. مستوى الضيافة اللبنانية واضح في أدق التفاصيل ومعدات Kärcher تحافظ على المفروشات.',
        },
        {
          id: 't4',
          name: 'سلمى عبد الرحمن',
          role: 'مالكة منزل',
          location: 'القاهرة الجديدة والعين السخنة',
          rating: 5,
          serviceUsed: 'تنظيف ما قبل الانتقال ومكافحة الآفات',
          quote:
            'وصل الفريق في الموعد المحدد، حافظ على الرخام، وعقم جميع الخزائن والمطبخ قبل وصول الأثاث. تعامل راقٍ وتسعير واضح تماماً.',
        },
      ],
    },
    faq: {
      eyebrow: 'الأسئلة الشائعة',
      title: 'إجابات واضحة لأكثر الأسئلة شيوعاً.',
      subtitle: 'كل ما تحتاج معرفته قبل حجز موعدك مع كلين دين.',
      items: [
        {
          id: 'faq-1',
          question: 'هل فعلاً لا تحتاجون لمعاينة ميدانية لتحديد السعر؟',
          answer:
            'نعم. يكفي إرسال نوع العقار والمساحة التقريبية أو عدد الغرف والخدمة والموقع عبر النموذج أو واتساب، مع صور سريعة عند الرغبة لنؤكد لك السعر النهائي عن بُعد.',
        },
        {
          id: 'faq-2',
          question: 'ما هي المناطق التي تغطيها كلين دين في مصر؟',
          answer:
            'نخدم القاهرة الكبرى بالإضافة إلى الساحل الشمالي، الجونة، العين السخنة، سوما باي، مكادي باي، سهل حشيش، الغردقة، وشرم الشيخ.',
        },
        {
          id: 'faq-3',
          question: 'ما نوع المعدات ومواد التنظيف المستخدمة؟',
          answer:
            'نستخدم أجهزة Kärcher التجارية للبخار والاستخلاص وفلاتر HEPA مع مواد تعقيم احترافية من علامات عالمية مثل Diversey وMafra الآمنة على الرخام والمفروشات.',
        },
        {
          id: 'faq-4',
          question: 'كم مرة يُنصح بإجراء التنظيف العميق؟',
          answer:
            'ننصح بالتنظيف العميق مرتين سنوياً — خاصة قبل وبعد الموسم الصيفي الساحلي أو موجات الأتربة — للحفاظ على الأسطح وجودة الهواء الداخلي.',
        },
        {
          id: 'faq-5',
          question: 'هل خدمات مكافحة الحشرات والقوارض آمنة للعائلات؟',
          answer:
            'نعم، نستخدم تركيبات دقيقة منخفضة الرائحة ومحطات محكمة في الأماكن المناسبة، مع إرشادات بسيطة لفترة الجفاف قبل الاستخدام المعتاد.',
        },
        {
          id: 'faq-6',
          question: 'قبل كم يوم يُفضل الحجز في الساحل أو الجونة؟',
          answer:
            'في ذروة الصيف وعطلات نهاية الأسبوع يُفضل الحجز قبل 3 إلى 5 أيام لتثبيت الموعد المناسب، وللطلبات العاجلة تواصل معنا مباشرة عبر واتساب.',
        },
      ],
    },
    finalCta: {
      eyebrow: 'تسعير فوري عن بُعد',
      headline: 'احصل على سعر بدون معاينة ميدانية',
      subhead:
        'أرسل بياناتك أدناه للحصول على عرض سعر سريع، أو تواصل مباشرة مع فريق التنسيق عبر واتساب.',
      whatsappBtn: 'تواصل واتساب مباشرة',
      callBtn: 'اتصل 01201265888',
      formTitle: 'اطلب عرض السعر',
      fields: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'مثال: نادية منصور',
        phoneLabel: 'رقم الهاتف / واتساب',
        phonePlaceholder: 'مثال: 01201265888',
        serviceLabel: 'الخدمة المطلوبة',
        servicePlaceholder: 'اختر الخدمة',
        locationLabel: 'المنطقة',
        locationPlaceholder: 'اختر المنطقة',
      },
      locations: [
        'القاهرة / القاهرة الجديدة / الشيخ زايد',
        'الساحل الشمالي',
        'الجونة',
        'العين السخنة',
        'سوما باي',
        'مكادي باي',
        'سهل حشيش',
        'الغردقة',
        'شرم الشيخ',
      ],
      submitBtn: 'احصل على السعر الآن',
      successTitle: 'تم تجهيز طلب السعر',
      successBody:
        'شكراً لك. بياناتك جاهزة — اضغط أدناه لإرسالها مباشرة عبر واتساب لأسرع رد من فريق كلين دين، أو سنتواصل معك قريباً.',
      successWhatsappCta: 'إرسال عبر واتساب الآن',
      resetFormBtn: 'إرسال طلب آخر',
    },
    footer: {
      tagline:
        'شركة تنظيف عائلية من لبنان تقدم خدمات منزلية وتجارية بمعايير فندقية في جميع أنحاء مصر.',
      columns: {
        servicesTitle: 'الخدمات',
        companyTitle: 'الشركة',
        contactTitle: 'التواصل',
      },
      links: {
        services: 'جميع الخدمات',
        residential: 'سكني',
        commercial: 'تجاري',
        about: 'من نحن',
        whyCleanDean: 'لماذا كلين دين',
        ourStory: 'قصتنا',
        faq: 'الأسئلة الشائعة',
        terms: 'الشروط والأحكام',
        privacy: 'سياسة الخصوصية',
        contact: 'تواصل معنا',
      },
      phoneDisplay: '01201265888',
      email: 'info@clean-dean.com',
      whatsappLabel: 'واتساب',
      facebookHandle: 'CleanDean.egy',
      instagramHandle: 'cleandean.egy',
      copyright: 'جميع الحقوق محفوظة © 2026 Clean Dean.',
      legal: {
        termsTitle: 'الشروط والأحكام',
        termsParagraphs: [
          'يتم احتساب الأسعار عن بُعد بناءً على المساحة وحالة الوحدة ونطاق الخدمة المحدد عند الحجز، ويتم تأكيد أي تعديلات إضافية بشفافية قبل بدء العمل.',
          'يرجى التأكد من توفر المياه والكهرباء في العقار خلال ساعات العمل المحددة، خاصة في الفيلات الموسمية بالساحل الشمالي والسخنة والبحر الأحمر.',
          'يُقبل تعديل أو إلغاء الموعد مجاناً قبل 24 ساعة على الأقل عبر الهاتف (01201265888) أو واتساب.',
        ],
        privacyTitle: 'سياسة الخصوصية',
        privacyParagraphs: [
          'تجمع كلين دين الاسم ورقم الهاتف والخدمة والموقع فقط لإعداد عرض السعر وتنسيق موعد الخدمة المطلوبة.',
          'نحن لا نبيع أو نشارك بيانات العملاء أو صور العقارات مع أي جهات تسويقية خارجية.',
          'لأي استفسار حول البيانات يرجى مراسلتنا على info@clean-dean.com.',
        ],
      },
    },
    floatingWhatsappLabel: 'تحدث مع كلين دين عبر واتساب',
  },
};
