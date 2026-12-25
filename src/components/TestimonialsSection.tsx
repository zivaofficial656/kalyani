import { Link } from 'react-router-dom';
import { MessageSquareQuote, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function TestimonialsSection() {
  const hasTestimonials = siteConfig.testimonials.length > 0;

  return (
    <section className="bg-ivory-warm py-20 lg:py-24" aria-labelledby="testimonials-heading">
      <div className="container-luxury">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow justify-center after:inline-block after:h-px after:w-6 after:bg-champagne-400">
            Guest Voices
          </p>
          <h2
            id="testimonials-heading"
            className="mt-4 font-serif text-4xl leading-tight text-stone-ink sm:text-5xl"
          >
            Reflections from our <em className="text-champagne-600">guests</em>
          </h2>
        </div>

        {hasTestimonials ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {siteConfig.testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-champagne-200/80 bg-white p-8 shadow-card"
              >
                <p className="font-serif text-xl italic leading-relaxed text-stone-ink">
                  “{item.quote}”
                </p>
                <footer className="mt-6 border-t border-stone-line pt-4">
                  <p className="text-sm font-semibold text-stone-ink">{item.guestName}</p>
                  {(item.treatment || item.source) && (
                    <p className="mt-0.5 text-xs text-stone-muted">
                      {[item.treatment, item.source].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-champagne-200 bg-white px-8 py-12 text-center shadow-card">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-champagne-50 text-champagne-600">
              <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="mt-5 font-serif text-2xl text-stone-ink sm:text-3xl">
              Authentic Guest Reviews Only
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-stone-muted">
              We publish only genuine, verified experiences shared by visitors to Kalyani Spa in{' '}
              {siteConfig.location.short}. Visit us and share how your session felt.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              {siteConfig.googleReviewUrl ? (
                <a
                  href={siteConfig.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Read &amp; Leave Google Reviews
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <Link to="/contact#enquiry-form" className="btn-ivory-outline">
                  Share Feedback or Enquire
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
