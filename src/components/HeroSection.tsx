import { useEffect, useRef, useState } from 'react';
import {
  Ambulance,
  ArrowRight,
  BedDouble,
  CalendarCheck2,
  FileDown,
  MessageCircle,
  PhoneCall,
  Search,
  ShieldCheck,
  Siren,
  Star,
  Stethoscope,
} from 'lucide-react';
import { ClinicConfig, Language, RateItem } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import {
  buildWhatsAppBookingUrl,
  ESTABLISHMENT_MEDIA,
  filterRateItems,
  formatINR,
} from '../utils/clinicUtils';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  config: ClinicConfig;
  t: TranslationDict;
  lang: Language;
  items: RateItem[];
  onQuickSearch: (term: string) => void;
  onAddToShortlist: (id: string) => void;
}

const HERO_UI: Record<
  Language,
  {
    searchHint: string;
    popularChips: Array<{ label: string; query: string }>;
    emergencyCta: string;
    opdCta: string;
    verifiedTag: string;
    cashlessTag: string;
    perDay: string;
    seeAll: string;
    quickEntry: Array<{ title: string; sub: string; href: string }>;
  }
> = {
  en: {
    searchHint: 'Search ICU bed, Private Room, OPD, Delivery, CT Scan...',
    popularChips: [
      { label: 'ICU Bed', query: 'ICU' },
      { label: 'Private Room', query: 'Private' },
      { label: 'Specialist OPD', query: 'OPD' },
      { label: 'Delivery', query: 'Delivery' },
      { label: 'ECG', query: 'ECG' },
    ],
    emergencyCta: '24×7 Emergency Call',
    opdCta: 'Book Specialist OPD',
    verifiedTag: '24×7 Emergency · MH Bill 2026 Compliant · 3 Languages',
    cashlessTag: 'Cashless TPA',
    perDay: '/day',
    seeAll: 'View all matching tariffs in Rate Card',
    quickEntry: [
      { title: 'Specialist OPD', sub: 'Cardio, Ortho, Gynae & More', href: '#doctors' },
      { title: 'Room & ICU Tariff', sub: 'General Ward to Deluxe AC', href: '#rate-card' },
      { title: 'Emergency & Trauma', sub: '24×7 Casualty & Ambulance', href: '#contact' },
      { title: 'Cashless TPA Desk', sub: 'Insurance & Digital Records', href: '#admission' },
    ],
  },
  mr: {
    searchHint: 'आयसीयू बेड, रूम, ओपीडी, प्रसूती, सीटी स्कॅन शोधा...',
    popularChips: [
      { label: 'आयसीयू बेड', query: 'ICU' },
      { label: 'डिलक्स रूम', query: 'Private' },
      { label: 'तज्ज्ञ ओपीडी', query: 'OPD' },
      { label: 'प्रसूती', query: 'Delivery' },
      { label: 'ECG', query: 'ECG' },
    ],
    emergencyCta: '२४×७ इमर्जन्सी कॉल',
    opdCta: 'तज्ज्ञ ओपीडी बुक करा',
    verifiedTag: '२४×७ इमर्जन्सी · महाराष्ट्र विधेयक २०२६ सुसंगत · ३ भाषा',
    cashlessTag: 'कॅशलेस TPA',
    perDay: '/दिन',
    seeAll: 'सर्व जुळणारे दर तक्त्यात पहा',
    quickEntry: [
      { title: 'तज्ज्ञ ओपीडी', sub: 'हृदय, अस्थिरोग, स्त्रीरोग व इतर', href: '#doctors' },
      { title: 'रूम व आयसीयू दर', sub: 'जनरल वॉर्ड ते डिलक्स एसी', href: '#rate-card' },
      { title: 'इमर्जन्सी व ट्रॉमा', sub: '२४×७ कॅज्युअल्टी व रुग्णवाहिका', href: '#contact' },
      { title: 'कॅशलेस TPA डेस्क', sub: 'विमा मंजुरी व डिजिटल नोंदी', href: '#admission' },
    ],
  },
  hi: {
    searchHint: 'आईसीयू बेड, रूम, ओपीडी, डिलीवरी, सीटी स्कैन खोजें...',
    popularChips: [
      { label: 'आईसीयू बेड', query: 'ICU' },
      { label: 'डीलक्स रूम', query: 'Private' },
      { label: 'विशेषज्ञ ओपीडी', query: 'OPD' },
      { label: 'डिलीवरी', query: 'Delivery' },
      { label: 'ECG', query: 'ECG' },
    ],
    emergencyCta: '24×7 इमरजेंसी कॉल',
    opdCta: 'विशेषज्ञ ओपीडी बुक करें',
    verifiedTag: '24×7 इमरजेंसी · महाराष्ट्र बिल 2026 सुसंगत · 3 भाषाएँ',
    cashlessTag: 'कैशलेस TPA',
    perDay: '/दिन',
    seeAll: 'सभी मिलते-जुलते शुल्क नीचे देखें',
    quickEntry: [
      { title: 'विशेषज्ञ ओपीडी', sub: 'हृदय, हड्डी, स्त्रीरोग व अन्य', href: '#doctors' },
      { title: 'रूम व आईसीयू दर', sub: 'जनरल वार्ड से डीलक्स एसी', href: '#rate-card' },
      { title: 'इमरजेंसी व ट्रॉमा', sub: '24×7 कैज़ुअल्टी व एम्बुलेंस', href: '#contact' },
      { title: 'कैशलेस TPA डेस्क', sub: 'बीमा सहायता व डिजिटल रिपोर्ट', href: '#admission' },
    ],
  },
};

function AnimatedStat({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [val, setVal] = useState(target);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }
    let raf = 0;
    const duration = 700;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setVal(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  return (
    <span className="tabular-nums">
      {val.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}

const ENTRY_ICONS = [Stethoscope, BedDouble, Ambulance, FileDown];
const ENTRY_TONES = [
  'bg-blue-50 text-[#0B5CD6]',
  'bg-teal-50 text-[#0D9488]',
  'bg-rose-50 text-[#DC2626]',
  'bg-emerald-50 text-[#16A34A]',
];

export function HeroSection({
  config,
  t,
  lang,
  items,
  onQuickSearch,
  onAddToShortlist,
}: HeroSectionProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const media = ESTABLISHMENT_MEDIA[config.type];
  const ui = HERO_UI[lang];
  const waHref = buildWhatsAppBookingUrl(config);

  const matches =
    heroQuery.trim().length > 0 ? filterRateItems(items, 'all', heroQuery).slice(0, 5) : [];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = heroQuery.trim();
    setShowResults(false);
    onQuickSearch(cleaned);
    document.getElementById('rate-card')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleChipClick = (chip: { label: string; query: string }) => {
    setHeroQuery(chip.label);
    setShowResults(false);
    onQuickSearch(chip.query);
    document.getElementById('rate-card')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="no-print">
      {/* Bright Clinical Light-First Multispeciality Hospital Hero */}
      <div className="bg-gradient-to-b from-[#F0F6FE] via-[#F6FAFF] to-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Left: Trust + Live Hospital Tariff Search + Emergency / OPD Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="hero-rise-1 inline-flex items-center gap-2 text-xs font-semibold text-[#0B5CD6] bg-white border border-blue-200/80 px-3 py-1.5 rounded-full shadow-2xs">
                <Siren className="w-3.5 h-3.5 text-[#DC2626] shrink-0" strokeWidth={2.3} />
                <span>{ui.verifiedTag}</span>
              </div>

              <div className="hero-rise-2 space-y-2.5">
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.05rem] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#0F172A] text-balance">
                  {config.name}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {t.heroSubtitle[config.type]}
                </p>
              </div>

              {/* Signature Hospital Tariff Search Bar */}
              <div ref={searchWrapRef} className="hero-rise-3 relative max-w-2xl z-20">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center bg-white border-2 border-[#0B5CD6]/25 focus-within:border-[#0B5CD6] rounded-xl shadow-[0_12px_30px_-16px_rgba(11,92,214,0.28)] p-1.5 transition-colors"
                >
                  <Search
                    className="w-4 h-4 sm:w-5 sm:h-5 text-[#0B5CD6] ml-2.5 sm:ml-3 shrink-0"
                    strokeWidth={2.1}
                  />
                  <input
                    type="search"
                    value={heroQuery}
                    onFocus={() => setShowResults(true)}
                    onChange={(e) => {
                      setHeroQuery(e.target.value);
                      setShowResults(true);
                    }}
                    placeholder={ui.searchHint}
                    aria-label={ui.searchHint}
                    className="flex-1 min-w-0 px-2.5 sm:px-3 py-2 sm:py-2.5 text-xs sm:text-[15px] text-[#0F172A] placeholder:text-slate-400 bg-transparent focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-3.5 sm:px-5 py-2.5 min-h-[40px] rounded-lg bg-[#0B5CD6] hover:bg-[#0847A8] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.heroBtnRateCard}
                  </button>
                </form>

                {/* Instant Autocomplete Results */}
                {showResults && heroQuery.trim().length > 0 && (
                  <div className="absolute inset-x-0 top-full mt-2 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-30">
                    {matches.length === 0 ? (
                      <div className="p-4 text-sm text-slate-500 flex items-center justify-between gap-3">
                        <span>
                          {lang === 'mr'
                            ? `“${heroQuery}” साठी निकाल नाही`
                            : lang === 'hi'
                              ? `“${heroQuery}” के लिए परिणाम नहीं`
                              : `No exact match for “${heroQuery}”`}
                        </span>
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold text-[#16A34A] hover:underline whitespace-nowrap"
                        >
                          {lang === 'mr'
                            ? 'व्हॉट्सॲपवर विचारा →'
                            : lang === 'hi'
                              ? 'व्हाट्सएप पर पूछें →'
                              : 'Ask on WhatsApp →'}
                        </a>
                      </div>
                    ) : (
                      <ul className="divide-y divide-slate-100">
                        {matches.map((item) => (
                          <li
                            key={item.id}
                            className="px-4 py-3 hover:bg-[#F4F8FC] flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-[#0F172A] truncate">
                                {item.name[lang]}
                              </div>
                              <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                                <span>{item.turnaround[lang]}</span>
                                {item.cashlessEligible && (
                                  <>
                                    <span className="text-slate-300">·</span>
                                    <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                                      <ShieldCheck className="w-3 h-3" strokeWidth={2.2} />
                                      {ui.cashlessTag}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2.5 shrink-0">
                              <span className="font-display font-bold text-sm text-[#0F172A] tabular-nums">
                                {formatINR(item.rate)}
                                {item.isPerDay && (
                                  <span className="text-[11px] font-medium text-slate-500">
                                    {ui.perDay}
                                  </span>
                                )}
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  onAddToShortlist(item.id);
                                  setShowResults(false);
                                }}
                                className="px-2.5 py-1.5 rounded-md bg-[#EFF6FF] hover:bg-[#0B5CD6] text-[#0B5CD6] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                              >
                                + {t.addBtn}
                              </button>
                            </div>
                          </li>
                        ))}
                        <li className="px-4 py-2.5 bg-[#F8FAFC]">
                          <button
                            type="button"
                            onClick={handleSearchSubmit}
                            className="text-xs font-semibold text-[#0B5CD6] hover:underline inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>{ui.seeAll}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      </ul>
                    )}
                  </div>
                )}

                {/* Quiet Popular Searches Row */}
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 mt-3 text-xs text-slate-500">
                  <span className="font-medium text-slate-500">
                    {lang === 'mr' ? 'लोकप्रिय:' : lang === 'hi' ? 'लोकप्रिय:' : 'Popular:'}
                  </span>
                  {ui.popularChips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => handleChipClick(chip)}
                      className="text-[#0B5CD6] hover:text-[#0847A8] hover:underline font-medium cursor-pointer"
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dual Hospital Conversion Actions: 24x7 Emergency + Specialist OPD */}
              <div className="hero-rise-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                <a
                  href={`tel:+91${config.phone}`}
                  className="inline-flex items-center justify-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold text-sm px-5 py-3 min-h-[46px] rounded-lg transition-colors shadow-xs"
                >
                  <PhoneCall className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{ui.emergencyCta}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm px-5 py-3 min-h-[46px] rounded-lg transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{ui.opdCta}</span>
                </a>
              </div>

              {/* Compact Hospital Capacity Counters */}
              <div className="hero-rise-4 pt-5 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-none">
                    <AnimatedStat target={100} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-500 mt-1.5">{t.heroStats[0].label}</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-none">
                    <AnimatedStat target={25} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-500 mt-1.5">{t.heroStats[1].label}</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-[#DC2626] leading-none tabular-nums">
                    {t.heroStats[2].value}
                  </div>
                  <div className="text-xs text-slate-500 mt-1.5">{t.heroStats[2].label}</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-none inline-flex items-center gap-1 tabular-nums">
                    <span>4.9</span>
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                  </div>
                  <div className="text-xs text-slate-500 mt-1.5">{t.heroStats[3].label}</div>
                </div>
              </div>
            </div>

            {/* Right: Authentic Indian Hospital Corridor & Nursing Team Showcase */}
            <div className="lg:col-span-5 hero-rise-2">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.18)] overflow-hidden">
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={media.hero}
                    alt={media.heroAlt}
                    fallbackTitle={config.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3.5 sm:p-5 bg-white flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 border-t border-slate-100">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#0B5CD6] flex items-center justify-center shrink-0">
                      <CalendarCheck2 className="w-5 h-5" strokeWidth={2} />
                    </span>
                    <div className="min-w-0 leading-tight">
                      <div className="text-sm font-bold text-[#0F172A] truncate">
                        {t.heroCaptionTitle}
                      </div>
                      <div className="text-xs text-slate-500 truncate mt-0.5">
                        {t.heroCaptionSub}
                      </div>
                    </div>
                  </div>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg bg-[#EFF6FF] hover:bg-[#0B5CD6] text-[#0B5CD6] hover:text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5" strokeWidth={2.2} />
                    <span>{t.bookBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Tile Hospital Quick Care Entry Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200/80">
            {ui.quickEntry.map((entry, idx) => {
              const Icon = ENTRY_ICONS[idx];
              return (
                <a
                  key={entry.title}
                  href={entry.href}
                  className="group flex items-center gap-3 py-4 sm:py-5 px-4 sm:px-5 bg-white hover:bg-[#F4F8FC] transition-colors min-h-[72px]"
                >
                  <span
                    className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${ENTRY_TONES[idx]}`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#0B5CD6] transition-colors truncate">
                      {entry.title}
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-500 mt-0.5 truncate">
                      {entry.sub}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
