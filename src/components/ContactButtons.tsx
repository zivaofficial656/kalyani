import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { siteConfig } from '../config/siteConfig';

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  size?: 'sm' | 'md' | 'lg' | 'bar';
  className?: string;
  fullWidth?: boolean;
}

const sizeClasses: Record<NonNullable<WhatsAppButtonProps['size']>, string> = {
  sm: 'px-4 py-2 text-[11px] gap-1.5',
  md: 'px-6 py-3 text-[12px] gap-2',
  lg: 'px-7 py-3.5 text-[12px] gap-2.5',
  bar: 'px-4 py-3.5 text-[13px] gap-2 rounded-xl font-semibold tracking-[0.06em]',
};

/**
 * Official-green WhatsApp CTA opening https://wa.me/918434845905 directly
 * with the pre-filled Kalyani Spa enquiry message.
 */
export function WhatsAppButton({
  label = 'WhatsApp',
  message,
  size = 'md',
  className = '',
  fullWidth = false,
}: WhatsAppButtonProps) {
  const href = siteConfig.buildWhatsAppUrl(message);
  const rounded = size === 'bar' ? '' : 'rounded-full';
  const width = fullWidth ? 'w-full' : '';
  const classes = `inline-flex items-center justify-center ${rounded} ${width} ${sizeClasses[size]} bg-[#25D366] font-medium uppercase tracking-[0.14em] text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1EBE5B] hover:shadow-md focus-visible:outline-[#1EBE5B] ${className}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} Kalyani Spa on WhatsApp`}
      className={classes}
    >
      <WhatsAppIcon className={size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]'} />
      <span>{label}</span>
    </a>
  );
}

interface CallButtonProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg' | 'bar';
  variant?: 'gold' | 'ivory';
  className?: string;
  fullWidth?: boolean;
}

/**
 * Direct Call Now CTA using tel:+918434845905.
 */
export function CallButton({
  label = 'Call Now',
  size = 'md',
  variant = 'gold',
  className = '',
  fullWidth = false,
}: CallButtonProps) {
  const href = siteConfig.buildPhoneUrl();
  const rounded = size === 'bar' ? '' : 'rounded-full';
  const width = fullWidth ? 'w-full' : '';
  const palette =
    variant === 'gold'
      ? 'bg-champagne-500 text-white border border-champagne-500 hover:bg-champagne-600 hover:border-champagne-600 hover:shadow-gold'
      : 'bg-white text-stone-ink border border-champagne-300 hover:border-champagne-500 hover:bg-champagne-50 hover:text-champagne-700';

  const classes = `inline-flex items-center justify-center ${rounded} ${width} ${sizeClasses[size]} ${palette} font-medium uppercase tracking-[0.14em] transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-champagne-500 ${className}`;

  return (
    <a
      href={href}
      aria-label={`Call Kalyani Spa at ${siteConfig.contact.phoneDisplay}`}
      className={classes}
    >
      <Phone className={size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'} aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
