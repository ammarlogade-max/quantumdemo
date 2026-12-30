import { MessageCircle, PhoneCall, ReceiptText, Stethoscope, TestTube2 } from 'lucide-react';
import { ClinicConfig, EstablishmentType, Language } from '../types/clinic';
import { buildWhatsAppBookingUrl } from '../utils/clinicUtils';

interface MobileBottomNavProps {
  config: ClinicConfig;
  lang: Language;
  hasShortlist?: boolean;
}

const LABELS: Record<
  EstablishmentType,
  Record<Language, { tariff: string; second: string; secondHref: string; call: string; book: string }>
> = {
  hospital: {
    en: { tariff: 'Tariff', second: 'Doctors', secondHref: '#doctors', call: 'Emergency', book: 'WhatsApp' },
    mr: { tariff: 'दरपत्रक', second: 'डॉक्टर्स', secondHref: '#doctors', call: 'इमर्जन्सी', book: 'व्हॉट्सॲप' },
    hi: { tariff: 'रेट कार्ड', second: 'डॉक्टर', secondHref: '#doctors', call: 'इमरजेंसी', book: 'व्हाट्सएप' },
  },
  clinic: {
    en: { tariff: 'Rates', second: 'Doctors', secondHref: '#doctors', call: 'Call', book: 'Book Visit' },
    mr: { tariff: 'दरपत्रक', second: 'डॉक्टर्स', secondHref: '#doctors', call: 'कॉल', book: 'अपॉइंटमेंट' },
    hi: { tariff: 'रेट कार्ड', second: 'डॉक्टर', secondHref: '#doctors', call: 'कॉल', book: 'बुक करें' },
  },
  lab: {
    en: { tariff: 'Tests', second: 'Reports', secondHref: '#reports', call: 'Call', book: 'Book Test' },
    mr: { tariff: 'चाचण्या', second: 'रिपोर्ट्स', secondHref: '#reports', call: 'कॉल', book: 'टेस्ट बुक' },
    hi: { tariff: 'टेस्ट', second: 'रिपोर्ट्स', secondHref: '#reports', call: 'कॉल', book: 'बुक करें' },
  },
};

export function MobileBottomNav({
  config,
  lang,
  hasShortlist = false,
}: MobileBottomNavProps) {
  if (hasShortlist) {
    return null;
  }

  const l = LABELS[config.type][lang];
  const waHref = buildWhatsAppBookingUrl(config);
  const isHospital = config.type === 'hospital';
  const SecondIcon = config.type === 'lab' ? TestTube2 : Stethoscope;

  return (
    <nav
      aria-label="Mobile quick actions"
      className="no-print md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-6px_24px_-12px_rgba(15,23,42,0.12)] pb-safe"
    >
      <div className="grid grid-cols-4 h-16 px-1">
        <a
          href="#rate-card"
          className="flex flex-col items-center justify-center gap-1 text-[#334155] active:bg-[#EFF6FF] active:text-[#0B5CD6] rounded-lg transition-colors"
        >
          <ReceiptText className="w-[19px] h-[19px] text-[#0B5CD6]" strokeWidth={2} />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            {l.tariff}
          </span>
        </a>

        <a
          href={l.secondHref}
          className="flex flex-col items-center justify-center gap-1 text-[#334155] active:bg-[#EFF6FF] active:text-[#0B5CD6] rounded-lg transition-colors"
        >
          <SecondIcon className="w-[19px] h-[19px] text-[#0D9488]" strokeWidth={2} />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            {l.second}
          </span>
        </a>

        <a
          href={`tel:+91${config.phone}`}
          className={`flex flex-col items-center justify-center gap-1 rounded-lg transition-colors ${
            isHospital
              ? 'text-[#DC2626] active:bg-rose-50'
              : 'text-[#0B5CD6] active:bg-blue-50'
          }`}
        >
          <PhoneCall
            className={`w-[19px] h-[19px] ${isHospital ? 'text-[#DC2626]' : 'text-[#0B5CD6]'}`}
            strokeWidth={2.2}
          />
          <span className="text-[11px] font-bold leading-none whitespace-nowrap">
            {l.call}
          </span>
        </a>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 bg-[#16A34A] active:bg-[#15803D] text-white rounded-xl my-1.5 mx-1 shadow-xs transition-colors"
        >
          <MessageCircle className="w-[19px] h-[19px]" strokeWidth={2.2} />
          <span className="text-[11px] font-bold leading-none whitespace-nowrap">
            {l.book}
          </span>
        </a>
      </div>
    </nav>
  );
}
