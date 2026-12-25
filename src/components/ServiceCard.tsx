import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { SpaService } from '../data/services';

interface ServiceCardProps {
  service: SpaService;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="card-luxury group flex flex-col overflow-hidden">
      <Link
        to={`/services/${service.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-champagne-100"
      >
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/70 bg-ivory/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-700 backdrop-blur-sm">
          {service.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-[26px] leading-snug text-stone-ink transition-colors group-hover:text-champagne-700">
          <Link to={`/services/${service.slug}`}>{service.name}</Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-muted">
          {service.shortDescription}
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-line/80 pt-4">
          <span className="text-xs text-stone-muted">
            {service.priceNote || 'Pricing on enquiry'}
          </span>
          <Link
            to={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-champagne-700 transition-all hover:gap-2.5 hover:text-stone-ink"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
