import { useState } from 'react';
import { Seo } from '../components/Seo';
import { Lightbox } from '../components/Lightbox';
import { BookingCta } from '../components/BookingCta';
import { galleryPhotos, type GalleryPhoto } from '../data/gallery';
import { siteConfig } from '../config/siteConfig';

const filters: Array<'All' | GalleryPhoto['category']> = ['All', 'Interiors', 'Treatments', 'Details'];

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | GalleryPhoto['category']>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visiblePhotos =
    activeFilter === 'All'
      ? galleryPhotos
      : galleryPhotos.filter((photo) => photo.category === activeFilter);

  return (
    <>
      <Seo
        title="Gallery & Spa Interiors | Kalyani Spa Ballari, Karnataka"
        description="Explore real photos of private massage rooms, twin suites, Jacuzzi bath rooms, foot spa chairs, and calm interiors at Kalyani Spa Massage Centre in Ballari, Karnataka."
        canonicalPath="/gallery"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'ImageGallery',
          name: 'Kalyani Spa Ballari Gallery',
          url: `${siteConfig.siteUrl}/gallery`,
        }}
      />

      <section className="border-b border-stone-line/70 bg-ivory py-16 lg:py-24">
        <div className="container-luxury">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow justify-center after:inline-block after:h-px after:w-6 after:bg-champagne-400">
              Visual Sanctuary
            </p>
            <h1 className="mt-5 font-serif text-5xl font-light leading-tight text-stone-ink sm:text-6xl">
              Real interiors &amp; <em className="text-champagne-600">wellness</em> spaces
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone-muted sm:text-base">
              Take a closer look at our massage suites, hydrotherapy rooms, foot-spa chairs, and
              calm details at Kalyani Spa in {siteConfig.location.short}. Select any photo to view
              larger.
            </p>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
            role="tablist"
            aria-label="Filter gallery images"
          >
            {filters.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(filter);
                    setLightboxIdx(null);
                  }}
                  className={`rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all ${
                    active
                      ? 'bg-champagne-500 text-white shadow-gold'
                      : 'border border-champagne-200 bg-white text-stone-body hover:border-champagne-400 hover:text-champagne-700'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="container-luxury">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePhotos.map((photo, index) => (
              <figure
                key={photo.id}
                onClick={() => setLightboxIdx(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setLightboxIdx(index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Open image: ${photo.title}`}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-stone-line bg-ivory-warm shadow-card transition-all duration-500 hover:border-champagne-300 hover:shadow-luxury"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-5 py-4">
                  <span className="font-serif text-xl text-stone-ink">{photo.title}</span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-600">
                    {photo.category}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        photos={visiblePhotos}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChange={(idx) => setLightboxIdx(idx)}
      />

      <BookingCta />
    </>
  );
}
