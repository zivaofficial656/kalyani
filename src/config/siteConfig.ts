/**
 * Kalyani Spa — Central Configurable Business Profile
 * ---------------------------------------------------
 * Single source of truth for phone, WhatsApp, location, and optional
 * verified business details (email, opening hours, testimonials).
 *
 * Phone / WhatsApp configured to the official business number: 8434845905
 * Location: Latur, Maharashtra, India
 */

export interface Testimonial {
  id: string;
  guestName: string;
  treatment?: string;
  quote: string;
  source?: string;
  date?: string;
}

export const siteConfig = {
  businessName: 'Kalyani Spa',
  tagline: 'Relax • Rejuvenate • Renew',
  logoSrc: '/images/kalyani-spa-lotus-logo.png',
  logoAlt: 'Kalyani Spa official lotus logo',
  siteUrl: 'https://kalyanispa.in', // Update with your live custom domain

  location: {
    city: 'Latur',
    state: 'Maharashtra',
    country: 'India',
    formatted: 'Latur, Maharashtra, India',
    short: 'Latur, Maharashtra',
  },

  whatsappDefaultMessage:
    'Hello Kalyani Spa, I would like to know more about your spa services and booking availability.',

  contact: {
    phoneDisplay: '+91 84348 45905',
    phoneHref: '+918434845905',
    whatsappNumber: '918434845905',
    email: '',
    openingHours: '', // Add verified business hours here when ready
  },

  /**
   * Optional Google Business Profile review link — leave empty until confirmed.
   */
  googleReviewUrl: '',

  /**
   * Verified Customer Testimonials — add only genuine guest reviews here.
   */
  testimonials: [] as Testimonial[],

  buildWhatsAppUrl(message?: string): string {
    const digits = this.contact.whatsappNumber.replace(/\D/g, '');
    const text = encodeURIComponent(message || this.whatsappDefaultMessage);
    return `https://wa.me/${digits}?text=${text}`;
  },

  buildPhoneUrl(): string {
    const cleaned = (this.contact.phoneHref || this.contact.phoneDisplay).replace(/[^+\d]/g, '');
    return `tel:${cleaned}`;
  },
};

export const localSeoKeywords = [
  'Best Spa in Latur',
  'Spa in Latur',
  'Massage Centre in Latur',
  'Body Massage in Latur',
  'Luxury Spa in Latur',
  'Wellness Centre in Latur',
];
