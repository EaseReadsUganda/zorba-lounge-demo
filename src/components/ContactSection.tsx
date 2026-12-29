import { ArrowRight, Instagram, MapPin, Phone } from 'lucide-react';
import { ZORBA_CONTACT } from '../data/zorbaData';

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full bg-[#080707] border-t border-white/[0.08] py-20 sm:py-28"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Headline & Primary WhatsApp Reservation CTA */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#D8B48A] font-light">
              Reservations &amp; Contact
            </p>
            <h2
              className="font-serif font-light text-[#F5EFE6] tracking-[-0.015em] leading-[1.0] text-[clamp(2.45rem,5.5vw,4.5rem)]"
              style={{ textWrap: 'balance' }}
            >
              Reserve Your Evening at Zorba
            </h2>
            <p className="text-[14px] sm:text-[15px] leading-[1.75] font-light text-[#A39A92] max-w-lg">
              For dinner tables, after-hours lounge seating, menu requests, or
              private hire enquiries, message our reservations desk directly on
              WhatsApp or call us.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-6">
              <a
                href={ZORBA_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[48px] inline-flex items-center gap-3.5 text-[#F5EFE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
              >
                <span className="font-serif text-[15px] sm:text-[16px] tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-200 group-hover:text-[#F4B465]">
                  BOOK VIA WHATSAPP
                </span>
                <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#080707] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1">
                  <ArrowRight className="w-4 h-4 stroke-[1.8]" aria-hidden="true" />
                </span>
              </a>

              <a
                href={ZORBA_CONTACT.phoneHref}
                className="min-h-[44px] inline-flex items-center text-[14px] tracking-[0.04em] text-[#D8B48A] hover:text-[#F5EFE6] border-b border-[#D8B48A]/40 hover:border-[#F5EFE6] transition-colors tabular-nums"
              >
                Call {ZORBA_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Contact Details Panel */}
          <div className="lg:col-span-5 lg:col-start-8 border border-white/[0.08] bg-[#0B0908] divide-y divide-white/[0.08]">
            <div className="p-6 sm:p-7 flex items-start gap-4">
              <MapPin
                className="w-4 h-4 text-[#E85D1A] mt-1 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#8E857D]">
                  Location
                </p>
                <p className="mt-1.5 font-serif text-[21px] font-light text-[#F5EFE6] leading-snug">
                  {ZORBA_CONTACT.address}
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex items-start gap-4">
              <Phone
                className="w-4 h-4 text-[#E85D1A] mt-1 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#8E857D]">
                  Reservations · Phone &amp; WhatsApp
                </p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-2">
                  <a
                    href={ZORBA_CONTACT.phoneHref}
                    className="font-serif text-[21px] font-light text-[#F5EFE6] hover:text-[#F4B465] transition-colors tabular-nums"
                  >
                    {ZORBA_CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={ZORBA_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] tracking-[0.08em] uppercase text-[#D8B48A] hover:text-[#F5EFE6] transition-colors"
                  >
                    WhatsApp &rarr;
                  </a>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 flex items-start gap-4">
              <Instagram
                className="w-4 h-4 text-[#E85D1A] mt-1 shrink-0"
                aria-hidden="true"
              />
              <div>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#8E857D]">
                  Instagram · Events &amp; Updates
                </p>
                <a
                  href={ZORBA_CONTACT.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-block font-serif text-[21px] font-light text-[#F5EFE6] hover:text-[#F4B465] transition-colors"
                >
                  {ZORBA_CONTACT.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
