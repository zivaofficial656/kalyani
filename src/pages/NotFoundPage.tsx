import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';

export function NotFoundPage() {
  return (
    <>
      <Seo
        title="Page Not Found | Kalyani Spa Ballari"
        description="The page you requested could not be found. Return to Kalyani Spa Ballari home page."
        canonicalPath="/404"
      />
      <section className="bg-ivory py-28 text-center">
        <div className="container-luxury max-w-lg">
          <p className="eyebrow justify-center after:inline-block after:h-px after:w-6 after:bg-champagne-400">
            404
          </p>
          <h1 className="mt-4 font-serif text-5xl text-stone-ink">Page not found</h1>
          <p className="mt-4 text-sm leading-relaxed text-stone-muted">
            We could not find the page you were looking for. Explore our spa treatments in Ballari or
            return to the Kalyani Spa home page.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn-gold">
              Back to Home
            </Link>
            <Link to="/services" className="btn-ivory-outline">
              Spa Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
