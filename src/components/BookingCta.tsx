import { Link } from 'react-router-dom';
import { WhatsAppButton, CallButton } from './ContactButtons';
import { siteConfig } from '../config/siteConfig';

export function BookingCta() {
  return (
    <section className="bg-ivory py-16 lg:py-24" aria-label="Book your spa appointment">
      <div className="container-luxury">
        <div className="relative overflow-hidden rounded-3xl border border-champagne-300/80 bg-gradient-to-br from-champagne-50 via-white to-ivory-warm px-6 py-14 text-center shadow-luxury sm:px-12 lg:py-20">
          <div
            className="pointer-events-none absolute inset-3 rounded-[20px] border border-champagne-200/70"
            aria-hidden="true"
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow justify-center after:inline-block after:h-px after:w-6 after:bg-champagne-400">
              Reserve Your Visit
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl">
              Step into calm at <em className="text-champagne-600">Kalyani Spa</em>, Ballari
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-body sm:text-base">
              Looking for restorative body massage, aromatherapy, facials, or a peaceful wellness
              break in {siteConfig.location.short}? Call or message us directly to check availability.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <WhatsAppButton label="Book via WhatsApp" size="lg" />
              <CallButton label={`Call ${siteConfig.contact.phoneDisplay}`} size="lg" variant="gold" />
              <Link to="/services" className="btn-ivory-outline">
                Explore Treatments
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
