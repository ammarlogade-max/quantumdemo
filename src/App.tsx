import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { ClinicConfig, Language, RateItem } from './types/clinic';
import { getTranslations } from './data/modeTranslations';
import { getDefaultRateCard } from './data/rateCard';
import {
  applyTariffDiff,
  decodeTariffDiff,
  parseClinicParams,
} from './utils/clinicUtils';
import { ScrollProgress } from './components/ScrollProgress';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RateCardSection } from './components/RateCardSection';
import { WhyUsSection } from './components/WhyUsSection';
import { FacilitiesAndDoctors } from './components/FacilitiesAndDoctors';
import { HospitalAdmissionSection } from './components/HospitalAdmissionSection';
import { ReportAccessSection } from './components/ReportAccessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileBottomNav } from './components/MobileBottomNav';
import { AdminDrawer } from './components/AdminDrawer';

const STORAGE_KEYS = {
  rateCard: 'qds_hospital_tariff_v3',
  config: 'qds_hospital_config_v3',
};

function readInitialState() {
  const { config: urlConfig, flags, initialLang, encodedTariffs } = parseClinicParams(
    typeof window !== 'undefined' ? window.location.search : ''
  );

  let mergedConfig: ClinicConfig = urlConfig;
  if (!flags.hasCustomParams && typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEYS.config);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<ClinicConfig>;
        if (parsed?.name && parsed?.city && parsed?.phone) {
          mergedConfig = { ...urlConfig, ...parsed };
        }
      }
    } catch {
      // Ignore corrupt localStorage entries
    }
  }

  const baseRateCard = getDefaultRateCard(mergedConfig.type);
  let initialItems: RateItem[] = baseRateCard;
  const decodedDiff = decodeTariffDiff(encodedTariffs);
  if (decodedDiff) {
    initialItems = applyTariffDiff(baseRateCard, decodedDiff);
  } else if (!flags.hasCustomParams && typeof window !== 'undefined') {
    try {
      const savedItems = window.localStorage.getItem(STORAGE_KEYS.rateCard);
      if (savedItems) {
        const parsed = JSON.parse(savedItems) as RateItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          initialItems = parsed;
        }
      }
    } catch {
      // Ignore corrupt localStorage entries
    }
  }

  return {
    mergedConfig,
    initialItems,
    openAdmin: flags.openAdmin,
    hideAdmin: flags.hideAdmin,
    initialLang: initialLang || 'en',
  };
}

export default function App() {
  const [boot] = useState(readInitialState);
  const [lang, setLang] = useState<Language>(boot.initialLang);
  const [config, setConfig] = useState<ClinicConfig>(boot.mergedConfig);
  const [rateItems, setRateItems] = useState<RateItem[]>(boot.initialItems);
  const [rateQuery, setRateQuery] = useState<string>('');
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(boot.openAdmin);
  const [hideAdminButton, setHideAdminButton] = useState<boolean>(boot.hideAdmin);
  const [toast, setToast] = useState<string | null>(null);

  const t = getTranslations(config.type, lang);

  useEffect(() => {
    const typeLabel =
      config.type === 'lab'
        ? 'Pathology Lab Rate Card'
        : config.type === 'clinic'
          ? 'Clinic OPD Rate Card'
          : 'Hospital Tariff Card';
    const nextTitle = `${config.name} | ${typeLabel}`;
    const nextDesc =
      config.type === 'lab'
        ? `Official 3-language (Marathi, Hindi, English) pathology lab rate card in ${config.city} — blood tests, health packages, home collection & WhatsApp PDF reports.`
        : config.type === 'clinic'
          ? `Official 3-language (Marathi, Hindi, English) clinic rate card in ${config.city} — doctor consultations, minor procedures, ECG/sugar checks & WhatsApp booking.`
          : `Official 3-language (Marathi, Hindi, English) hospital tariff card in ${config.city} — room & ICU charges, specialist OPD, surgery packages & cashless TPA desk.`;
    document.title = nextTitle;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    setMeta('meta[name="description"]', nextDesc);
    setMeta('meta[property="og:title"]', nextTitle);
    setMeta('meta[property="og:description"]', nextDesc);
    setMeta('meta[property="og:site_name"]', config.name);
    setMeta('meta[name="twitter:title"]', nextTitle);
    setMeta('meta[name="twitter:description"]', nextDesc);
  }, [config.name, config.city, config.type]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.classList.remove('lang-en', 'lang-mr', 'lang-hi');
    document.body.classList.add(`lang-${lang}`);
  }, [lang]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 2800);
  }, []);

  const handleToggleShortlist = useCallback((id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleAddToShortlist = useCallback((id: string) => {
    setShortlistIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleClearShortlist = useCallback(() => {
    setShortlistIds([]);
  }, []);

  const handleQuickSearch = useCallback((nextQuery: string) => {
    setRateQuery(nextQuery);
    const el = document.getElementById('rate-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleApplyConfig = (next: ClinicConfig) => {
    const typeChanged = next.type !== config.type;
    setConfig(next);
    if (typeChanged) {
      const nextCard = getDefaultRateCard(next.type);
      setRateItems(nextCard);
      setShortlistIds([]);
      setRateQuery('');
      try {
        window.localStorage.removeItem(STORAGE_KEYS.rateCard);
      } catch {
        // Ignore
      }
    }
    try {
      window.localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSwitchType = (next: ClinicConfig) => {
    setConfig(next);
    const nextCard = getDefaultRateCard(next.type);
    setRateItems(nextCard);
    setShortlistIds([]);
    setRateQuery('');
    try {
      window.localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(next));
      window.localStorage.removeItem(STORAGE_KEYS.rateCard);
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleSaveItems = (next: RateItem[]) => {
    setRateItems(next);
    const validIds = new Set(next.map((it) => it.id));
    setShortlistIds((prev) => prev.filter((id) => validIds.has(id)));
    try {
      window.localStorage.setItem(STORAGE_KEYS.rateCard, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const handleResetItems = () => {
    setRateItems(getDefaultRateCard(config.type));
    setShortlistIds([]);
    try {
      window.localStorage.removeItem(STORAGE_KEYS.rateCard);
    } catch {
      // Ignore
    }
  };

  const hasShortlist = shortlistIds.length > 0;

  return (
    <div className="min-h-screen bg-white text-[#0F172A] flex flex-col">
      <ScrollProgress />
      <Header config={config} lang={lang} t={t} onSelectLang={setLang} />

      <main className="flex-1">
        <HeroSection
          config={config}
          t={t}
          lang={lang}
          items={rateItems}
          onQuickSearch={handleQuickSearch}
          onAddToShortlist={handleAddToShortlist}
        />
        <RateCardSection
          config={config}
          items={rateItems}
          lang={lang}
          t={t}
          onSelectLang={setLang}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onClearShortlist={handleClearShortlist}
          query={rateQuery}
          onQueryChange={setRateQuery}
        />
        <WhyUsSection t={t} type={config.type} />
        <FacilitiesAndDoctors config={config} t={t} lang={lang} />
        <HospitalAdmissionSection config={config} t={t} lang={lang} />
        <ReportAccessSection config={config} t={t} />
        <TestimonialsSection t={t} lang={lang} />
        <ContactSection config={config} t={t} />
      </main>

      <Footer config={config} t={t} />

      <FloatingWhatsApp
        config={config}
        label={t.floatingWaLabel}
        hasShortlist={hasShortlist}
      />

      <MobileBottomNav config={config} lang={lang} hasShortlist={hasShortlist} />

      <AdminDrawer
        isOpen={drawerOpen}
        onOpenChange={setDrawerOpen}
        config={config}
        onApplyConfig={handleApplyConfig}
        onSwitchType={handleSwitchType}
        items={rateItems}
        onSaveItems={handleSaveItems}
        onResetItems={handleResetItems}
        hideButton={hideAdminButton}
        onToggleHideButton={setHideAdminButton}
        lang={lang}
        onShowToast={showToast}
        hasShortlist={hasShortlist}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed top-20 left-1/2 -translate-x-1/2 z-[60] inline-flex items-center gap-2 bg-[#0F172A] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-lg shadow-xl whitespace-nowrap"
        >
          <span className="w-4 h-4 rounded-full bg-[#16A34A] text-white flex items-center justify-center">
            <Check className="w-3 h-3" strokeWidth={2.5} />
          </span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
