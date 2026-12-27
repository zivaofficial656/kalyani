import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, MapPin } from 'lucide-react';
import { Seo } from '../components/Seo';
import { ServiceCard } from '../components/ServiceCard';
import { BookingCta } from '../components/BookingCta';
import { WhatsAppButton, CallButton } from '../components/ContactButtons';
import { getServiceBySlug, spaServices } from '../data/services';
import { siteConfig } from '../config/siteConfig';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <section className="bg-ivory py-28 text-center">
        <div className="container-luxury max-w-xl">
          <h1 className="font-serif text-5xl text-stone-ink">Treatment Not Found</h1>
          <p className="mt-4 text-sm text-stone-muted">
            The treatment page you requested could not be found. Explore our full menu of spa
            services in Ballari below.
          </p>
          <div className="mt-8">
            <Link to="/services" className="btn-gold">
              View All Services
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const related = spaServices.filter((s) => s.slug !== service.slug).slice(0, 3);
  const serviceMessage = `Hello Kalyani Spa, I would like to know more about ${service.name} and booking availability.`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      description: service.overview,
      serviceType: service.category,
      areaServed: {
        '@type': 'City',
        name: siteConfig.location.city,
      },
      provider: {
        '@type': 'DaySpa',
        name: siteConfig.officialName,
        telephone: siteConfig.contact.phoneHref,
        address: {
          '@type': 'PostalAddress',
          streetAddress: siteConfig.location.schemaStreetAddress,
          addressLocality: siteConfig.location.city,
          addressRegion: siteConfig.location.state,
          postalCode: siteConfig.location.postalCode,
          addressCountry: siteConfig.location.countryCode,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: siteConfig.location.geo.latitude,
          longitude: siteConfig.location.geo.longitude,
        },
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.siteUrl}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Spa Services',
          item: `${siteConfig.siteUrl}/services`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: service.name,
          item: `${siteConfig.siteUrl}/services/${service.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <Seo
        title={service.seoTitle}
        description={service.seoDescription}
        canonicalPath={`/services/${service.slug}`}
        ogImage={service.image}
        structuredData={structuredData}
      />

      <section className="bg-ivory py-12 lg:py-20">
        <div className="container-luxury">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-stone-muted"
          >
            <Link to="/" className="transition hover:text-champagne-700">
              Home
            </Link>
            <span>/</span>
            <Link to="/services" className="transition hover:text-champagne-700">
              Spa Services
            </Link>
            <span>/</span>
            <span className="text-stone-ink">{service.name}</span>
          </nav>

          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-champagne-200 bg-white shadow-luxury">
                <div className="aspect-[4/3]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="eyebrow">{service.category}</p>
              <h1 className="mt-4 font-serif text-4xl font-light leading-tight text-stone-ink sm:text-5xl">
                {service.name}
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-stone-body sm:text-[15px]">
                {service.overview}
              </p>

              <div className="mt-7 rounded-2xl border border-champagne-200 bg-white p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-700">
                      Pricing &amp; Duration
                    </p>
                    <p className="mt-1 text-sm text-stone-ink">
                      {service.priceNote || service.durationNote
                        ? [service.durationNote, service.priceNote].filter(Boolean).join(' · ')
                        : 'Shared upon enquiry'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-700">
                      Location
                    </p>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-stone-ink">
                      <MapPin className="h-3.5 w-3.5 text-champagne-600" aria-hidden="true" />
                      {siteConfig.location.short}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <WhatsAppButton label="WhatsApp Enquiry" message={serviceMessage} size="lg" />
                <CallButton label="Call Now" size="lg" variant="gold" />
                <Link to="/services" className="btn-ivory-outline">
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-line/70 bg-white py-16 lg:py-24">
        <div className="container-luxury grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl border border-champagne-200/80 bg-ivory p-7">
            <h2 className="font-serif text-3xl text-stone-ink">Key Benefits</h2>
            <ul className="mt-5 space-y-3">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-stone-body">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne-600" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-champagne-200/80 bg-ivory p-7">
            <h2 className="font-serif text-3xl text-stone-ink">What to Expect</h2>
            <ol className="mt-5 space-y-3.5">
              {service.experienceSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-stone-body">
                  <span className="font-serif text-lg leading-none text-champagne-600">
                    0{i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-champagne-200/80 bg-ivory p-7">
            <h2 className="font-serif text-3xl text-stone-ink">Ideal For</h2>
            <ul className="mt-5 space-y-3">
              {service.idealFor.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-stone-body">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-champagne-500"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-ivory-warm py-16 lg:py-24">
        <div className="container-luxury">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Explore Further</p>
              <h2 className="mt-3 font-serif text-4xl text-stone-ink">Other Spa Treatments</h2>
            </div>
            <Link to="/services" className="btn-ghost-link">
              View All Services
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ServiceCard key={item.slug} service={item} />
            ))}
          </div>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
