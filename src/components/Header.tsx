import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { SITE_CONFIG } from '../config/siteConfig';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-[#E3DDD0] bg-[#FBF8F2]/95 backdrop-blur-sm'
          : 'border-b border-transparent bg-[#FBF8F2]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-[#1B4D3E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E] sm:text-xl"
        >
          <img
            src={SITE_CONFIG.images.logo}
            alt="Health & Wealth Journey logo"
            className="h-8 w-8 shrink-0 object-contain sm:h-9 sm:w-9"
          />
          <span>{SITE_CONFIG.brandName}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="border-b border-transparent py-1 text-sm font-medium text-[#304039] transition-colors duration-150 hover:border-[#1B4D3E] hover:text-[#1B4D3E] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#book"
            className="hidden min-h-[40px] items-center justify-center rounded-xl bg-[#DDA23B] px-4 py-2 text-sm font-semibold text-[#152922] transition-colors duration-150 hover:bg-[#CA902C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] md:inline-flex"
          >
            Book Consultation
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-[#1B4D3E] transition-colors duration-150 hover:bg-[#F3EEE4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E] md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#E3DDD0] bg-[#FBF8F2] px-4 pb-6 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#E3DDD0]/70 text-base font-medium text-[#152922] transition-colors hover:text-[#1B4D3E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#DDA23B] px-5 py-3 text-base font-semibold text-[#152922] transition-colors hover:bg-[#CA902C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D3E]"
            >
              Book Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
