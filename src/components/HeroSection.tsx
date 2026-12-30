import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  FileDown,
  FileUp,
  Home,
  MessageCircle,
  Microscope,
  Search,
  Star,
  Stethoscope,
} from 'lucide-react';
import { ClinicConfig, Language, RateItem } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import {
  buildWhatsAppBookingUrl,
  buildWhatsAppPrescriptionUrl,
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
    popularChips: string[];
    prescriptionCta: string;
    homeLink: string;
    verifiedTag: string;
    fasting: string;
    noFasting: string;
    seeAll: string;
    quickEntry: Array<{ title: string; sub: string; href: string }>;
  }
> = {
  en: {
    searchHint: 'Search CBC, Thyroid, Diabetes, ECG, Fever...',
    popularChips: ['CBC', 'Thyroid', 'HbA1c', 'ECG', 'Full Body'],
    prescriptionCta: 'Send Prescription on WhatsApp',
    homeLink: 'Book Home Collection',
    verifiedTag: 'MH Bill 2026 Compliant · 3 Languages',
    fasting: 'Fasting req.',
    noFasting: 'No fasting',
    seeAll: 'View all matching rates in Rate Card',
    quickEntry: [
      { title: 'Doctor Consultation', sub: 'From ₹300 · OPD & Review', href: '#rate-card' },
      { title: 'Blood Tests & Lab', sub: 'Reports in 2–4 Hours PDF', href: '#rate-card' },
      { title: 'Home Sample Pickup', sub: 'Slots from 6:30 AM Daily', href: '#home-collection' },
      { title: 'Download Reports', sub: 'Instant WhatsApp Resend', href: '#reports' },
    ],
  },
  mr: {
    searchHint: 'CBC, थायरॉईड, शुगर, ECG, पॅकेज शोधा...',
    popularChips: ['CBC', 'थायरॉईड', 'HbA1c', 'ECG', 'फुल बॉडी'],
    prescriptionCta: 'व्हॉट्सॲपवर प्रिस्क्रिप्शन पाठवा',
    homeLink: 'होम कलेक्शन बुक करा',
    verifiedTag: 'महाराष्ट्र विधेयक २०२६ सुसंगत · ३ भाषा',
    fasting: 'उपाशीपोटी',
    noFasting: 'उपाशी गरज नाही',
    seeAll: 'सर्व जुळणारे दर तक्त्यात पहा',
    quickEntry: [
      { title: 'डॉक्टर तपासणी', sub: '₹३०० पासून · ओपीडी सल्ला', href: '#rate-card' },
      { title: 'रक्त तपासणी व लॅब', sub: '२–४ तासांत डिजिटल PDF', href: '#rate-card' },
      { title: 'घरून रक्त संकलन', sub: 'सकाळी ०६:३० पासून स्लॉट्स', href: '#home-collection' },
      { title: 'रिपोर्ट डाउनलोड', sub: 'व्हॉट्सॲपवर त्वरित मिळवा', href: '#reports' },
    ],
  },
  hi: {
    searchHint: 'CBC, थायराइड, शुगर, ECG, पैकेज खोजें...',
    popularChips: ['CBC', 'थायराइड', 'HbA1c', 'ECG', 'फुल बॉडी'],
    prescriptionCta: 'व्हाट्सएप पर पर्चा भेजें',
    homeLink: 'होम कलेक्शन बुक करें',
    verifiedTag: 'महाराष्ट्र बिल 2026 सुसंगत · 3 भाषाएँ',
    fasting: 'खाली पेट',
    noFasting: 'खाली पेट नहीं',
    seeAll: 'सभी मिलते-जुलते दर नीचे देखें',
    quickEntry: [
      { title: 'डॉक्टर परामर्श', sub: '₹300 से · ओपीडी व समीक्षा', href: '#rate-card' },
      { title: 'ब्लड टेस्ट व लैब', sub: '2–4 घंटे में डिजिटल PDF', href: '#rate-card' },
      { title: 'होम सैंपल कलेक्शन', sub: 'सुबह 06:30 से स्लॉट उपलब्ध', href: '#home-collection' },
      { title: 'रिपोर्ट डाउनलोड', sub: 'व्हाट्सएप पर तुरंत पाएं', href: '#reports' },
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

const ENTRY_ICONS = [Stethoscope, Microscope, Home, FileDown];
const ENTRY_TONES = [
  'bg-blue-50 text-[#0B5CD6]',
  'bg-teal-50 text-[#0D9488]',
  'bg-emerald-50 text-[#16A34A]',
  'bg-amber-50 text-[#D97706]',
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
  const rxHref = buildWhatsAppPrescriptionUrl(config);

  const matches = heroQuery.trim().length > 0 ? filterRateItems(items, 'all', heroQuery).slice(0, 5) : [];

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

  const handleChipClick = (chip: string) => {
    const normalized = chip === 'Full Body' || chip === 'फुल बॉडी' ? 'Full Body' : chip;
    setHeroQuery(chip);
    setShowResults(false);
    onQuickSearch(normalized);
    document.getElementById('rate-card')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="no-print">
      {/* Bright Clinical Light-First Hero (Tata 1mg / Orange Health / Practo Pattern) */}
      <div className="bg-gradient-to-b from-[#F0F6FE] via-[#F6FAFF] to-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-10 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Left: Trust + Live Predictive Test Search + Quick Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="hero-rise-1 inline-flex items-center gap-2 text-xs font-semibold text-[#0B5CD6] bg-white border border-blue-200/80 px-3 py-1.5 rounded-full shadow-2xs">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488] shrink-0" strokeWidth={2.3} />
                <span>{ui.verifiedTag}</span>
              </div>

              <div className="hero-rise-2 space-y-2.5">
                <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.15rem] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#0F172A] text-balance">
                  {config.name}
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  {t.heroSubtitle[config.type]}
                </p>
              </div>

              {/* Signature Omnipresent Search Bar (Practo / Tata 1mg Pattern) */}
              <div ref={searchWrapRef} className="hero-rise-3 relative max-w-2xl z-20">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-center bg-white border-2 border-[#0B5CD6]/25 focus-within:border-[#0B5CD6] rounded-xl shadow-[0_12px_30px_-16px_rgba(11,92,214,0.28)] p-1.5 transition-colors"
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[#0B5CD6] ml-2.5 sm:ml-3 shrink-0" strokeWidth={2.1} />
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
                                {item.fastingRequired !== undefined && (
                                  <>
                                    <span className="text-slate-300">·</span>
                                    <span
                                      className={
                                        item.fastingRequired
                                          ? 'text-amber-700 font-medium'
                                          : 'text-teal-700 font-medium'
                                      }
                                    >
                                      {item.fastingRequired ? ui.fasting : ui.noFasting}
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2.5 shrink-0">
                              <span className="font-display font-bold text-sm text-[#0F172A] tabular-nums">
                                {formatINR(item.rate)}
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
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 mt-3 text-xs text-slate-500">
                  <span className="font-medium text-slate-500">
                    {lang === 'mr' ? 'लोकप्रिय:' : lang === 'hi' ? 'लोकप्रिय:' : 'Popular:'}
                  </span>
                  {ui.popularChips.map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleChipClick(chip)}
                      className="text-[#0B5CD6] hover:text-[#0847A8] hover:underline font-medium cursor-pointer"
                    >
                      {chip}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dual High-Conversion Links: Upload Prescription + Home Sample */}
              <div className="hero-rise-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1">
                <a
                  href={rxHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold text-sm px-5 py-3 min-h-[46px] rounded-lg transition-colors shadow-xs"
                >
                  <FileUp className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{ui.prescriptionCta}</span>
                </a>
                <a
                  href="#home-collection"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F4F8FC] text-[#0F172A] border border-slate-300 font-semibold text-sm px-5 py-3 min-h-[46px] rounded-lg transition-colors"
                >
                  <Home className="w-4 h-4 text-[#0B5CD6] shrink-0" strokeWidth={2} />
                  <span>{ui.homeLink}</span>
                </a>
              </div>

              {/* Compact Trust Counters */}
              <div className="hero-rise-4 pt-5 border-t border-slate-200/80 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-none">
                    <AnimatedStat target={18} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-500 mt-1.5">{t.heroStats[0].label}</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-none">
                    <AnimatedStat target={50} suffix="+" />
                  </div>
                  <div className="text-xs text-slate-500 mt-1.5">{t.heroStats[1].label}</div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-none">
                    <AnimatedStat target={15000} suffix="+" />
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

            {/* Right: Crisp Clinical Showcase Frame (No Floating Balloons!) */}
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
                    <span className="w-10 h-10 rounded-lg bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0">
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

      {/* Apollo 24|7 / Max / Practo 4-Tile Quick Care Entry Bar */}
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
