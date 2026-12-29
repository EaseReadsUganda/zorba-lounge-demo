import { ArrowRight } from 'lucide-react';
import {
  EVENT_OFFERINGS,
  EVENTS_PORTRAIT_IMAGE,
  ZORBA_CONTACT,
} from '../data/zorbaData';

interface EmberRoomSectionProps {
  selectedEventId: string;
  onSelectEvent: (eventId: string) => void;
}

export default function EmberRoomSection({
  selectedEventId,
  onSelectEvent,
}: EmberRoomSectionProps) {
  const activeOffering =
    EVENT_OFFERINGS.find((item) => item.id === selectedEventId) ??
    EVENT_OFFERINGS[0];

  return (
    <section
      id="events"
      className="relative w-full bg-[#080707] py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-stretch">
          {/* Left Vertical Interactive Events Rail */}
          <div className="lg:col-span-3 flex flex-col justify-center relative z-20 lg:pr-6 min-w-0">
            {/* Mobile horizontal scrollable tabs */}
            <div
              role="tablist"
              aria-label="Zorba events and private hire"
              className="flex lg:hidden items-center gap-2 overflow-x-auto pb-2 zorba-scroll max-w-full"
            >
              {EVENT_OFFERINGS.map((offering) => {
                const isActive = offering.id === activeOffering.id;
                return (
                  <button
                    key={offering.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectEvent(offering.id)}
                    className={`min-h-[44px] px-3.5 py-2 font-serif text-[16px] tracking-[0.02em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A] ${
                      isActive
                        ? 'border-[#E85D1A]/70 bg-[#1A110C] text-[#F5EFE6]'
                        : 'border-white/[0.1] bg-transparent text-[#9E968E] hover:text-[#F5EFE6]'
                    }`}
                  >
                    {offering.name}
                  </button>
                );
              })}
            </div>

            {/* Desktop vertical hairline rail with hollow circle nodes */}
            <div
              role="tablist"
              aria-label="Zorba events and private hire"
              aria-orientation="vertical"
              className="hidden lg:block relative py-8"
            >
              <span
                aria-hidden="true"
                className="absolute left-[4px] top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.15] to-transparent"
              />

              <ul className="space-y-6">
                {EVENT_OFFERINGS.map((offering) => {
                  const isActive = offering.id === activeOffering.id;
                  return (
                    <li key={offering.id}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onSelectEvent(offering.id)}
                        className="group relative w-full text-left flex items-center gap-5 py-1.5 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
                      >
                        <span
                          aria-hidden="true"
                          className={`relative z-10 w-[9px] h-[9px] rounded-full border transition-all duration-200 shrink-0 ${
                            isActive
                              ? 'border-[#E85D1A] bg-[#080707] shadow-[0_0_10px_rgba(232,93,26,0.75)] scale-110'
                              : 'border-white/45 bg-[#080707] group-hover:border-white/85'
                          }`}
                        />
                        <span
                          className={`font-serif text-[19px] tracking-[0.02em] transition-colors duration-200 whitespace-nowrap ${
                            isActive
                              ? 'text-[#F5EFE6]'
                              : 'text-[#B4ABA2]/80 group-hover:text-[#F5EFE6]'
                          }`}
                        >
                          {offering.name}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Center-Right Editorial Portrait Canvas + Headline + Event Copy */}
          <div className="lg:col-span-9 relative min-h-[500px] sm:min-h-[600px] lg:min-h-[680px] flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 pointer-events-none select-none">
              <img
                src={EVENTS_PORTRAIT_IMAGE}
                alt="Warm candlelit after-hours atmosphere at Zorba Lounge and Restaurant in Kololo"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-[42%_center] sm:object-center brightness-[0.88] contrast-[1.06]"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080707] via-[#080707]/25 to-[#080707]/65" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080707] via-transparent to-[#080707]/55" />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 64% 64% at 46% 52%, rgba(232, 93, 26, 0.08) 0%, rgba(8, 7, 7, 0.52) 78%, rgba(8, 7, 7, 0.92) 100%)',
                }}
              />
            </div>

            {/* Top-Right Monumental Serif Headline */}
            <div className="relative z-10 flex justify-end pt-4 sm:pt-8 lg:pt-10 px-4 sm:px-8 lg:px-10">
              <h2 className="font-serif font-light text-right text-[#F5EFE6] tracking-[-0.02em] leading-[0.94] text-[clamp(2.55rem,10vw,5.6rem)] select-none">
                <span className="block">Events &amp;</span>
                <span className="block mt-1">
                  After-H<span>o</span>
                  <span className="-ml-[0.04em]">u</span>rs
                </span>
              </h2>
            </div>

            {/* Lower-Right Event Copy & WhatsApp Inquiry CTA */}
            <div className="relative z-10 mt-auto flex justify-end px-4 sm:px-8 lg:px-10 pb-6 sm:pb-10">
              <div className="w-full max-w-[360px] bg-[#080707]/65 sm:bg-transparent backdrop-blur-[2px] sm:backdrop-blur-none p-4 sm:p-0">
                <p className="text-[12px] tracking-[0.06em] text-[#D8B48A] font-light mb-2.5">
                  <span>{activeOffering.atmosphere}</span>
                  <span aria-hidden="true" className="mx-2 text-white/30">
                    ·
                  </span>
                  <span>{activeOffering.format}</span>
                </p>

                <p className="text-[14px] sm:text-[15px] leading-[1.68] font-light text-[#E4DCD3]">
                  {activeOffering.description}
                </p>

                <div className="mt-7 flex items-center justify-start sm:justify-end">
                  <a
                    href={ZORBA_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group min-h-[44px] inline-flex items-center gap-3.5 text-[#F5EFE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
                  >
                    <span className="font-serif text-[14px] sm:text-[15px] tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-200 group-hover:text-[#F4B465]">
                      BOOK AN EVENT
                    </span>
                    <span className="w-9 h-9 rounded-full bg-white text-[#080707] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1">
                      <ArrowRight className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
