import { useState } from 'react';
import { ArrowRight, Lock, Unlock } from 'lucide-react';
import {
  COCKTAIL_HIGHLIGHTS,
  SIGNATURE_ITEMS,
  ZORBA_CONTACT,
  type SignatureItem,
} from '../data/zorbaData';

interface TonightsSpecialSectionProps {
  onSelectDish: (dish: SignatureItem) => void;
}

export default function TonightsSpecialSection({
  onSelectDish,
}: TonightsSpecialSectionProps) {
  const [afterHoursRevealed, setAfterHoursRevealed] = useState(false);

  const handleCardClick = (item: SignatureItem) => {
    if (item.isAfterHours && !afterHoursRevealed) {
      setAfterHoursRevealed(true);
      return;
    }
    onSelectDish(item);
  };

  return (
    <section
      id="menu"
      className="relative w-full bg-[#080707] pt-14 sm:pt-22 pb-20 sm:pb-28"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Split Header: Staggered Ember-Gradient Headline + Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-6 min-w-0">
            <h2 className="font-serif font-light tracking-[-0.02em] leading-[0.95] text-[clamp(2.65rem,11vw,5.25rem)]">
              <span className="block text-ember-gradient">Signature</span>
              <span className="block pl-6 sm:pl-16 lg:pl-24 text-ember-gradient">
                Plates &amp; Pours
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:col-start-7 pb-1">
            <p className="text-[14px] sm:text-[15px] leading-[1.7] font-light text-[#A39A92] max-w-[400px]">
              Signature food and handcrafted cocktails designed to set the pace of
              the evening — from unhurried dinner tables to late-night lounge pours.
            </p>
          </div>
        </div>

        {/* 4-Column Tall Obsidian Editorial Cards (NO prices) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SIGNATURE_ITEMS.map((item) => {
            const isVeiled = Boolean(item.isAfterHours && !afterHoursRevealed);

            return (
              <article
                key={item.id}
                className="group relative aspect-[3/4] w-full bg-[#0A0909] border border-white/[0.08] hover:border-white/[0.22] transition-colors duration-200 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => handleCardClick(item)}
                  aria-label={
                    isVeiled
                      ? `${item.name} — tap to reveal late-night selection`
                      : `View details for ${item.name}`
                  }
                  className="relative w-full h-full flex flex-col justify-between text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
                >
                  {/* Underlying chiaroscuro photograph */}
                  <div className="absolute inset-0 overflow-hidden bg-[#090808]">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className={`w-full h-full object-cover object-center transition-all duration-500 ease-out ${
                        isVeiled
                          ? 'opacity-0 scale-105'
                          : 'opacity-45 group-hover:opacity-85 group-hover:scale-[1.04] brightness-[0.88]'
                      }`}
                    />
                    <div
                      className="absolute inset-0 transition-opacity duration-300"
                      style={{
                        background:
                          'radial-gradient(ellipse 70% 62% at 50% 45%, rgba(10, 9, 9, 0.1) 0%, rgba(9, 8, 8, 0.72) 72%, rgba(9, 8, 8, 0.96) 100%)',
                      }}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090808] via-[#090808]/85 to-transparent" />
                  </div>

                  {/* Fluted Glowing Amber Curtain for After-Hours Card */}
                  {item.isAfterHours && (
                    <div
                      aria-hidden={!isVeiled}
                      className={`absolute inset-0 transition-all duration-500 ease-out pointer-events-none ${
                        isVeiled ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
                      }`}
                    >
                      <div className="absolute inset-0 bg-[#090808]" />
                      <div className="absolute inset-x-3 inset-y-8 fluted-ember-curtain opacity-95" />
                      <div className="absolute inset-x-3 inset-y-8 fluted-glass-slats mix-blend-multiply opacity-95" />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(ellipse 52% 48% at 50% 50%, transparent 18%, rgba(9, 8, 8, 0.72) 72%, #090808 98%)',
                        }}
                      />
                    </div>
                  )}

                  {/* Top Row: Category Label or After-Hours Lock Cue */}
                  <div className="relative z-10 w-full px-5 pt-5 flex items-center justify-center min-h-[36px]">
                    {item.isAfterHours ? (
                      <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.04em] text-[#DDD5CC] font-light">
                        {isVeiled ? (
                          <>
                            <Lock className="w-3 h-3 text-[#F5EFE6]" aria-hidden="true" />
                            <span>{item.veilLabel}</span>
                          </>
                        ) : (
                          <>
                            <Unlock className="w-3 h-3 text-[#F4B465]" aria-hidden="true" />
                            <span className="text-[#F4B465]">After-hours unveiled</span>
                          </>
                        )}
                      </span>
                    ) : (
                      <span className="text-[11px] tracking-[0.06em] text-[#A89E96] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        {item.category}
                      </span>
                    )}
                  </div>

                  {/* Bottom Centered Title */}
                  <div className="relative z-10 w-full px-5 pb-6 text-center">
                    <h3 className="font-serif text-[19px] sm:text-[20px] font-normal tracking-[0.02em] text-[#F5EFE6] transition-colors duration-200 group-hover:text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-[11px] tracking-[0.04em] text-[#A89E96] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      {isVeiled ? 'Tap to preview' : 'View details'}
                    </p>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Clean Cocktails & Lounge Pours Hairline Strip (generic descriptions, zero prices) */}
        <div className="mt-12 pt-10 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-8">
          {COCKTAIL_HIGHLIGHTS.map((pour) => (
            <div key={pour.name} className="space-y-2">
              <h3 className="font-serif text-[21px] font-light text-[#F5EFE6] tracking-[0.01em]">
                {pour.name}
              </h3>
              <p className="text-[13px] sm:text-[14px] leading-[1.68] font-light text-[#A39A92]">
                {pour.note}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Centered WhatsApp Full Menu CTA */}
        <div className="mt-14 sm:mt-16 flex justify-center">
          <a
            href={ZORBA_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-h-[44px] inline-flex items-center gap-3.5 text-[#F5EFE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A] px-2"
          >
            <span className="font-serif text-[14px] sm:text-[15px] tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-200 group-hover:text-[#F4B465]">
              REQUEST MENU ON WHATSAPP
            </span>
            <span className="w-9 h-9 rounded-full bg-white text-[#080707] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1">
              <ArrowRight className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
