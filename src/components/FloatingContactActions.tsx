import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { WhatsAppButton, CallButton } from './ContactButtons';
import { siteConfig } from '../config/siteConfig';

/**
 * Desktop (md+): Fixed floating Call Now & official green WhatsApp buttons at bottom-right.
 * Mobile (<md): Fixed side-by-side large tap-target bottom action bar paired with bottom padding.
 */
export function FloatingContactActions() {
  const whatsappUrl = siteConfig.buildWhatsAppUrl();
  const phoneUrl = siteConfig.buildPhoneUrl();

  return (
    <>
      <div
        className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex"
        aria-label="Quick contact actions"
      >
        <a
          href={phoneUrl}
          aria-label={`Call Kalyani Spa at ${siteConfig.contact.phoneDisplay}`}
          className="group inline-flex items-center gap-2.5 rounded-full border border-champagne-300 bg-white/95 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-700 shadow-luxury backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-champagne-500 hover:bg-champagne-500 hover:text-white"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Kalyani Spa on WhatsApp"
          className="group inline-flex h-14 items-center gap-2.5 rounded-full bg-[#25D366] px-5 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1EBE5B] hover:shadow-[0_16px_32px_-6px_rgba(37,211,102,0.6)]"
        >
          <WhatsAppIcon className="h-6 w-6 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>

      <nav
        aria-label="Mobile quick contact bar"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-champagne-200 bg-ivory/95 px-3 py-2.5 shadow-[0_-10px_30px_-10px_rgba(36,33,29,0.12)] backdrop-blur-md md:hidden"
        style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <CallButton label="Call Now" size="bar" variant="gold" fullWidth />
          <WhatsAppButton label="WhatsApp" size="bar" fullWidth />
        </div>
      </nav>
    </>
  );
}
