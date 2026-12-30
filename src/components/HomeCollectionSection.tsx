import { useState } from 'react';
import { Check, Clock, Home, MessageCircle } from 'lucide-react';
import { ClinicConfig, Language } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import { buildWhatsAppHomeCollectionUrl, GALLERY_MEDIA } from '../utils/clinicUtils';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface HomeCollectionSectionProps {
  config: ClinicConfig;
  t: TranslationDict;
  lang: Language;
}

const SLOTS: Record<Language, { label: string; options: string[] }> = {
  en: {
    label: 'Choose preferred home-visit slot:',
    options: ['06:30 – 08:00 AM', '08:00 – 10:00 AM', '10:00 AM – 12:00 PM', '05:00 – 07:00 PM'],
  },
  mr: {
    label: 'सोयीस्कर वेळ निवडा:',
    options: ['स. ०६:३० – ०८:००', 'स. ०८:०० – १०:००', 'स. १०:०० – १२:००', 'सायं. ०५:०० – ०७:००'],
  },
  hi: {
    label: 'सुविधाजनक समय चुनें:',
    options: ['सुबह 06:30 – 08:00', 'सुबह 08:00 – 10:00', 'सुबह 10:00 – 12:00', 'शाम 05:00 – 07:00'],
  },
};

export function HomeCollectionSection({ config, t, lang }: HomeCollectionSectionProps) {
  const slotMeta = SLOTS[lang];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selectedSlot = slotMeta.options[selectedIdx] || slotMeta.options[0];
  const waHref = buildWhatsAppHomeCollectionUrl(config, selectedSlot);

  return (
    <section
      id="home-collection"
      className="scroll-mt-24 py-16 sm:py-22 bg-white border-b border-slate-200 no-print"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Real Unbranded Home Sample Photo */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3] shadow-lg shadow-slate-900/5">
              <SafeImage
                src={GALLERY_MEDIA.homeSample}
                alt={t.homeTitle}
                fallbackTitle={config.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm text-[#0F172A] rounded-xl px-4 py-3 border border-slate-200 shadow-md flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#0B5CD6] flex items-center justify-center shrink-0">
                  <Home className="w-4 h-4" strokeWidth={2.2} />
                </span>
                <div className="leading-tight">
                  <div className="text-xs sm:text-[13px] font-bold">{t.homeCaptionTitle}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{t.homeCaptionSub}</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Copy + Interactive Orange Health Slot Picker */}
          <Reveal delayMs={60} className="lg:col-span-6 space-y-5 order-1 lg:order-2">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0B5CD6]">
                {t.homeKicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold text-[#0F172A] tracking-[-0.02em] leading-[1.12] text-balance">
                {t.homeTitle}
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
              {t.homeSubtitle}
            </p>

            <ul className="space-y-2.5 pt-0.5">
              {t.homePoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#0F172A] font-medium"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={2.75} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {/* Interactive Slot Selector (Orange Health UX Pattern) */}
            <div className="bg-[#F4F8FC] border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                <Clock className="w-3.5 h-3.5 text-[#0B5CD6]" strokeWidth={2.2} />
                <span>{slotMeta.label}</span>
              </div>
              <div className="grid grid-cols-2 gap-2" role="group" aria-label={slotMeta.label}>
                {slotMeta.options.map((slot, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={slot}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedIdx(idx)}
                      className={`px-2.5 py-2.5 min-h-[44px] flex items-center justify-center text-center leading-tight rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-normal tabular-nums ${
                        active
                          ? 'bg-[#0B5CD6] text-white border-[#0B5CD6] shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B5CD6] hover:text-[#0B5CD6]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-6 py-3.5 min-h-[48px] rounded-lg transition-colors text-sm sm:text-[15px] whitespace-nowrap shadow-xs"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                <span>{t.homeCta}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
