import { useEffect, useState } from 'react';
import { Clock, FileDown, MessageCircle, Phone, Plus } from 'lucide-react';
import { ClinicConfig, Language } from '../types/clinic';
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

const STATUS_COPY: Record<Language, Record<LiveClinicStatus['labelKey'], string>> = {
  en: {
    openMorning: 'Open now · Morning OPD',
    openEvening: 'Open now · Evening OPD',
    openLabOnly: 'Lab open now',
    afterHours: 'WhatsApp booking open',
  },
  mr: {
    openMorning: 'सुरू आहे · सकाळची ओपीडी',
    openEvening: 'सुरू आहे · सायं. ओपीडी',
    openLabOnly: 'लॅब सुरू आहे',
    afterHours: 'व्हॉट्सॲप बुकिंग सुरू',
  },
  hi: {
    openMorning: 'अभी खुला · सुबह ओपीडी',
    openEvening: 'अभी खुला · शाम ओपीडी',
    openLabOnly: 'लैब अभी खुली है',
    afterHours: 'व्हाट्सएप बुकिंग खुली',
  },
};

export function Header({ config, lang, t, onSelectLang }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [status, setStatus] = useState<LiveClinicStatus>(() => getLiveClinicStatus());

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

  const waHref = buildWhatsAppBookingUrl(config);

  return (
    <div className="sticky top-0 z-40 no-print">
      {/* Slim Authoritative Utility Bar */}
      <div className="bg-[#0F172A] text-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-[11px] sm:text-xs min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-400 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
              {STATUS_COPY[lang][status.labelKey]}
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
                  className={`px-2.5 py-0.5 rounded text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

      {/* Crisp Clinical White Navigation Header (Dr Lal / Apollo 24|7 Pattern) */}
      <header
        className={`transition-all duration-200 border-b ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-slate-200 shadow-sm'
            : 'bg-white border-slate-200/80'
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8 transition-all duration-200 ${
            scrolled ? 'h-16' : 'h-[70px]'
          }`}
        >
          {/* Brand Mark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CD6] rounded-lg"
          >
            <span className="w-9 h-9 rounded-lg bg-[#0B5CD6] text-white flex items-center justify-center shrink-0 shadow-xs">
              <Plus className="w-5 h-5" strokeWidth={3} />
            </span>
            <div className="min-w-0 leading-tight">
              <span className="block font-display font-bold text-[#0F172A] text-[15px] sm:text-lg tracking-[-0.015em] truncate max-w-[175px] sm:max-w-[270px] lg:max-w-[330px] whitespace-nowrap">
                {config.name}
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-slate-500 truncate max-w-[260px]">
                {config.city} · {t.typeLabels[config.type]}
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium text-slate-600"
          >
            <a href="#rate-card" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {t.navRateCard}
            </a>
            <a href="#home-collection" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {t.homeCaptionTitle}
            </a>
            <a href="#why-us" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {t.navWhyUs}
            </a>
            <a href="#facilities" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {t.navFacility}
            </a>
            <a href="#contact" className="hover:text-[#0B5CD6] transition-colors whitespace-nowrap shrink-0 py-1">
              {t.navContact}
            </a>
          </nav>

          {/* Actions: Download Reports + Book on WhatsApp */}
          <div className="flex items-center gap-2.5 shrink-0">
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
              className="inline-flex items-center gap-1.5 bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-[13px] font-semibold px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-xs"
            >
              <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
              <span className="hidden sm:inline">{t.navBookWa}</span>
              <span className="sm:hidden">Book</span>
            </a>
          </div>
        </div>
      </header>
    </div>
  );
}
