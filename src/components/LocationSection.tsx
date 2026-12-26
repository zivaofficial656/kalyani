import { MapPin, Phone, Clock } from 'lucide-react';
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
          <div className="lg:col-span-6">
            <p className="eyebrow">Serving {siteConfig.location.short}</p>
            <h2
              id="location-heading"
              className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl"
            >
              Visit <em className="text-champagne-600">Kalyani Spa</em> in Latur
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-muted">
              Welcome to a serene luxury spa and wellness centre in {siteConfig.location.formatted}.
              Call or message us directly on WhatsApp for exact directions, available time slots,
              and personalized treatment guidance.
            </p>

            <div className="mt-8 space-y-5 rounded-2xl border border-champagne-200/80 bg-ivory p-6">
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
                    className="mt-1 inline-block text-sm text-stone-ink transition hover:text-champagne-700"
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
              <WhatsAppButton label="WhatsApp Us" size="md" />
              <CallButton label="Call Now" size="md" variant="gold" />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-champagne-200 bg-ivory shadow-card">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src="/images/couple-massage-room-buddha-ballari.webp"
                  alt="Twin therapy suite prepared with calm ambient lighting at Kalyani Spa Latur, Maharashtra"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-line px-6 py-4">
                <div className="flex items-center gap-2 text-xs text-stone-body">
                  <MapPin className="h-3.5 w-3.5 text-champagne-600" aria-hidden="true" />
                  <span>{siteConfig.location.formatted}</span>
                </div>
                <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-champagne-700">
                  Call or WhatsApp for directions
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
