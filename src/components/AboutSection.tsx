import { ArrowRight } from 'lucide-react';
import { ZORBA_CONTACT } from '../data/zorbaData';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full bg-[#080707] border-t border-white/[0.08] py-20 sm:py-28"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-6">
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#D8B48A] font-light mb-4">
              {ZORBA_CONTACT.businessName} · {ZORBA_CONTACT.neighborhood}
            </p>
            <h2
              className="font-serif font-light text-[#F5EFE6] tracking-[-0.015em] leading-[1.02] text-[clamp(2.35rem,5vw,4.25rem)]"
              style={{ textWrap: 'balance' }}
            >
              Upscale Dining &amp; After-Hours Lounge in Kololo
            </h2>
          </div>

          {/* Right Prose & Direct Links */}
          <div className="lg:col-span-5 lg:col-start-8 space-y-5 pt-1">
            <p className="text-[15px] leading-[1.75] font-light text-[#D2C9C0]">
              Situated at {ZORBA_CONTACT.address}, Zorba Lounge and Restaurant brings
              together refined evening dining, handcrafted cocktails, and an
              events-led after-hours atmosphere.
            </p>
            <p className="text-[14px] sm:text-[15px] leading-[1.75] font-light text-[#A39A92]">
              Designed for unhurried dinners that transition naturally into late-night
              tables, curated evenings, and private celebrations — always paced by
              warm candlelight, attentive service, and good company.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-6">
              <a
                href={ZORBA_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[44px] inline-flex items-center gap-3.5 text-[#F5EFE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
              >
                <span className="font-serif text-[14px] sm:text-[15px] tracking-[0.16em] uppercase whitespace-nowrap transition-colors duration-200 group-hover:text-[#F4B465]">
                  RESERVE ON WHATSAPP
                </span>
                <span className="w-9 h-9 rounded-full bg-white text-[#080707] inline-flex items-center justify-center shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1">
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
                </span>
              </a>

              <a
                href="#events"
                className="min-h-[44px] inline-flex items-center text-[13px] tracking-[0.06em] text-[#B6ABA2] hover:text-[#F5EFE6] border-b border-white/[0.18] hover:border-white/50 transition-colors"
              >
                Explore Events &amp; Hire
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
