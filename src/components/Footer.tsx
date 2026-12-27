import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WhatsAppButton, CallButton } from './ContactButtons';
import { siteConfig } from '../config/siteConfig';
import { spaServices } from '../data/services';

export function Footer() {
  const phoneUrl = siteConfig.buildPhoneUrl();

  return (
    <footer className="border-t border-champagne-200/80 bg-ivory-warm text-stone-ink">
      <div className="container-luxury py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandMark className="mb-3" />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-muted">
              A serene luxury spa and wellness centre in {siteConfig.location.formatted}, dedicated
              to calm hospitality, thoughtful touch, and restorative self-care.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-700">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-stone-body">
              <li>
                <Link to="/" className="transition hover:text-champagne-700">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-champagne-700">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-champagne-700">
                  Spa Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-champagne-700">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-champagne-700">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Treatments */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-700">
              Treatments
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-stone-body">
              {spaServices.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="transition hover:text-champagne-700"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-700">
              Visit &amp; Contact
            </h3>
            <address className="mt-5 space-y-3.5 text-sm not-italic leading-relaxed text-stone-body">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-champagne-600" aria-hidden="true" />
                <span>{siteConfig.location.formatted}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-champagne-600" aria-hidden="true" />
                <a href={phoneUrl} className="transition hover:text-champagne-700">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>

              {siteConfig.contact.email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-champagne-600" aria-hidden="true" />
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="transition hover:text-champagne-700"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              )}

              {siteConfig.contact.openingHours && (
                <div className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-champagne-600" aria-hidden="true" />
                  <span>{siteConfig.contact.openingHours}</span>
                </div>
              )}

              <a
                href={siteConfig.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-700 transition hover:text-stone-ink"
              >
                Get Directions →
              </a>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <WhatsAppButton label="WhatsApp" size="sm" />
                <CallButton label="Call Now" size="sm" variant="gold" />
              </div>
            </address>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-stone-line pt-7 text-xs text-stone-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.businessName}. All rights reserved.
          </p>
          <p>{siteConfig.location.formatted}</p>
        </div>
      </div>
    </footer>
  );
}
