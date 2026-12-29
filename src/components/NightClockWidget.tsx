import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { EVENING_RHYTHM, ZORBA_CONTACT } from '../data/zorbaData';

function getKampalaTimeParts(): {
  formatted: string;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const now = new Date();
  // Kampala is East Africa Time (UTC+3, no DST)
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
  const eatDate = new Date(utcMs + 3 * 3600000);
  const hours = eatDate.getHours();
  const minutes = eatDate.getMinutes();
  const seconds = eatDate.getSeconds();
  const formatted = [hours, minutes, seconds]
    .map((v) => String(v).padStart(2, '0'))
    .join(':');
  return { formatted, hours, minutes, seconds };
}

export default function NightClockWidget() {
  const [clock, setClock] = useState(getKampalaTimeParts);
  const [showRhythm, setShowRhythm] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setClock(getKampalaTimeParts());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const hourAngle = ((clock.hours % 12) + clock.minutes / 60) * 30;
  const minuteAngle = (clock.minutes + clock.seconds / 60) * 6;

  const dots = Array.from({ length: 12 }, (_, idx) => {
    const angleDeg = idx * 30 - 90;
    const rad = (angleDeg * Math.PI) / 180;
    const cx = 52 + Math.cos(rad) * 41;
    const cy = 52 + Math.sin(rad) * 41;
    const isNightArc = idx <= 6;
    return { idx, cx, cy, isNightArc };
  });

  return (
    <div className="w-full max-w-[380px] sm:max-w-[420px] border border-white/[0.11] bg-[#160D08]/58 backdrop-blur-md transition-colors duration-200 hover:border-white/[0.18]">
      <button
        type="button"
        onClick={() => setShowRhythm((prev) => !prev)}
        aria-expanded={showRhythm}
        className="w-full text-left px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 sm:gap-5 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E85D1A]"
      >
        <div className="flex flex-col justify-between min-h-[100px] sm:min-h-[116px] min-w-0">
          <div>
            <p className="text-[12px] sm:text-[14px] font-light tracking-[0.02em] text-[#B6ABA2] truncate">
              Kololo, Kampala
            </p>
            <p className="mt-1 text-[22px] sm:text-[26px] font-light tracking-[0.04em] text-[#F5EFE6] tabular-nums leading-tight">
              {clock.formatted}
            </p>
          </div>

          <div className="flex items-center gap-2 text-[12px] sm:text-[14px] font-light tracking-[0.02em] text-[#E6DDD4]">
            <span>Night is ours!</span>
            {showRhythm ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#A89E96] shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-[#A89E96] shrink-0" aria-hidden="true" />
            )}
          </div>
        </div>

        {/* Minimal Nocturnal Analog Clock SVG */}
        <div className="shrink-0 w-[92px] h-[92px] sm:w-[112px] sm:h-[112px]" aria-hidden="true">
          <svg viewBox="0 0 104 104" className="w-full h-full overflow-visible">
            {dots.map((dot) =>
              dot.isNightArc ? (
                <circle
                  key={dot.idx}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={2.5}
                  fill="#E85D1A"
                />
              ) : (
                <circle
                  key={dot.idx}
                  cx={dot.cx}
                  cy={dot.cy}
                  r={2.2}
                  fill="none"
                  stroke="rgba(245,239,230,0.28)"
                  strokeWidth="1"
                />
              )
            )}

            <line
              x1="52"
              y1="52"
              x2="52"
              y2="20"
              stroke="rgba(245,239,230,0.92)"
              strokeWidth="1.2"
              strokeLinecap="round"
              transform={`rotate(${hourAngle} 52 52)`}
            />

            <line
              x1="52"
              y1="52"
              x2="52"
              y2="13"
              stroke="rgba(245,239,230,0.78)"
              strokeWidth="1"
              strokeLinecap="round"
              transform={`rotate(${minuteAngle} 52 52)`}
            />

            <circle cx="52" cy="52" r="1.8" fill="#F5EFE6" />
          </svg>
        </div>
      </button>

      {showRhythm && (
        <div className="border-t border-white/[0.08] px-4 py-4 sm:px-6 bg-[#0E0907]/85">
          <div className="space-y-2.5">
            {EVENING_RHYTHM.map((item) => (
              <div
                key={item.phase}
                className="flex items-baseline justify-between gap-4 text-[12px]"
              >
                <span className="font-light text-[#E85D1A] shrink-0">
                  {item.phase}
                </span>
                <span className="text-[#CFC6BD] text-right font-light">
                  {item.detail}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-3 border-t border-white/[0.08] flex items-center justify-between gap-3">
            <span className="text-[11px] text-[#9E968E] tracking-[0.03em]">
              Plot 13 Malcolm X Ave
            </span>
            <a
              href={ZORBA_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-serif tracking-[0.14em] uppercase text-[#F5EFE6] hover:text-[#F4B465] transition-colors whitespace-nowrap"
            >
              WhatsApp Menu &rarr;
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
