import { useEffect, useState } from 'react';
import {
  BedDouble,
  Building2,
  ChevronRight,
  Clock,
  FileDown,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  ReceiptText,
  ShieldCheck,
  Siren,
  Star,
  Stethoscope,
  TestTube2,
  X,
} from 'lucide-react';
import { ClinicConfig, EstablishmentType, Language } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import {
  buildWhatsAppBookingUrl,
  getLiveClinicStatus,
  LiveClinicStatus,
} from '../utils/clinicUtils';

interface HeaderProps {
  config: ClinicConfig;
  lang: Language;
  t: TranslationDict;
  onSelectLang: (lang: Language) => void;
}

const LANG_OPTIONS: Array<{ code: Language; label: string; shortLabel: string }> = [
  { code: 'en', label: 'English', shortLabel: 'EN' },
  { code: 'mr', label: 'मराठी', shortLabel: 'मराठी' },
  { code: 'hi', label: 'हिन्दी', shortLabel: 'हिन्दी' },
];

const STATUS_COPY: Record<
  EstablishmentType,
  Record<Language, Record<LiveClinicStatus['labelKey'], string>>
> = {
  hospital: {
    en: {
      openMorning: '24×7 Emergency · Morning OPD Open',
      openEvening: '24×7 Emergency · Evening OPD Open',
      openEmergencyOnly: '24×7 Emergency & ICU Open',
      openEmergencyNight: '24×7 Night Emergency Open',
    },
    mr: {
      openMorning: '२४×७ इमर्जन्सी · सकाळची ओपीडी सुरू',
      openEvening: '२४×७ इमर्जन्सी · सायं. ओपीडी सुरू',
      openEmergencyOnly: '२४×७ इमर्जन्सी व आयसीयू सुरू',
      openEmergencyNight: '२४×७ रात्रीची इमर्जन्सी सुरू',
    },
    hi: {
      openMorning: '24×7 इमरजेंसी · सुबह ओपीडी खुली',
      openEvening: '24×7 इमरजेंसी · शाम ओपीडी खुली',
      openEmergencyOnly: '24×7 इमरजेंसी व आईसीयू खुले',
      openEmergencyNight: '24×7 रात्रि इमरजेंसी खुली',
    },
  },
  clinic: {
    en: {
      openMorning: 'Morning OPD Open Now',
      openEvening: 'Evening OPD Open Now',
      openEmergencyOnly: 'Appointments & Walk-Ins Open',
      openEmergencyNight: 'WhatsApp Slot Booking Open',
    },
    mr: {
      openMorning: 'सकाळची ओपीडी सुरू आहे',
      openEvening: 'संध्याकाळची ओपीडी सुरू आहे',
      openEmergencyOnly: 'व्हॉट्सॲप स्लॉट बुकिंग सुरू',
      openEmergencyNight: 'व्हॉट्सॲप स्लॉट बुकिंग सुरू',
    },
    hi: {
      openMorning: 'सुबह ओपीडी अभी खुली है',
      openEvening: 'शाम ओपीडी अभी खुली है',
      openEmergencyOnly: 'अपॉइंटमेंट व स्लॉट बुकिंग खुली',
      openEmergencyNight: 'व्हाट्सएप स्लॉट बुकिंग खुली',
    },
  },
  lab: {
    en: {
      openMorning: 'Home Sample Collection · Active Now',
      openEvening: 'Lab Open · Same-Day Reports',
      openEmergencyOnly: 'Home Pickup & Express Active',
      openEmergencyNight: 'Book 6 AM Home Pickup on WhatsApp',
    },
    mr: {
      openMorning: 'घरपोच सॅम्पल कलेक्शन सुरू',
      openEvening: 'लॅब सुरू · त्याच दिवशी रिपोर्ट',
      openEmergencyOnly: 'होम पिकअप बुकिंग सुरू',
      openEmergencyNight: 'उद्या स. ६ चा होम पिकअप बुक करा',
    },
    hi: {
      openMorning: 'होम सैंपल कलेक्शन अभी चालू',
      openEvening: 'लैब खुली · उसी दिन रिपोर्ट',
      openEmergencyOnly: 'होम पिकअप बुकिंग चालू',
      openEmergencyNight: 'सुबह 6 बजे होम पिकअप बुक करें',
    },
  },
};

const MOBILE_UI: Record<
  EstablishmentType,
  Record<
    Language,
    {
      bookShort: string;
      menuLabel: string;
      closeLabel: string;
      languageTitle: string;
      admissionLabel: string;
      doctorsLabel: string;
      reviewsLabel: string;
      callNow: string;
      waBook: string;
    }
  >
> = {
  hospital: {
    en: {
      bookShort: 'Book OPD',
      menuLabel: 'Open menu',
      closeLabel: 'Close menu',
      languageTitle: 'Select Language',
      admissionLabel: 'Rooms & Cashless TPA',
      doctorsLabel: 'Specialist Doctors',
      reviewsLabel: 'Patient Stories',
      callNow: 'Call Emergency',
      waBook: 'Book on WhatsApp',
    },
    mr: {
      bookShort: 'ओपीडी बुक',
      menuLabel: 'मेनू उघडा',
      closeLabel: 'मेनू बंद करा',
      languageTitle: 'भाषा निवडा',
      admissionLabel: 'रूम व कॅशलेस TPA',
      doctorsLabel: 'तज्ज्ञ डॉक्टर्स',
      reviewsLabel: 'रुग्णांचे अनुभव',
      callNow: 'इमर्जन्सी कॉल',
      waBook: 'व्हॉट्सॲपवर बुक करा',
    },
    hi: {
      bookShort: 'ओपीडी बुक',
      menuLabel: 'मेनू खोलें',
      closeLabel: 'मेनू बंद करें',
      languageTitle: 'भाषा चुनें',
      admissionLabel: 'रूम व कैशलेस TPA',
      doctorsLabel: 'विशेषज्ञ डॉक्टर',
      reviewsLabel: 'मरीज़ अनुभव',
      callNow: 'इमरजेंसी कॉल',
      waBook: 'व्हाट्सएप पर बुक करें',
    },
  },
  clinic: {
    en: {
      bookShort: 'Book Visit',
      menuLabel: 'Open menu',
      closeLabel: 'Close menu',
      languageTitle: 'Select Language',
      admissionLabel: 'Home Visit & Care',
      doctorsLabel: 'Our Doctors',
      reviewsLabel: 'Patient Reviews',
      callNow: 'Call Clinic',
      waBook: 'Book on WhatsApp',
    },
    mr: {
      bookShort: 'अपॉइंटमेंट',
      menuLabel: 'मेनू उघडा',
      closeLabel: 'मेनू बंद करा',
      languageTitle: 'भाषा निवडा',
      admissionLabel: 'होम व्हिजिट व लसीकरण',
      doctorsLabel: 'आमचे डॉक्टर्स',
      reviewsLabel: 'रुग्णांचे अनुभव',
      callNow: 'कॉल करा',
      waBook: 'व्हॉट्सॲपवर बुक करा',
    },
    hi: {
      bookShort: 'बुक विज़िट',
      menuLabel: 'मेनू खोलें',
      closeLabel: 'मेनू बंद करें',
      languageTitle: 'भाषा चुनें',
      admissionLabel: 'होम विज़िट व टीकाकरण',
      doctorsLabel: 'हमारे डॉक्टर',
      reviewsLabel: 'मरीज़ समीक्षाएं',
      callNow: 'क्लिनिक कॉल',
      waBook: 'व्हाट्सएप पर बुक करें',
    },
  },
  lab: {
    en: {
      bookShort: 'Book Test',
      menuLabel: 'Open menu',
      closeLabel: 'Close menu',
      languageTitle: 'Select Language',
      admissionLabel: 'Home Collection',
      doctorsLabel: 'Pathologists',
      reviewsLabel: 'Patient Reviews',
      callNow: 'Call Lab',
      waBook: 'Book on WhatsApp',
    },
    mr: {
      bookShort: 'टेस्ट बुक',
      menuLabel: 'मेनू उघडा',
      closeLabel: 'मेनू बंद करा',
      languageTitle: 'भाषा निवडा',
      admissionLabel: 'होम कलेक्शन',
      doctorsLabel: 'पॅथॉलॉजिस्ट',
      reviewsLabel: 'रुग्णांचे अनुभव',
      callNow: 'लॅब कॉल',
      waBook: 'व्हॉट्सॲपवर बुक करा',
    },
    hi: {
      bookShort: 'टेस्ट बुक',
      menuLabel: 'मेनू खोलें',
      closeLabel: 'मेनू बंद करें',
      languageTitle: 'भाषा चुनें',
      admissionLabel: 'होम कलेक्शन',
      doctorsLabel: 'पैथोलॉजिस्ट',
      reviewsLabel: 'मरीज़ समीक्षाएं',
      callNow: 'लैब कॉल',
      waBook: 'व्हाट्सएप पर बुक करें',
    },
  },
};

export function Header({ config, lang, t, onSelectLang }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState<LiveClinicStatus>(() => getLiveClinicStatus());

  const mobile = MOBILE_UI[config.type][lang];
  const isHospital = config.type === 'hospital';
  const StatusIcon = config.type === 'lab' ? TestTube2 : isHospital ? Siren : Stethoscope;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => setStatus(getLiveClinicStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [menuOpen]);

  const waHref = buildWhatsAppBookingUrl(config);

  const mobileLinks = [
    { href: '#rate-card', label: t.navRateCard, Icon: ReceiptText, color: 'text-[#0B5CD6] bg-[#EFF6FF]' },
    { href: '#admission', label: mobile.admissionLabel, Icon: BedDouble, color: 'text-[#0D9488] bg-teal-50' },
    { href: '#why-us', label: t.navWhyUs, Icon: ShieldCheck, color: 'text-[#16A34A] bg-emerald-50' },
    { href: '#facilities', label: t.navFacility, Icon: Building2, color: 'text-slate-700 bg-slate-100' },
    { href: '#doctors', label: mobile.doctorsLabel, Icon: Stethoscope, color: 'text-[#0B5CD6] bg-[#EFF6FF]' },
    { href: '#reports', label: t.navReports, Icon: FileDown, color: 'text-[#0D9488] bg-teal-50' },
    { href: '#reviews', label: mobile.reviewsLabel, Icon: Star, color: 'text-amber-600 bg-amber-50' },
    { href: '#contact', label: t.navContact, Icon: MapPin, color: 'text-rose-600 bg-rose-50' },
  ];

  return (
    <div className="sticky top-0 z-40 no-print">
      {/* Slim Authoritative 24x7 Hospital Utility Bar */}
      <div className="bg-[#0F172A] text-slate-200">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-9 sm:h-9 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs min-w-0">
            <span
              className={`inline-flex items-center gap-1.5 font-semibold whitespace-nowrap truncate ${
                isHospital ? 'text-rose-400' : 'text-emerald-400'
              }`}
            >
              <StatusIcon className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
              <span className="truncate">{STATUS_COPY[config.type][lang][status.labelKey]}</span>
            </span>
            <span className="hidden sm:inline text-slate-600" aria-hidden="true">|</span>
            <a
              href={`tel:+91${config.phone}`}
              className="hidden sm:inline-flex items-center gap-1.5 font-medium text-white hover:text-sky-300 transition-colors whitespace-nowrap tabular-nums"
            >
              <Phone className="w-3 h-3 shrink-0" strokeWidth={2.2} />
              <span>+91 {config.phone}</span>
            </a>
            <span className="hidden lg:inline text-slate-600" aria-hidden="true">|</span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300 whitespace-nowrap">
              <Clock className="w-3 h-3 shrink-0" strokeWidth={2} />
              <span>{t.utilityHours}</span>
            </span>
          </div>

          <div
            className="inline-flex items-center gap-1 shrink-0"
            role="group"
            aria-label="Language switcher"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onSelectLang(opt.code)}
                  aria-pressed={active}
                  className={`px-2 sm:px-2.5 py-1 rounded text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    opt.code !== 'en' ? 'font-devanagari' : ''
                  } ${
                    active
                      ? 'bg-[#0B5CD6] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  <span className="hidden sm:inline">{opt.label}</span>
                  <span className="sm:hidden">{opt.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Crisp Clinical White Navigation Header */}
      <header
        className={`relative transition-all duration-200 border-b ${
          scrolled || menuOpen
            ? 'bg-white/98 backdrop-blur-md border-slate-200 shadow-sm'
            : 'bg-white border-slate-200/80'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8 transition-all duration-200 ${
            scrolled ? 'h-[60px] sm:h-16' : 'h-[64px] sm:h-[70px]'
          }`}
        >
          {/* Brand Mark */}
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 lg:flex-initial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CD6] rounded-lg"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-[#0B5CD6] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={3} />
            </span>
            <div className="min-w-0 leading-tight">
              <span className="block font-display font-bold text-[#0F172A] text-[14.5px] sm:text-lg tracking-[-0.015em] truncate">
                {config.name}
              </span>
              <span className="block text-[10.5px] sm:text-[11px] font-medium text-slate-500 truncate">
                {config.city} · {t.typeLabels[config.type]}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-slate-600"
          >
            <a href="#rate-card" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {t.navRateCard}
            </a>
            <a href="#admission" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {mobile.admissionLabel}
            </a>
            <a href="#facilities" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {t.navFacility}
            </a>
            <a href="#doctors" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {mobile.doctorsLabel}
            </a>
            <a href="#contact" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {t.navContact}
            </a>
          </nav>

          {/* Actions: Reports (md+) + WhatsApp CTA + Mobile Hamburger Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href="#reports"
              className="hidden md:inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0B5CD6] hover:text-[#0847A8] hover:bg-[#EFF6FF] px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap border border-blue-200/80"
            >
              <FileDown className="w-4 h-4 shrink-0" strokeWidth={2.1} />
              <span>{t.navReports}</span>
            </a>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#16A34A] hover:bg-[#15803D] text-white text-[13px] font-semibold px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
              <span>{t.navBookWa}</span>
            </a>

            {/* Mobile Call Button (compact icon on phones < sm) */}
            <a
              href={`tel:+91${config.phone}`}
              aria-label={mobile.callNow}
              className={`sm:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors ${
                isHospital
                  ? 'border-rose-200 bg-rose-50 text-[#DC2626] active:bg-rose-100'
                  : 'border-blue-200 bg-blue-50 text-[#0B5CD6] active:bg-blue-100'
              }`}
            >
              <Phone className="w-[18px] h-[18px]" strokeWidth={2.2} />
            </a>

            {/* Mobile Hamburger Button (< lg) */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? mobile.closeLabel : mobile.menuLabel}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#0F172A] transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-5 h-5" strokeWidth={2.2} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={2.2} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Slide-Down Drawer Backdrop */}
        {menuOpen && (
          <>
            <div
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              className="lg:hidden fixed inset-x-0 bottom-0 top-[100px] sm:top-[106px] z-30 bg-[#0F172A]/40 backdrop-blur-[1px]"
            />
            <div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={mobile.menuLabel}
              className="animate-menu-down lg:hidden absolute inset-x-0 top-full z-40 bg-white border-b border-slate-200 shadow-2xl max-h-[calc(100dvh-100px)] overflow-y-auto pb-safe"
            >
              <div className="px-4 py-4 space-y-4">
                {/* Language Switcher Pill Row */}
                <div className="bg-[#F4F8FC] border border-slate-200 rounded-xl p-2.5 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 px-1">
                    {mobile.languageTitle}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {LANG_OPTIONS.map((opt) => {
                      const active = lang === opt.code;
                      return (
                        <button
                          key={opt.code}
                          type="button"
                          onClick={() => onSelectLang(opt.code)}
                          aria-pressed={active}
                          className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            opt.code !== 'en' ? 'font-devanagari' : ''
                          } ${
                            active
                              ? 'bg-[#0B5CD6] text-white shadow-xs'
                              : 'bg-white text-slate-700 border border-slate-200'
                          }`}
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Full Section Links Grid */}
                <nav aria-label="Mobile navigation" className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden bg-white">
                  {mobileLinks.map(({ href, label, Icon, color }) => (
                    <a
                      key={href}
                      href={href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between gap-3 px-4 min-h-[48px] hover:bg-[#F4F8FC] active:bg-[#EFF6FF] transition-colors"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
                          <Icon className="w-4 h-4" strokeWidth={2.1} />
                        </span>
                        <span className="text-sm font-semibold text-[#0F172A] truncate">
                          {label}
                        </span>
                      </span>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </a>
                  ))}
                </nav>

                {/* Primary Mobile Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5 pt-1">
                  <a
                    href={`tel:+91${config.phone}`}
                    className={`inline-flex items-center justify-center gap-2 min-h-[46px] rounded-xl text-white text-sm font-semibold ${
                      isHospital
                        ? 'bg-[#DC2626] active:bg-[#B91C1C]'
                        : 'bg-[#0B5CD6] active:bg-[#0847A8]'
                    }`}
                  >
                    <Phone className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                    <span>{mobile.callNow}</span>
                  </a>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] rounded-xl bg-[#16A34A] active:bg-[#15803D] text-white text-sm font-semibold"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                    <span>{mobile.bookShort}</span>
                  </a>
                </div>

                <p className="text-[11px] text-center text-slate-500 pb-2 tabular-nums">
                  {t.utilityHours} · +91 {config.phone}
                </p>
              </div>
            </div>
          </>
        )}
      </header>
    </div>
  );
}
