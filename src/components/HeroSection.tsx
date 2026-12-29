import { ArrowRight } from 'lucide-react';
import { HERO_LOUNGE_IMAGE, ZORBA_CONTACT } from '../data/zorbaData';
import NightClockWidget from './NightClockWidget';

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#080707]"
    >
      {/* Full-bleed candlelit lounge background */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src={HERO_LOUNGE_IMAGE}
          alt="Warm candlelit tables and fireplace ambience at Zorba Lounge and Restaurant in Kololo, Kampala"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-[1.03] brightness-[0.68] contrast-[1.06] blur-[1.5px]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(232, 93, 26, 0.14) 0%, rgba(12, 8, 6, 0.62) 62%, rgba(8, 7, 7, 0.94) 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#080707]/90 via-[#080707]/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#080707] via-[#080707]/75 to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 pt-22 sm:pt-28 pb-12 sm:pb-16 flex-1 flex flex-col justify-between gap-10 sm:gap-12">
        {/* Top Row: Location caption + Live Kampala Night Clock Card */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="hidden md:block pt-2 max-w-[300px]">
            <p className="text-[12px] tracking-[0.06em] text-[#B8AEA5] font-light leading-relaxed">
              {ZORBA_CONTACT.businessName} · {ZORBA_CONTACT.address}
            </p>
          </div>
          <div className="w-full md:w-auto flex justify-center md:justify-end">
            <NightClockWidget />
          </div>
        </div>

        {/* Lower Dominant Focal Anchor */}
        <div className="mt-auto flex flex-col items-center text-center pb-3 sm:pb-8 w-full max-w-full">
          <p className="mb-3 sm:mb-4 text-[12px] sm:text-[13px] tracking-[0.14em] uppercase text-[#D8B48A] font-light">
            Zorba Lounge &amp; Restaurant · Kololo
          </p>

          <h1
            className="font-serif font-light text-[#F5EFE6] tracking-[-0.015em] leading-[1.0] text-[clamp(2.55rem,11.5vw,6.5rem)] w-full max-w-4xl break-words"
            style={{ textWrap: 'balance' }}
          >
            No Rush.
            <br />
            Night Is Ours.
          </h1>

          <div className="mt-7 sm:mt-10 flex items-center justify-center">
            <a
              href={ZORBA_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[48px] inline-flex items-center gap-3.5 sm:gap-4 text-[#F5EFE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A] px-2 py-1"
            >
              <span className="font-serif text-[15px] sm:text-[18px] tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-200 group-hover:text-[#F4B465]">
                BOOK A TABLE
              </span>
              <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white text-[#080707] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:scale-[1.04]">
                <ArrowRight className="w-4 h-4 stroke-[1.75]" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
