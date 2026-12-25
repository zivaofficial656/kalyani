import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { WhatsAppButton, CallButton } from './ContactButtons';
import { siteConfig } from '../config/siteConfig';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Spa Services', to: '/services' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-stone-line/80 bg-ivory/95 py-2 shadow-sm backdrop-blur-md'
          : 'border-b border-transparent bg-ivory/90 py-2.5 backdrop-blur-sm'
      }`}
    >
      <div className="container-luxury flex items-center justify-between gap-4">
        <BrandMark compact />

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[12px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? 'text-champagne-700 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:bg-champagne-500'
                    : 'text-stone-body hover:text-champagne-700'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <CallButton label="Call Now" size="sm" variant="ivory" />
          <WhatsAppButton label="WhatsApp" size="sm" />
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne-300/80 bg-white/80 text-stone-ink transition hover:border-champagne-500 lg:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Luminous Ivory Mobile Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-x-0 bottom-0 top-[68px] z-40 flex flex-col justify-between overflow-y-auto bg-ivory px-6 py-8 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col items-center">
            <img
              src={siteConfig.logoSrc}
              alt={siteConfig.logoAlt}
              className="mb-6 h-20 w-auto object-contain mix-blend-multiply"
            />
            <nav className="flex w-full flex-col gap-1" aria-label="Mobile links">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `border-b border-stone-line/70 py-3.5 text-center font-serif text-2xl transition-colors ${
                      isActive ? 'text-champagne-700' : 'text-stone-ink hover:text-champagne-600'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="mt-8 space-y-4 border-t border-stone-line pt-6">
            <div className="grid grid-cols-2 gap-2.5">
              <CallButton label="Call Now" size="bar" variant="gold" fullWidth />
              <WhatsAppButton label="WhatsApp" size="bar" fullWidth />
            </div>
            <p className="text-center text-xs leading-relaxed text-stone-muted">
              {siteConfig.location.formatted} · {siteConfig.contact.phoneDisplay}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
