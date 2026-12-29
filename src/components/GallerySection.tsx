import { Instagram } from 'lucide-react';
import { GALLERY_FRAMES, ZORBA_CONTACT } from '../data/zorbaData';

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative w-full bg-[#080707] border-t border-white/[0.08] py-20 sm:py-28"
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div>
            <p className="text-[12px] tracking-[0.14em] uppercase text-[#D8B48A] font-light mb-3">
              Atmosphere
            </p>
            <h2 className="font-serif font-light text-[#F5EFE6] tracking-[-0.015em] leading-[1.0] text-[clamp(2.4rem,5.5vw,4.35rem)]">
              Inside Zorba
            </h2>
          </div>

          <a
            href={ZORBA_CONTACT.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2.5 text-[13px] tracking-[0.06em] text-[#CFC6BD] hover:text-[#F4B465] transition-colors self-start sm:self-end"
          >
            <Instagram className="w-4 h-4 text-[#E85D1A]" aria-hidden="true" />
            <span>Follow {ZORBA_CONTACT.instagramHandle}</span>
          </a>
        </div>

        {/* Asymmetric Obsidian Editorial Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {GALLERY_FRAMES.map((frame) => (
            <figure
              key={frame.id}
              className={`group relative overflow-hidden bg-[#0A0909] border border-white/[0.08] ${frame.spanClass}`}
            >
              <img
                src={frame.image}
                alt={`${frame.caption} — ${ZORBA_CONTACT.businessName}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center brightness-[0.82] group-hover:brightness-95 group-hover:scale-[1.03] transition-all duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080707]/90 via-[#080707]/20 to-transparent pointer-events-none" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="font-serif text-[21px] sm:text-[23px] font-light text-[#F5EFE6] leading-tight">
                  {frame.caption}
                </p>
                <p className="mt-1 text-[12px] sm:text-[13px] font-light text-[#B6ABA2]">
                  {frame.subtitle}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
