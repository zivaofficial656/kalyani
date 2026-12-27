import { MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { WhatsAppButton, CallButton } from './ContactButtons';
import { siteConfig } from '../config/siteConfig';

interface LocationSectionProps {
  compact?: boolean;
}

export function LocationSection({ compact = false }: LocationSectionProps) {
  const phoneUrl = siteConfig.buildPhoneUrl();

  return (
    <section
      className={compact ? 'py-0' : 'bg-white py-20 lg:py-24'}
      aria-labelledby="location-heading"
    >
      <div className={compact ? '' : 'container-luxury'}>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">Visit Our Sanctuary</p>
            <h2
              id="location-heading"
              className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl"
            >
              Find <em className="text-champagne-600">Kalyani Spa</em> in Ballari
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-muted">
              Welcome to <strong>{siteConfig.officialName}</strong>, a serene luxury spa and
              wellness centre located on Infantry Road in Indira Nagar, Ballari, Karnataka.
            </p>

            <div className="mt-8 space-y-5 rounded-2xl border border-champagne-200/80 bg-ivory p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <address className="not-italic">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-700">
                    {siteConfig.officialName}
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
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={phoneUrl}
                    className="mt-1 inline-block text-sm font-medium text-stone-ink transition hover:text-champagne-700"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              {siteConfig.contact.openingHours && (
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-champagne-100 text-champagne-700">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-700">
                      Opening Hours
                    </p>
                    <p className="mt-1 text-sm text-stone-ink">{siteConfig.contact.openingHours}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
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
              <WhatsAppButton label="WhatsApp" size="md" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-champagne-200 bg-ivory shadow-card">
              <div className="aspect-[4/3] w-full overflow-hidden">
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
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-stone-line px-5 py-3.5 text-xs text-stone-muted">
                <span>1st Floor, BHR Complex, Infantry Road · Ballari 583104</span>
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold uppercase tracking-[0.12em] text-champagne-700 transition hover:text-stone-ink"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
