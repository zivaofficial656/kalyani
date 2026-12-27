import { useState } from 'react';
import { Seo } from '../components/Seo';
import { ServiceCard } from '../components/ServiceCard';
import { BookingCta } from '../components/BookingCta';
import { spaServices, type SpaService } from '../data/services';
import { siteConfig } from '../config/siteConfig';

const categories: Array<'All' | SpaService['category']> = [
  'All',
  'Massage Therapy',
  'Skin & Body',
  'Holistic & Couples',
];

export function ServicesPage() {
  const [selected, setSelected] = useState<'All' | SpaService['category']>('All');

  const filtered =
    selected === 'All'
      ? spaServices
      : spaServices.filter((service) => service.category === selected);

  return (
    <>
      <Seo
        title="Spa Services & Massage Treatments in Ballari | Kalyani Spa"
        description="Explore full body massage, aromatherapy, Swedish massage, deep tissue massage, Thai & foot spa, body scrub, facial treatment, couple spa, and relaxation therapy at Kalyani Spa Massage Centre in Ballari, Karnataka."
        canonicalPath="/services"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Kalyani Spa Services in Ballari',
          itemListElement: spaServices.map((service, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: service.name,
            url: `${siteConfig.siteUrl}/services/${service.slug}`,
          })),
        }}
      />

      <section className="border-b border-stone-line/70 bg-ivory py-16 lg:py-24">
        <div className="container-luxury">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center after:inline-block after:h-px after:w-6 after:bg-champagne-400">
              Spa Services in Ballari
            </p>
            <h1 className="mt-5 font-serif text-5xl font-light leading-tight text-stone-ink sm:text-6xl">
              Curated <em className="text-champagne-600">wellness</em> &amp; massage treatments
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-muted sm:text-base">
              Select any treatment below to explore its benefits, experience flow, and enquiry
              options. Session durations and pricing are shared directly on Call or WhatsApp.
            </p>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Filter spa treatments by category"
          >
            {categories.map((cat) => {
              const active = selected === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(cat)}
                  className={`rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all ${
                    active
                      ? 'bg-champagne-500 text-white shadow-gold'
                      : 'border border-champagne-200 bg-white text-stone-body hover:border-champagne-400 hover:text-champagne-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-luxury">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>

          <p className="mx-auto mt-12 max-w-2xl text-center text-xs leading-relaxed text-stone-muted">
            Looking for a tailored combination of massage, body scrub, or facial care? Call or
            message Kalyani Spa on WhatsApp and our team in Ballari will gladly assist you.
          </p>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
