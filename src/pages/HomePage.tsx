import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, HeartHandshake, MapPin } from 'lucide-react';
import { Seo } from '../components/Seo';
import { ServiceCard } from '../components/ServiceCard';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { LocationSection } from '../components/LocationSection';
import { BookingCta } from '../components/BookingCta';
import { WhatsAppButton, CallButton } from '../components/ContactButtons';
import { siteConfig } from '../config/siteConfig';
import { getPopularServices } from '../data/services';
import { galleryPhotos } from '../data/gallery';

const whyChooseItems = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Serene Sanctuary Suites',
    description:
      'Calm arched rooms, warm lighting, and thoughtfully maintained private suites designed so you relax the moment you arrive.',
  },
  {
    number: '02',
    icon: ShieldCheck,
    title: 'Hygiene & Freshness',
    description:
      'Careful room preparation, fresh linens for every guest, and respectful hospitality across every treatment space.',
  },
  {
    number: '03',
    icon: HeartHandshake,
    title: 'Personalized Sessions',
    description:
      'Every body massage, facial, and wellness ritual is adapted to your preferred pressure, aroma comfort, and relaxation needs.',
  },
  {
    number: '04',
    icon: MapPin,
        title: 'Serving Ballari, Karnataka',
    description:
      'Conveniently located on Infantry Road in Indira Nagar, Ballari — easy to reach with direct Call and WhatsApp booking.',
  },
];

export function HomePage() {
  const popularServices = getPopularServices();
  const previewGallery = galleryPhotos.slice(0, 4);

  const homeStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Kalyani Spa',
    url: `${siteConfig.siteUrl}/`,
    description:
      'Luxury spa and wellness centre in Ballari, Karnataka offering body massage, aromatherapy, deep tissue massage, facials, and body scrubs.',
  };

  return (
    <>
      <Seo
        title="Kalyani Spa Ballari — Luxury Spa & Massage Centre in Ballari, Karnataka"
        description="Discover Kalyani Spa Massage Centre on Infantry Road, Ballari — a serene luxury spa and wellness centre for full body massage, aromatherapy, Swedish massage, deep tissue therapy, body scrubs, and facials."
        canonicalPath="/"
        structuredData={homeStructuredData}
      />

      {/* 1. PREMIUM HERO SECTION */}
      <section className="relative overflow-hidden bg-ivory pb-16 pt-10 lg:pb-24 lg:pt-14">
        <div className="container-luxury">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy */}
            <div className="animate-fade-up lg:col-span-6">
              <p className="eyebrow">Luxury Spa in Ballari</p>
              <h1 className="mt-5 font-serif text-5xl font-light leading-[1.05] tracking-tight text-stone-ink sm:text-6xl lg:text-[66px]">
                A serene sanctuary for <em className="text-champagne-600">body</em>, mind &amp;
                renewal.
              </h1>
              <p className="mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-stone-body sm:text-2xl">
                {siteConfig.tagline}
              </p>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone-muted sm:text-[15px]">
                Welcome to <strong>Kalyani Spa</strong>, a thoughtfully designed wellness centre in{' '}
                {siteConfig.location.formatted}, offering restorative body massage, aromatherapy,
                facials, body scrubs, and private couple spa sessions.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <WhatsAppButton label="WhatsApp Booking" size="lg" />
                <CallButton label="Call Now" size="lg" variant="gold" />
                <Link to="/services" className="btn-ivory-outline">
                  Explore Services
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-stone-line pt-6 text-xs tracking-wide text-stone-muted">
                <span>{siteConfig.location.formatted}</span>
                <span className="hidden h-1 w-1 rounded-full bg-champagne-400 sm:inline-block" />
                <a
                  href={siteConfig.buildPhoneUrl()}
                  className="font-medium text-stone-ink transition hover:text-champagne-700"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>
            </div>

            {/* Real Kalyani Spa Hero Photography */}
            <div className="relative lg:col-span-6">
              <div className="relative overflow-hidden rounded-[26px] border border-champagne-200/80 bg-ivory-warm shadow-luxury">
                <div className="aspect-[4/3]">
                  <img
                    src="/images/luxury-spa-interior-ballari.webp"
                    alt="Arched-window twin massage suite with warm wall sconces and robes at Kalyani Spa in Ballari, Karnataka"
                    fetchPriority="high"
                    className="h-full w-full animate-slow-scale object-cover"
                  />
                </div>
              </div>
              <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-champagne-200 bg-white/95 px-5 py-3.5 shadow-card backdrop-blur-sm sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0">
                <span className="h-2.5 w-2.5 rounded-full bg-champagne-400" aria-hidden="true" />
                <div className="leading-tight">
                  <p className="font-serif text-lg text-stone-ink">Kalyani Spa</p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-stone-muted">
                    {siteConfig.location.short}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUSINESS INTRODUCTION */}
      <section className="border-y border-stone-line/70 bg-white py-20 lg:py-24">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-md lg:max-w-none">
                <div className="overflow-hidden rounded-2xl border border-champagne-200/80 bg-ivory-warm shadow-card">
                  <div className="aspect-[4/3]">
                    <img
                      src="/images/rose-petal-wellness-decor-ballari.webp"
                      alt="Two brass urli bowls with fresh rose petals beside greenery and river pebbles at Kalyani Spa Ballari"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="eyebrow">Welcome to Kalyani Spa</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl">
                Ballari’s calm retreat for <em className="text-champagne-600">unhurried</em> wellness
              </h2>
              <p className="mt-5 font-serif text-xl leading-relaxed text-stone-body">
                Created for guests who appreciate peaceful surroundings, attentive hygiene, and
                thoughtful care, Kalyani Spa brings a refined wellness experience to{' '}
                {siteConfig.location.short}.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone-muted sm:text-[15px]">
                Whether you are seeking relief from a demanding week with deep tissue bodywork, a
                classic Swedish or full body massage in Ballari, or a soothing facial ritual, every
                session is paced around your comfort and stillness.
              </p>

              <div className="mt-8 grid gap-6 border-t border-stone-line pt-7 sm:grid-cols-3">
                <div>
                  <h3 className="font-serif text-2xl text-stone-ink">Calm</h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-muted">
                    Warm, peaceful suites designed for rest and quiet ease.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-stone-ink">Clean</h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-muted">
                    Fresh linens and attentive care in every private room.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-stone-ink">Tailored</h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-muted">
                    Pressure and aroma adapted around each guest’s preference.
                  </p>
                </div>
              </div>

              <div className="mt-9">
                <Link to="/about" className="btn-ghost-link">
                  Discover Our Story
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. POPULAR SPA TREATMENTS */}
      <section className="bg-ivory py-20 lg:py-24" aria-labelledby="popular-services-heading">
        <div className="container-luxury">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Popular Spa Treatments</p>
              <h2
                id="popular-services-heading"
                className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl"
              >
                Signature rituals tailored to <em className="text-champagne-600">restore</em>
              </h2>
            </div>
            <Link to="/services" className="btn-ghost-link">
              View All 9 Services
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {popularServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE KALYANI SPA */}
      <section
        className="border-y border-stone-line/70 bg-ivory-warm py-20 lg:py-24"
        aria-labelledby="why-choose-heading"
      >
        <div className="container-luxury">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center after:inline-block after:h-px after:w-6 after:bg-champagne-400">
              Why Choose Us
            </p>
            <h2
              id="why-choose-heading"
              className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl"
            >
              Thoughtful care in every <em className="text-champagne-600">detail</em>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseItems.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.number}
                  className="relative rounded-2xl border border-champagne-200/80 bg-white p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-champagne-400/70"
                >
                  <span className="absolute right-5 top-5 font-serif text-lg text-champagne-400">
                    {item.number}
                  </span>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne-50 text-champagne-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-stone-ink">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-muted">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. SPA AMBIENCE & GALLERY PREVIEW */}
      <section className="bg-white py-20 lg:py-24" aria-labelledby="gallery-preview-heading">
        <div className="container-luxury">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Spa Ambience</p>
              <h2
                id="gallery-preview-heading"
                className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl"
              >
                Inside our peaceful <em className="text-champagne-600">sanctuary</em>
              </h2>
            </div>
            <Link to="/gallery" className="btn-ghost-link">
              View Full Gallery
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {previewGallery.map((photo, index) => (
              <Link
                key={photo.id}
                to="/gallery"
                className={`group relative overflow-hidden rounded-2xl border border-stone-line bg-ivory-warm ${
                  index === 0 ? 'aspect-[16/10] sm:col-span-2' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-ink/60 via-stone-ink/20 to-transparent p-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-100">
                    {photo.category}
                  </p>
                  <p className="mt-0.5 font-serif text-xl text-white">{photo.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER TESTIMONIALS */}
      <TestimonialsSection />

      {/* 7. FIND KALYANI SPA IN BALLARI (Google Maps) */}
      <LocationSection />

      {/* 8. STRONG APPOINTMENT BOOKING CTA */}
      <BookingCta />
    </>
  );
}
