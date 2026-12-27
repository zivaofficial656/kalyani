/**
 * Kalyani Spa — Central Configurable Business Profile
 * ---------------------------------------------------
 * Single source of truth for business name, official Ballari address,
 * Google Maps embed & directions links, phone, WhatsApp, and SEO domain.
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
  officialName: 'Kalyani Spa Massage Centre',
  tagline: 'Relax • Rejuvenate • Renew',
  logoSrc: '/images/kalyani-spa-lotus-logo.png',
  logoAlt: 'Kalyani Spa official lotus logo',
  siteUrl: 'https://www.kalyani.website',

  location: {
    street: 'Infantry Road',
    building: '1st Floor, BHR Complex',
    landmark: 'Beside Hotel Abhiruchi, Above Biba',
    area: 'Housing Board Colony, Indira Nagar',
    city: 'Ballari',
    state: 'Karnataka',
    postalCode: '583104',
    country: 'India',
    countryCode: 'IN',
    formatted:
      '1st Floor, BHR Complex, Infantry Road, Beside Hotel Abhiruchi, Housing Board Colony, Indira Nagar, Ballari, Karnataka 583104, India',
    schemaStreetAddress:
      '1st Floor, BHR Complex, Infantry Road, Beside Hotel Abhiruchi, Above Biba, Housing Board Colony, Indira Nagar',
    short: 'Ballari, Karnataka',
    geo: {
      latitude: 15.153711,
      longitude: 76.9064639,
    },
  },

  maps: {
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3851.084361558151!2d76.90646389999999!3d15.153711000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb713980c798785%3A0xa3fc21767ce51064!2sKalyani%20Spa%20Massage%20Centre%2C%20Ballari%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1798254701245!5m2!1sen!2sin',
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Kalyani+Spa+Massage+Centre+Ballari+Karnataka',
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

  googleReviewUrl: '',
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
  'Kalyani Spa Ballari',
  'Spa in Ballari',
  'Massage Centre in Ballari',
  'Spa Massage Centre Ballari',
  'Wellness Centre in Ballari',
  'Luxury Spa in Ballari',
];
