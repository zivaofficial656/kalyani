import { useSearchParams } from 'react-router-dom';
import { MapPin, Navigation, Phone, MessageCircle, Mail, Clock } from 'lucide-react';
import { Seo } from '../components/Seo';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppButton, CallButton } from '../components/ContactButtons';
import { siteConfig } from '../config/siteConfig';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';
  const phoneUrl = siteConfig.buildPhoneUrl();
  const whatsappUrl = siteConfig.buildWhatsAppUrl();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Kalyani Spa Massage Centre Ballari',
    url: `${siteConfig.siteUrl}/contact`,
  };

  return (
    <>
      <Seo
        title="Contact Kalyani Spa Ballari | Location, Directions & Booking Enquiry"
        description="Visit Kalyani Spa Massage Centre at 1st Floor, BHR Complex, Infantry Road, Beside Hotel Abhiruchi, Housing Board Colony, Indira Nagar, Ballari, Karnataka 583104. Call +91 84348 45905 or book via WhatsApp."
        canonicalPath="/contact"
        structuredData={structuredData}
      />

      <section className="border-b border-stone-line/70 bg-ivory py-16 lg:py-24">
        <div className="container-luxury">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center after:inline-block after:h-px after:w-6 after:bg-champagne-400">
              Contact Kalyani Spa
            </p>
            <h1 className="mt-5 font-serif text-5xl font-light leading-tight text-stone-ink sm:text-6xl">
              Find <em className="text-champagne-600">Kalyani Spa</em> in Ballari
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-muted sm:text-base">
              Call or message us on WhatsApp for appointment availability, treatment details, and
              directions to {siteConfig.officialName} in {siteConfig.location.short}.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24" id="enquiry-form">
        <div className="container-luxury">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Contact Info Column */}
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl text-stone-ink sm:text-4xl">
                {siteConfig.officialName}
              </h2>

              <div className="mt-7 space-y-5 rounded-2xl border border-champagne-200/80 bg-ivory p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <address className="not-italic">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-700">
                      Full Address
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stone-ink">
                      {siteConfig.location.formatted}
                    </p>
                  </address>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-700">
                      Call Now
                    </p>
                    <a
                      href={phoneUrl}
                      className="mt-1 inline-block text-sm font-medium text-stone-ink transition hover:text-champagne-700"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1EBE5B]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-700">
                      WhatsApp Booking
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-medium text-stone-ink transition hover:text-[#1EBE5B]"
                    >
                      Chat on WhatsApp ({siteConfig.contact.phoneDisplay})
                    </a>
                  </div>
                </div>

                {siteConfig.contact.email && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-700">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-1 inline-block text-sm text-stone-ink transition hover:text-champagne-700"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {siteConfig.contact.openingHours && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-700">
                        Hours
                      </p>
                      <p className="mt-1 text-sm text-stone-ink">
                        {siteConfig.contact.openingHours}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ivory-outline"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Get Directions
                </a>
                <CallButton label="Call Now" size="md" variant="gold" />
                <WhatsAppButton label="WhatsApp Booking" size="md" />
              </div>
            </div>

            {/* Enquiry Form Column */}
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl text-stone-ink sm:text-4xl">
                Send an Appointment Enquiry
              </h2>
              <p className="mb-6 mt-2 text-sm text-stone-muted">
                Share the treatment you are interested in and send your request directly to our team
                on WhatsApp.
              </p>
              <ContactForm preselectedService={preselectedService} />
            </div>
          </div>

          {/* Embedded Google Maps Location */}
          <div className="mt-16">
            <h2 className="mb-5 font-serif text-3xl text-stone-ink sm:text-4xl">
              Find Kalyani Spa in Ballari
            </h2>
            <div className="overflow-hidden rounded-3xl border border-champagne-200 bg-ivory shadow-card">
              <div className="aspect-[16/9] max-h-[480px] w-full overflow-hidden">
                <iframe
                  title="Kalyani Spa Massage Centre, Ballari, Karnataka on Google Maps"
                  src={siteConfig.maps.embedUrl}
                  width="600"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="h-full w-full border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-line px-6 py-3.5 text-xs text-stone-muted">
                <span>{siteConfig.location.formatted}</span>
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold uppercase tracking-[0.12em] text-champagne-700 transition hover:text-stone-ink"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
