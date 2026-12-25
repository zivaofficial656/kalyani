import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GalleryPhoto } from '../data/gallery';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

export function Lightbox({ photos, currentIndex, onClose, onChange }: LightboxProps) {
  const isOpen = currentIndex !== null && Boolean(photos[currentIndex]);

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChange((currentIndex - 1 + photos.length) % photos.length);
      if (e.key === 'ArrowRight') onChange((currentIndex + 1) % photos.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, currentIndex, photos.length, onClose, onChange]);

  if (!isOpen || currentIndex === null) return null;

  const photo = photos[currentIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ivory/95 p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image preview"
        className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne-300 bg-white text-stone-ink shadow-card transition hover:border-champagne-500 hover:text-champagne-700 sm:right-8 sm:top-8"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onChange((currentIndex - 1 + photos.length) % photos.length);
        }}
        aria-label="Previous photo"
        className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne-300 bg-white text-stone-ink shadow-card transition hover:border-champagne-500 sm:left-8"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <figure
        className="flex max-h-[85vh] max-w-4xl flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          className="max-h-[72vh] w-auto rounded-2xl border border-stone-line object-contain shadow-luxury"
        />
        <figcaption className="text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne-700">
            {photo.category} · {currentIndex + 1} / {photos.length}
          </span>
          <p className="mt-1 font-serif text-2xl text-stone-ink">{photo.title}</p>
        </figcaption>
      </figure>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onChange((currentIndex + 1) % photos.length);
        }}
        aria-label="Next photo"
        className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-champagne-300 bg-white text-stone-ink shadow-card transition hover:border-champagne-500 sm:right-8"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
