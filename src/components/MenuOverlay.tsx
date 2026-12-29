import { useEffect } from 'react';
import { ArrowRight, Instagram, Phone, X } from 'lucide-react';
import { ZORBA_CONTACT } from '../data/zorbaData';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SECTION_LINKS = [
  { id: 'about', label: 'About Zorba' },
  { id: 'events', label: 'Events & Private Hire' },
  { id: 'menu', label: 'Signature Food & Cocktails' },
  { id: 'gallery', label: 'Atmosphere & Gallery' },
  { id: 'contact', label: 'Reservations & Contact' },
];

export default function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleNavigate = (sectionId: string) => {
    onClose();
    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  return (
    <div
      id="mobile-nav-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Zorba Lounge and Restaurant navigation"
      className="fixed inset-0 z-50 flex justify-start bg-black/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[360px] h-full bg-[#0A0908] border-r border-white/[0.1] flex flex-col">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <span className="font-serif text-[18px] tracking-[0.22em] text-[#F5EFE6]">
            {ZORBA_CONTACT.shortName}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-11 h-11 inline-flex items-center justify-center border border-white/[0.14] text-[#E6DDD4] hover:text-white hover:border-white/35 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Section Scroll Links */}
        <nav
          aria-label="Mobile sections"
          className="flex-1 overflow-y-auto px-5 py-6 zorba-scroll"
        >
          <ul className="divide-y divide-white/[0.08]">
            {SECTION_LINKS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className="w-full min-h-[52px] py-3 text-left font-serif text-[23px] font-light tracking-[0.02em] text-[#F5EFE6] hover:text-[#F4B465] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-8 pt-6 border-t border-white/[0.08] space-y-3 text-[13px] font-light text-[#B6ABA2]">
            <p>{ZORBA_CONTACT.address}</p>

            <a
              href={ZORBA_CONTACT.phoneHref}
              className="min-h-[44px] inline-flex items-center gap-2.5 text-[#F5EFE6] hover:text-[#F4B465] transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#E85D1A]" aria-hidden="true" />
              <span>{ZORBA_CONTACT.phoneDisplay}</span>
            </a>

            <div>
              <a
                href={ZORBA_CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2.5 text-[#F5EFE6] hover:text-[#F4B465] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#E85D1A]" aria-hidden="true" />
                <span>{ZORBA_CONTACT.instagramHandle}</span>
              </a>
            </div>
          </div>
        </nav>

        {/* Bottom Direct WhatsApp Booking / Menu CTA */}
        <div className="px-5 py-5 border-t border-white/[0.08] bg-[#0D0A09]">
          <a
            href={ZORBA_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="group min-h-[46px] w-full inline-flex items-center justify-between gap-3 text-[#F5EFE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
          >
            <span className="font-serif text-[15px] tracking-[0.16em] uppercase whitespace-nowrap group-hover:text-[#F4B465] transition-colors">
              RESERVE / MENU VIA WHATSAPP
            </span>
            <span className="w-9 h-9 rounded-full bg-white text-[#080707] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-1">
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
