import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { ZORBA_CONTACT, type SignatureItem } from '../data/zorbaData';

interface DishDetailModalProps {
  dish: SignatureItem | null;
  onClose: () => void;
}

export default function DishDetailModal({
  dish,
  onClose,
}: DishDetailModalProps) {
  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [dish, onClose]);

  if (!dish) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${dish.name} details`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-[820px] max-h-[90vh] overflow-y-auto zorba-scroll bg-[#0B0908] border border-white/[0.12] grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute top-4 right-4 z-20 w-10 h-10 inline-flex items-center justify-center bg-[#080707]/85 border border-white/[0.14] text-[#E6DDD4] hover:text-white hover:border-white/35 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Chiaroscuro Visual */}
        <div className="md:col-span-5 relative min-h-[260px] md:min-h-full bg-[#080707]">
          <img
            src={dish.image}
            alt={dish.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0908] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#0B0908]/55" />
        </div>

        {/* Right Editorial Details (zero prices) */}
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-[12px] tracking-[0.06em] text-[#D8B48A] font-light">
              <span>{dish.category}</span>
              <span aria-hidden="true" className="mx-2 text-white/30">
                ·
              </span>
              <span>{ZORBA_CONTACT.neighborhood}</span>
            </p>

            <h3 className="mt-2 font-serif text-[30px] sm:text-[36px] font-light text-[#F5EFE6] leading-[1.06]">
              {dish.name}
            </h3>

            <p className="mt-4 text-[14px] leading-[1.7] font-light text-[#CFC6BD]">
              {dish.description}
            </p>

            <div className="mt-6 pt-5 border-t border-white/[0.08]">
              <h4 className="font-serif text-[15px] tracking-[0.12em] uppercase text-[#F5EFE6]">
                From the Kitchen &amp; Bar
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-[13px] font-light text-[#A89E96]">
                {dish.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
            <span className="text-[12px] text-[#8E857D]">
              {ZORBA_CONTACT.businessName}
            </span>
            <a
              href={ZORBA_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[44px] inline-flex items-center gap-3 text-[#F5EFE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
            >
              <span className="font-serif text-[14px] tracking-[0.16em] uppercase whitespace-nowrap group-hover:text-[#F4B465] transition-colors">
                RESERVE ON WHATSAPP
              </span>
              <span className="w-9 h-9 rounded-full bg-white text-[#080707] inline-flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-1">
                <ArrowRight className="w-3.5 h-3.5 stroke-[1.8]" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
