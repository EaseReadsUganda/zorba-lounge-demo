import { ZORBA_CONTACT } from '../data/zorbaData';

function ZorbaAsterisk({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="butt">
        <line x1="18" y1="3" x2="18" y2="33" />
        <line x1="3" y1="18" x2="33" y2="18" />
        <line x1="7.4" y1="7.4" x2="28.6" y2="28.6" />
        <line x1="28.6" y1="7.4" x2="7.4" y2="28.6" />
      </g>
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-[#080707] border-t border-white/[0.08] py-14 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand & Address */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="inline-block font-serif text-[20px] tracking-[0.22em] text-[#F5EFE6]"
            >
              {ZORBA_CONTACT.shortName}
            </a>
            <p className="text-[13px] font-light text-[#9E968E] leading-relaxed max-w-sm">
              {ZORBA_CONTACT.businessName} · {ZORBA_CONTACT.address}
            </p>
          </div>

          {/* Direct Contact Links */}
          <div className="md:col-span-4 space-y-2 text-[13px] font-light text-[#B6ABA2]">
            <p className="font-serif text-[15px] tracking-[0.14em] uppercase text-[#F5EFE6] mb-2.5">
              Connect
            </p>
            <p>
              <a
                href={ZORBA_CONTACT.phoneHref}
                className="hover:text-[#F5EFE6] transition-colors tabular-nums"
              >
                {ZORBA_CONTACT.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={ZORBA_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5EFE6] transition-colors"
              >
                Reservations on WhatsApp
              </a>
            </p>
            <p>
              <a
                href={ZORBA_CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F5EFE6] transition-colors"
              >
                Instagram {ZORBA_CONTACT.instagramHandle}
              </a>
            </p>
          </div>

          {/* Navigation + Signature Bottom-Right Asterisk Mark */}
          <div className="md:col-span-3 flex flex-col md:items-end justify-between gap-6">
            <div className="flex flex-wrap md:justify-end gap-x-5 gap-y-2 text-[13px] text-[#C8BFB6]">
              <a href="#about" className="hover:text-[#F5EFE6] transition-colors">
                About
              </a>
              <a href="#events" className="hover:text-[#F5EFE6] transition-colors">
                Events
              </a>
              <a href="#menu" className="hover:text-[#F5EFE6] transition-colors">
                Menu
              </a>
              <a href="#gallery" className="hover:text-[#F5EFE6] transition-colors">
                Gallery
              </a>
              <a href="#contact" className="hover:text-[#F5EFE6] transition-colors">
                Contact
              </a>
            </div>

            <div className="flex items-center gap-4 text-[#7D746C]">
              <span className="text-[12px] tracking-[0.04em]">
                Demo concept by Logicstac Studio
              </span>
              <ZorbaAsterisk className="w-7 h-7 text-white/35 shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
