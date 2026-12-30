import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BedDouble,
  Check,
  Clock,
  FileUp,
  Home,
  LayoutGrid,
  List,
  MessageCircle,
  PackageCheck,
  Plus,
  Printer,
  ScanHeart,
  Search,
  SearchX,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Syringe,
  TestTube2,
  X,
} from 'lucide-react';
import {
  ClinicConfig,
  EstablishmentType,
  Language,
  RateCategory,
  RateItem,
} from '../types/clinic';
import { TranslationDict } from '../data/translations';
import {
  buildWhatsAppBookingUrl,
  buildWhatsAppPrescriptionUrl,
  buildWhatsAppShortlistUrl,
  calculateShortlistTotal,
  filterRateItems,
  formatINR,
} from '../utils/clinicUtils';
import { Reveal } from './Reveal';

interface RateCardSectionProps {
  config: ClinicConfig;
  items: RateItem[];
  lang: Language;
  t: TranslationDict;
  onSelectLang: (lang: Language) => void;
  shortlistIds: string[];
  onToggleShortlist: (id: string) => void;
  onClearShortlist: () => void;
  query: string;
  onQueryChange: (q: string) => void;
}

const CATEGORIES_BY_TYPE: Record<EstablishmentType, Array<'all' | RateCategory>> = {
  hospital: ['all', 'rooms', 'consult', 'procedures', 'diagnostics'],
  clinic: ['all', 'consult', 'procedures', 'diagnostics', 'rooms'],
  lab: ['all', 'consult', 'procedures', 'diagnostics', 'rooms'],
};

const CATEGORY_ICONS_BY_TYPE: Record<EstablishmentType, Record<RateCategory, typeof BedDouble>> = {
  hospital: {
    rooms: BedDouble,
    consult: Stethoscope,
    procedures: Activity,
    diagnostics: ScanHeart,
  },
  clinic: {
    consult: Stethoscope,
    procedures: Syringe,
    diagnostics: Activity,
    rooms: BedDouble,
  },
  lab: {
    consult: TestTube2,
    procedures: PackageCheck,
    diagnostics: Activity,
    rooms: Home,
  },
};

const LANG_BUTTONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिन्दी' },
];

const POPULAR_IDS_BY_TYPE: Record<EstablishmentType, Set<string>> = {
  hospital: new Set([
    'room-private-deluxe',
    'room-icu',
    'consult-specialist',
    'proc-normal-delivery',
  ]),
  clinic: new Set([
    'clinic-consult-gp',
    'clinic-consult-home',
    'clinic-proc-nebulization',
    'clinic-diag-ecg',
  ]),
  lab: new Set([
    'lab-cbc',
    'lab-pkg-basic',
    'lab-pkg-senior',
    'lab-home-pickup',
  ]),
};

interface RateUiStrings {
  cashlessYes: string;
  directPay: string;
  perDay: string;
  rxTitle: string;
  rxSub: string;
  rxBtn: string;
  helplineLabel: string;
}

const RATE_UI_BY_TYPE: Record<EstablishmentType, Record<Language, RateUiStrings>> = {
  hospital: {
    en: {
      cashlessYes: 'Cashless TPA Eligible',
      directPay: 'OPD / Direct Billing',
      perDay: '/day',
      rxTitle: 'Need a planned surgery or IPD estimate?',
      rxSub: "Send your doctor's admission advice on WhatsApp — our TPA desk replies with a written room & package quote.",
      rxBtn: 'Share Admission Note',
      helplineLabel: '24×7 Helpline',
    },
    mr: {
      cashlessYes: 'कॅशलेस TPA पात्र',
      directPay: 'ओपीडी / थेट बिलिंग',
      perDay: '/दिन',
      rxTitle: 'शस्त्रक्रिया किंवा ॲडमिशनचा अंदाजे खर्च हवा का?',
      rxSub: 'डॉक्टरांची ॲडमिशन चिठ्ठी व्हॉट्सॲपवर पाठवा — आमचा TPA डेस्क रूम व पॅकेजचा लेखी अंदाज देईल.',
      rxBtn: 'ॲडमिशन नोट पाठवा',
      helplineLabel: '२४×७ हेल्पलाईन',
    },
    hi: {
      cashlessYes: 'कैशलेस TPA पात्र',
      directPay: 'ओपीडी / डायरेक्ट बिलिंग',
      perDay: '/दिन',
      rxTitle: 'क्या सर्जरी या भर्ती का अनुमानित खर्च चाहिए?',
      rxSub: 'डॉक्टर की भर्ती सलाह व्हाट्सएप पर भेजें — हमारा TPA डेस्क रूम और पैकेज का लिखित अनुमान देगा।',
      rxBtn: 'एडमिशन नोट भेजें',
      helplineLabel: '24×7 हेल्पलाइन',
    },
  },
  clinic: {
    en: {
      cashlessYes: 'Home Visit Available',
      directPay: 'Direct Clinic Fee',
      perDay: '/day',
      rxTitle: 'Need a follow-up review or senior home visit?',
      rxSub: 'Share your previous prescription or symptoms on WhatsApp — our clinic desk confirms the next available slot.',
      rxBtn: 'Share Prescription',
      helplineLabel: 'Clinic Reception',
    },
    mr: {
      cashlessYes: 'होम व्हिजिट उपलब्ध',
      directPay: 'थेट क्लिनिक फी',
      perDay: '/दिन',
      rxTitle: 'फॉलो-अप तपासणी किंवा ज्येष्ठांसाठी होम व्हिजिट हवी का?',
      rxSub: 'मागील प्रिस्क्रिप्शन किंवा त्रासाची माहिती व्हॉट्सॲपवर पाठवा — आम्ही उपलब्ध वेळ त्वरित कळवू.',
      rxBtn: 'प्रिस्क्रिप्शन पाठवा',
      helplineLabel: 'क्लिनिक रिसेप्शन',
    },
    hi: {
      cashlessYes: 'होम विज़िट उपलब्ध',
      directPay: 'सीधे क्लिनिक शुल्क',
      perDay: '/दिन',
      rxTitle: 'क्या फॉलो-अप जांच या बुज़ुर्ग होम विज़िट चाहिए?',
      rxSub: 'पिछला प्रिस्क्रिप्शन या लक्षण व्हाट्सएप पर भेजें — हमारा क्लिनिक डेस्क तुरंत स्लॉट कन्फर्म करेगा।',
      rxBtn: 'प्रिस्क्रिप्शन भेजें',
      helplineLabel: 'क्लिनिक रिसेप्शन',
    },
  },
  lab: {
    en: {
      cashlessYes: 'Home Collection Available',
      directPay: 'Walk-In / Express Lab',
      perDay: '/day',
      rxTitle: "Have a doctor's blood test prescription?",
      rxSub: 'Upload or send a photo on WhatsApp — we reply with exact test rates, fasting advice, and morning home pickup slots.',
      rxBtn: 'Send Prescription Photo',
      helplineLabel: 'Lab Helpline',
    },
    mr: {
      cashlessYes: 'होम कलेक्शन उपलब्ध',
      directPay: 'लॅबमध्ये तपासणी',
      perDay: '/दिन',
      rxTitle: 'डॉक्टरांची रक्त तपासणीची चिठ्ठी (Prescription) आहे का?',
      rxSub: 'चिठ्ठीचा फोटो व्हॉट्सॲपवर पाठवा — आम्ही नेमके दर, उपाशीपोटीच्या सूचना व सकाळचा होम कलेक्शन स्लॉट कळवू.',
      rxBtn: 'चिठ्ठीचा फोटो पाठवा',
      helplineLabel: 'लॅब हेल्पलाईन',
    },
    hi: {
      cashlessYes: 'होम कलेक्शन उपलब्ध',
      directPay: 'लैब में जांच',
      perDay: '/दिन',
      rxTitle: 'क्या डॉक्टर की ब्लड टेस्ट पर्ची (Prescription) है?',
      rxSub: 'पर्ची की फोटो व्हाट्सएप पर भेजें — हम सटीक शुल्क, फास्टिंग सलाह व सुबह का होम कलेक्शन स्लॉट बताएंगे।',
      rxBtn: 'पर्ची की फोटो भेजें',
      helplineLabel: 'लैब हेल्पलाइन',
    },
  },
};

export function RateCardSection({
  config,
  items,
  lang,
  t,
  onSelectLang,
  shortlistIds,
  onToggleShortlist,
  onClearShortlist,
  query,
  onQueryChange,
}: RateCardSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | RateCategory>('all');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');

  useEffect(() => {
    setActiveCategory('all');
  }, [config.type]);

  const categories = CATEGORIES_BY_TYPE[config.type];
  const categoryIcons = CATEGORY_ICONS_BY_TYPE[config.type];
  const popularIds = POPULAR_IDS_BY_TYPE[config.type];
  const ui = RATE_UI_BY_TYPE[config.type][lang];
  const filtered = filterRateItems(items, activeCategory, query);
  const { count: selectedCount, total: selectedTotal, selectedItems } =
    calculateShortlistTotal(items, shortlistIds);
  const shortlistWaUrl =
    selectedCount > 0 ? buildWhatsAppShortlistUrl(config, selectedItems) : '';
  const rxWaUrl = buildWhatsAppPrescriptionUrl(config);

  const printDate = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <section
      id="rate-card"
      className="scroll-mt-24 py-14 sm:py-20 bg-[#F4F8FC] border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Print-only Hospital Letterhead */}
        <div className="print-only mb-6 pb-4 border-b-2 border-[#0F172A]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#0F172A]">{config.name}</h1>
              <p className="text-sm text-slate-700 mt-0.5">{config.address}</p>
              <p className="text-xs text-slate-600 mt-1">
                {config.doctorName} · {config.doctorQualification} · {ui.helplineLabel}: +91 {config.phone}
              </p>
            </div>
            <div className="text-right text-xs text-slate-600 shrink-0">
              <div className="font-bold text-[#0F172A]">
                {t.printDateLabel}: {printDate}
              </div>
              <div className="mt-0.5">Marathi · Hindi · English</div>
            </div>
          </div>
          <p className="text-xs font-medium text-[#0B5CD6] mt-3">{t.printHeaderNote}</p>
        </div>

        {/* Section Heading + Language / View / Print Controls */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7 no-print">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0B5CD6]">
                {t.rateKicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-[#0F172A] tracking-[-0.02em] leading-[1.15] text-balance">
                {t.rateTitle}
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {t.rateSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-start gap-2.5 w-full lg:w-auto">
              {/* Language Segmented Control */}
              <div
                className="inline-flex items-center bg-white p-1 rounded-lg border border-slate-200 shadow-2xs"
                role="tablist"
                aria-label="Tariff card language"
              >
                {LANG_BUTTONS.map((btn) => {
                  const isActive = lang === btn.code;
                  return (
                    <button
                      key={btn.code}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectLang(btn.code)}
                      className={`px-3 py-1.5 min-h-[36px] rounded-md text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        btn.code !== 'en' ? 'font-devanagari' : ''
                      } ${
                        isActive
                          ? 'bg-[#0B5CD6] text-white'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      {btn.label}
                    </button>
                  );
                })}
              </div>

              {/* View Mode Switch */}
              <div
                className="hidden md:inline-flex items-center bg-white p-1 rounded-lg border border-slate-200 shadow-2xs"
                role="group"
                aria-label="Display mode"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('cards')}
                  aria-pressed={viewMode === 'cards'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    viewMode === 'cards'
                      ? 'bg-[#EFF6FF] text-[#0B5CD6]'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>{t.viewCardsLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  aria-pressed={viewMode === 'table'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    viewMode === 'table'
                      ? 'bg-[#EFF6FF] text-[#0B5CD6]'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  <List className="w-3.5 h-3.5" strokeWidth={2} />
                  <span>{t.viewTableLabel}</span>
                </button>
              </div>

              {/* Print PDF Button */}
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-50 text-[#0F172A] border border-slate-200 font-semibold px-3.5 py-2 min-h-[40px] rounded-lg text-xs sm:text-[13px] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-2xs"
              >
                <Printer className="w-3.5 h-3.5 text-[#0B5CD6]" strokeWidth={2} />
                <span>{t.printBtn}</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Search + Underline Department Tabs Card */}
        <div className="bg-white border border-slate-200 rounded-xl px-4 pt-4 pb-0 sm:px-6 mb-6 shadow-2xs no-print">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 pb-3.5">
            <div className="relative w-full lg:w-[420px] shrink-0">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={2}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2.5 bg-[#F4F8FC] border border-slate-200 rounded-lg text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B5CD6]/20 focus:border-[#0B5CD6] focus:bg-white transition-colors"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => onQueryChange('')}
                  aria-label={t.clearSearch}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-[#0F172A] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <span className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap shrink-0">
              {filtered.length} {t.itemCountLabel}
            </span>
          </div>

          <div
            className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar border-t border-slate-100"
            role="group"
            aria-label="Filter rates by category"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative py-3 text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active ? 'text-[#0B5CD6]' : 'text-slate-500 hover:text-[#0F172A]'
                  }`}
                >
                  {t.categories[cat]}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[2.5px] rounded-t transition-opacity ${
                      active ? 'bg-[#0B5CD6] opacity-100' : 'opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Tariff Content */}
        <div
          id="rate-card-shell"
          key={`${config.type}-${lang}-${viewMode}`}
          className="lang-transition"
        >
          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl py-16 px-6 text-center space-y-3">
              <div className="w-11 h-11 mx-auto rounded-lg bg-[#EFF6FF] text-[#0B5CD6] flex items-center justify-center">
                <SearchX className="w-5 h-5" strokeWidth={1.8} />
              </div>
              <h3 className="font-display font-bold text-base text-[#0F172A]">
                {t.emptyTitle}
              </h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">{t.emptyDesc}</p>
              <button
                type="button"
                onClick={() => {
                  onQueryChange('');
                  setActiveCategory('all');
                }}
                className="mt-2 inline-flex items-center px-4 py-2 rounded-lg bg-[#0B5CD6] text-white text-xs font-semibold hover:bg-[#0847A8] transition-colors cursor-pointer"
              >
                {t.categories.all}
              </button>
            </div>
          ) : (
            <>
              {/* Crisp Hospital Tariff Cards */}
              {viewMode === 'cards' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 no-print">
                  {filtered.map((item) => {
                    const isAdded = shortlistIds.includes(item.id);
                    const isPopular = popularIds.has(item.id);
                    const Icon = categoryIcons[item.category] || BedDouble;
                    const waUrl = buildWhatsAppBookingUrl(config, item.name.en, item.rate);

                    return (
                      <article
                        key={item.id}
                        className={`group rounded-xl border transition-all duration-150 p-5 flex flex-col justify-between gap-5 ${
                          isAdded
                            ? 'bg-[#EFF6FF]/60 border-[#0B5CD6] ring-1 ring-[#0B5CD6]/30 shadow-xs'
                            : 'bg-white border-slate-200 hover:border-[#0B5CD6] hover:shadow-md'
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <span
                              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                                item.category === 'rooms'
                                  ? 'bg-teal-50 text-[#0D9488]'
                                  : item.category === 'procedures' && config.type === 'hospital'
                                    ? 'bg-rose-50 text-[#DC2626]'
                                    : item.category === 'procedures'
                                      ? 'bg-emerald-50 text-[#059669]'
                                      : 'bg-[#EFF6FF] text-[#0B5CD6]'
                              }`}
                            >
                              <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                            </span>
                            <div className="flex items-center gap-2 pt-0.5">
                              {isPopular && (
                                <span className="text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200/70 px-2 py-0.5 rounded whitespace-nowrap">
                                  ★ {t.popularLabel}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <h3 className="font-display font-bold text-[16.5px] text-[#0F172A] leading-snug group-hover:text-[#0B5CD6] transition-colors">
                              {item.name[lang]}
                            </h3>
                            <p className="text-[13px] text-slate-600 leading-relaxed line-clamp-2">
                              {item.description[lang]}
                            </p>
                          </div>

                          {/* Hospital Stay / Basis & Cashless TPA Indicator */}
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] font-medium pt-0.5">
                            <span className="inline-flex items-center gap-1 text-slate-600">
                              <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" strokeWidth={2} />
                              <span>{item.turnaround[lang]}</span>
                            </span>
                            {item.cashlessEligible !== undefined && (
                              <span
                                className={`inline-flex items-center gap-1 ${
                                  item.cashlessEligible ? 'text-emerald-700' : 'text-slate-500'
                                }`}
                              >
                                {item.cashlessEligible ? (
                                  <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A] shrink-0" strokeWidth={2.2} />
                                ) : (
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0"
                                  />
                                )}
                                <span>{item.cashlessEligible ? ui.cashlessYes : ui.directPay}</span>
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                          <div className="font-display text-xl font-extrabold text-[#0F172A] tabular-nums">
                            {formatINR(item.rate)}
                            {item.isPerDay && (
                              <span className="text-xs font-semibold text-slate-500 ml-0.5">
                                {ui.perDay}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => onToggleShortlist(item.id)}
                              aria-pressed={isAdded}
                              className={`inline-flex items-center justify-center gap-1 px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                                isAdded
                                  ? 'bg-[#0F172A] text-white border-[#0F172A]'
                                  : 'bg-white text-slate-700 border-slate-300 hover:border-[#0B5CD6] hover:text-[#0B5CD6]'
                              }`}
                            >
                              {isAdded ? (
                                <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                              ) : (
                                <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
                              )}
                              <span>{isAdded ? t.addedBtn : t.addBtn}</span>
                            </button>
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center px-3.5 py-2 min-h-[40px] rounded-lg bg-[#0B5CD6] hover:bg-[#0847A8] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                            >
                              {t.bookBtn}
                            </a>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Full Printable Hospital Tariff Table (MH Bill 2026 Reception Format) */}
              <div
                className={`bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs ${
                  viewMode === 'table' ? 'block' : 'hidden print-desktop-table'
                }`}
              >
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#0F172A] text-white text-xs font-semibold">
                        <th className="py-3.5 px-5">{t.colService}</th>
                        <th className="py-3.5 px-4">{t.colCategory}</th>
                        <th className="py-3.5 px-4">{t.colTime}</th>
                        <th className="py-3.5 px-4 text-right">{t.colRate}</th>
                        <th className="py-3.5 px-5 text-right no-print">{t.colAction}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 text-sm">
                      {filtered.map((item) => {
                        const isAdded = shortlistIds.includes(item.id);
                        const waUrl = buildWhatsAppBookingUrl(config, item.name.en, item.rate);
                        return (
                          <tr
                            key={item.id}
                            className={`transition-colors ${
                              isAdded ? 'bg-[#EFF6FF]' : 'hover:bg-[#F8FAFC]'
                            }`}
                          >
                            <td className="py-3.5 px-5">
                              <div className="font-semibold text-[#0F172A] text-[15px]">
                                {item.name[lang]}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                                {item.description[lang]}
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs font-medium text-slate-600 whitespace-nowrap">
                              {t.categories[item.category]}
                            </td>
                            <td className="py-3.5 px-4 text-xs font-medium text-slate-600 whitespace-nowrap">
                              {item.turnaround[lang]}
                            </td>
                            <td className="py-3.5 px-4 text-right font-display font-bold text-base text-[#0F172A] tabular-nums whitespace-nowrap">
                              {formatINR(item.rate)}
                              {item.isPerDay && (
                                <span className="text-xs font-medium text-slate-500 ml-0.5">
                                  {ui.perDay}
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-5 text-right whitespace-nowrap no-print">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => onToggleShortlist(item.id)}
                                  aria-pressed={isAdded}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                                    isAdded
                                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                                      : 'bg-white text-slate-700 border-slate-300 hover:border-[#0B5CD6]'
                                  }`}
                                >
                                  {isAdded ? (
                                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                                  ) : (
                                    <Plus className="w-3.5 h-3.5" strokeWidth={2.2} />
                                  )}
                                  <span>{isAdded ? t.addedBtn : t.addBtn}</span>
                                </button>
                                <a
                                  href={waUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#0B5CD6] hover:bg-[#0847A8] text-white text-xs font-semibold transition-colors"
                                >
                                  {t.bookBtn}
                                </a>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>

        {/* High-Conversion Admission Note / Cashless Estimate Bar */}
        <Reveal>
          <div className="mt-8 bg-[#0F172A] text-white rounded-xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 no-print">
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <span className="w-11 h-11 rounded-lg bg-[#0B5CD6] text-white flex items-center justify-center shrink-0">
                <FileUp className="w-5 h-5" strokeWidth={2} />
              </span>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-base sm:text-lg text-white">
                  {ui.rxTitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-relaxed">
                  {ui.rxSub}
                </p>
              </div>
            </div>
            <a
              href={rxWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold px-5 py-3 min-h-[46px] rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
              <span>{ui.rxBtn}</span>
            </a>
          </div>
        </Reveal>

        {/* Speciality Departments Directory */}
        <div className="mt-10 bg-white border border-slate-200 rounded-xl p-6 sm:p-7 no-print">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
            <h3 className="font-display font-bold text-lg text-[#0F172A]">
              {t.moreTestsTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500">
              {t.moreTestsPrompt}{' '}
              <a
                href={buildWhatsAppBookingUrl(config)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0B5CD6] hover:underline"
              >
                {t.moreTestsCta}
              </a>
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
            {t.moreTestsList.map((deptName) => {
              const inquirySubject =
                config.type === 'lab'
                  ? `${deptName} Blood Test`
                  : config.type === 'clinic'
                    ? `${deptName} Consultation`
                    : `${deptName} OPD Consultation`;
              const waUrl = buildWhatsAppBookingUrl(config, inquirySubject);
              return (
                <a
                  key={deptName}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 py-2.5 border-b border-slate-100 hover:border-[#0B5CD6] transition-colors"
                >
                  <span className="text-sm font-medium text-slate-700 group-hover:text-[#0B5CD6] transition-colors">
                    {deptName}
                  </span>
                  <ArrowRight
                    className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#0B5CD6] group-hover:translate-x-0.5 transition-all shrink-0"
                    strokeWidth={2}
                  />
                </a>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-slate-500 mt-4 leading-relaxed no-print">
          {t.rateDisclaimer}
        </p>

        <div className="print-only mt-5 pt-3 border-t border-slate-300 text-xs text-slate-600">
          {t.printComplianceFooter}
        </div>
      </div>

      {/* Sticky Bottom Estimate Cart Bar */}
      {selectedCount > 0 && (
        <div
          role="region"
          aria-label={t.shortlistTitle}
          className="no-print fixed bottom-0 inset-x-0 z-40 px-3 sm:px-6 pb-safe pointer-events-none"
        >
          <div className="animate-tray-in pointer-events-auto mx-auto max-w-4xl mb-3 sm:mb-4 rounded-xl bg-[#0F172A] text-white border border-slate-700 shadow-2xl px-4 py-3 sm:px-6 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B5CD6] shrink-0">
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="leading-tight min-w-0">
                <div className="text-xs text-slate-300 font-medium truncate">
                  <span className="font-bold text-white tabular-nums">{selectedCount}</span>{' '}
                  {t.shortlistSelectedSuffix} · {t.shortlistEstimateLabel}
                </div>
                <div className="font-display text-lg font-extrabold text-emerald-400 tabular-nums">
                  {formatINR(selectedTotal)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={onClearShortlist}
                className="px-3.5 py-2.5 min-h-[42px] rounded-lg border border-slate-600 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors cursor-pointer shrink-0"
              >
                {t.shortlistClearBtn}
              </button>
              <a
                href={shortlistWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.shortlistBookWaBtn}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
