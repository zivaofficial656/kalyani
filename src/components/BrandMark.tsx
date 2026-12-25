import { Link } from 'react-router-dom';
import { siteConfig } from '../config/siteConfig';

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

/**
 * Displays the official Kalyani Spa Lotus Logo PNG with preserved aspect ratio.
 * Uses `mix-blend-multiply` so the logo's crisp white ground melts seamlessly
 * into ivory and cream surfaces with zero distortion or cropping.
 */
export function BrandMark({ compact = false, className = '' }: BrandMarkProps) {
  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 items-center focus-visible:outline-champagne-500 ${className}`}
      aria-label={`${siteConfig.businessName} — ${siteConfig.location.city} Home`}
    >
      <img
        src={siteConfig.logoSrc}
        alt={siteConfig.logoAlt}
        className={`${
          compact ? 'h-11 w-auto sm:h-12' : 'h-12 w-auto sm:h-14'
        } object-contain mix-blend-multiply transition-transform duration-300 hover:scale-[1.03]`}
      />
    </Link>
  );
}
