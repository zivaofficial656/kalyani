import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Mail, Clock } from 'lucide-react';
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
    name: 'Contact Kalyani Spa Latur',
    url: `${siteConfig.siteUrl}/contact`,
  };

  return (
    <>
      <Seo
        title="Contact Kalyani Spa Latur | Call, WhatsApp & Appointment Enquiry"
        description="Contact Kalyani Spa in Latur, Maharashtra, India. Call +91 84348 45905 or message on WhatsApp for spa service details, directions, and booking availability."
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
              Connect with us in <em className="text-champagne-600">Latur</em>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-muted sm:text-base">
              Call or message us on WhatsApp for appointment availability, treatment details,
              pricing, and directions to our sanctuary in {siteConfig.location.formatted}.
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
                Location &amp; Direct Contact
              </h2>

              <div className="mt-7 space-y-5 rounded-2xl border border-champagne-200/80 bg-ivory p-6 sm:p-7">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <address className="not-italic">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-700">
                      Location
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stone-ink">
                      {siteConfig.location.formatted}
                    </p>
                    <p className="mt-1 text-xs text-stone-muted">
                      Please call or WhatsApp for exact directions before visiting.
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
                <WhatsAppButton label="WhatsApp Booking" size="lg" />
                <CallButton label="Call Now" size="lg" variant="gold" />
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
        </div>
      </section>
    </>
  );
}
