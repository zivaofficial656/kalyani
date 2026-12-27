import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, HeartHandshake, Sparkles } from 'lucide-react';
import { Seo } from '../components/Seo';
import { BookingCta } from '../components/BookingCta';
import { LocationSection } from '../components/LocationSection';
import { siteConfig } from '../config/siteConfig';

const values = [
  {
    icon: Leaf,
    title: 'Calm by Design',
    description:
      'Every room balances soft tones, warm lighting, and quiet comfort so you can unwind naturally from the first minute.',
  },
  {
    icon: ShieldCheck,
    title: 'Cleanliness & Care',
    description:
      'Freshly prepared rooms, clean linens, and respectful etiquette ensure every visitor feels safe, comfortable, and valued.',
  },
  {
    icon: HeartHandshake,
    title: 'Guest-First Listening',
    description:
      'From massage pressure to aroma intensity and room comfort, we listen closely so each appointment matches what your body needs.',
  },
  {
    icon: Sparkles,
    title: 'Unhurried Experience',
    description:
      'We believe restorative wellness should never feel rushed. Pause, breathe, and leave feeling calm and genuinely refreshed.',
  },
];

export function AboutPage() {
  return (
    <>
      <Seo
        title="About Kalyani Spa Ballari | Luxury Wellness Centre in Ballari, Karnataka"
        description="Learn about Kalyani Spa Massage Centre on Infantry Road, Ballari, Karnataka — our calm philosophy, hygiene standards, and commitment to restorative spa and massage care."
        canonicalPath="/about"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Kalyani Spa',
          url: `${siteConfig.siteUrl}/about`,
        }}
      />

      {/* Page Hero with Official Kalyani Spa Lotus Logo */}
      <section className="border-b border-stone-line/70 bg-ivory py-16 lg:py-24">
        <div className="container-luxury">
          <div className="mx-auto max-w-3xl text-center">
            <img
              src={siteConfig.logoSrc}
              alt={siteConfig.logoAlt}
              className="mx-auto mb-6 h-24 w-auto object-contain mix-blend-multiply sm:h-28"
            />
            <p className="eyebrow justify-center after:inline-block after:h-px after:w-6 after:bg-champagne-400">
              About Kalyani Spa
            </p>
            <h1 className="mt-5 font-serif text-5xl font-light leading-tight text-stone-ink sm:text-6xl">
              Serenity, grace, and <em className="text-champagne-600">thoughtful</em> hospitality
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-muted sm:text-base">
              Serving {siteConfig.location.formatted}, Kalyani Spa was created as a calm retreat for
              restorative bodywork, skincare, and quiet self-care.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Story */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-champagne-200 bg-ivory-warm shadow-luxury">
                <div className="aspect-[4/3]">
                  <img
                    src="/images/relaxing-spa-bed-swan-towel-ballari.webp"
                    alt="Sculpted white swan towel resting on treatment bed in warm light at Kalyani Spa Ballari"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="eyebrow">Our Philosophy</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl">
                Meaningful rest in <em className="text-champagne-600">Ballari</em>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-stone-body sm:text-[15px]">
                The name <em>Kalyani</em> reflects grace, auspiciousness, and quiet well-being. We
                bring that spirit into every detail of our wellness centre in Ballari, Karnataka —
                from our calm arrival welcome to the unhurried pace of each treatment.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone-muted sm:text-[15px]">
                Kalyani Spa welcomes guests seeking full body massage, aromatherapy, deep tissue
                relief, gentle body scrubs, facial care, foot spa relaxation, and peaceful twin
                couple sessions inside thoughtfully prepared private rooms.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/services" className="btn-gold">
                  Explore Treatments
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/gallery" className="btn-ivory-outline">
                  View Sanctuary Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-y border-stone-line/70 bg-ivory-warm py-20 lg:py-24">
        <div className="container-luxury">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow justify-center after:inline-block after:h-px after:w-6 after:bg-champagne-400">
              Our Standards
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl">
              What shapes every <em className="text-champagne-600">visit</em>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <article
                  key={val.title}
                  className="rounded-2xl border border-champagne-200/80 bg-white p-7 shadow-card"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-champagne-50 text-champagne-600">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-serif text-2xl text-stone-ink">{val.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-stone-muted">
                    {val.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <LocationSection />
      <BookingCta />
    </>
  );
}
