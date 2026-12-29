import { useEffect, useState } from 'react';
import { ZORBA_CONTACT } from '../data/zorbaData';

interface HeaderProps {
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

function ClocheIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="6.2" r="1.5" />
      <path d="M12 8.2c-4.7 0-8.4 3.4-8.8 7.8h17.6c-.4-4.4-4.1-7.8-8.8-7.8Z" />
      <rect x="2" y="17.2" width="20" height="1.6" rx="0.8" />
    </svg>
  );
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#events', label: 'Events' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({
  isMobileMenuOpen,
  onToggleMobileMenu,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#080707]/90 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-gradient-to-b from-[#080707]/85 via-[#080707]/35 to-transparent border-b border-white/[0.08]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 h-16 md:h-[72px] flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Mobile MENU trigger / Desktop brand wordmark */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden min-h-[44px] inline-flex items-center font-serif text-[14px] tracking-[0.18em] text-[#F5EFE6]/90 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A] px-1"
          >
            {isMobileMenuOpen ? 'CLOSE' : 'MENU'}
          </button>

          <a
            href="#top"
            className="hidden md:inline-block font-serif text-[19px] tracking-[0.24em] text-[#F5EFE6] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
          >
            {ZORBA_CONTACT.shortName}
          </a>
        </div>

        {/* Mobile centered brand wordmark */}
        <a
          href="#top"
          className="md:hidden font-serif text-[16px] tracking-[0.24em] text-[#F5EFE6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
        >
          {ZORBA_CONTACT.shortName}
        </a>

        {/* Zone 2: Desktop smooth-scroll navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-[13px] tracking-[0.06em] text-[#C8BFB6]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#F5EFE6] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-white/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Direct WhatsApp Reserve CTA */}
        <div className="flex items-center shrink-0">
          <a
            href={ZORBA_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 sm:gap-2.5 font-serif text-[14px] md:text-[15px] tracking-[0.18em] text-[#F5EFE6] hover:text-[#F4B465] transition-colors whitespace-nowrap shrink-0 px-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
          >
            <ClocheIcon className="w-[16px] h-[16px] text-[#F5EFE6]" />
            <span>RESERVE</span>
          </a>
        </div>
      </div>
    </header>
  );
}
