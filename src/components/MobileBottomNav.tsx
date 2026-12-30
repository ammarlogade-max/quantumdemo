import { MessageCircle, PhoneCall, ReceiptText, Stethoscope } from 'lucide-react';
import { ClinicConfig, Language } from '../types/clinic';
import { buildWhatsAppBookingUrl } from '../utils/clinicUtils';

interface MobileBottomNavProps {
  config: ClinicConfig;
  lang: Language;
  hasShortlist?: boolean;
}

const LABELS: Record<
  Language,
  { tariff: string; doctors: string; emergency: string; book: string }
> = {
  en: { tariff: 'Tariff', doctors: 'Doctors', emergency: 'Emergency', book: 'WhatsApp' },
  mr: { tariff: 'दरपत्रक', doctors: 'डॉक्टर्स', emergency: 'इमर्जन्सी', book: 'व्हॉट्सॲप' },
  hi: { tariff: 'रेट कार्ड', doctors: 'डॉक्टर', emergency: 'इमरजेंसी', book: 'व्हाट्सएप' },
};

export function MobileBottomNav({
  config,
  lang,
  hasShortlist = false,
}: MobileBottomNavProps) {
  if (hasShortlist) {
    return null;
  }

  const l = LABELS[lang];
  const waHref = buildWhatsAppBookingUrl(config);

  return (
    <nav
      aria-label="Mobile hospital quick actions"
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
          href="#doctors"
          className="flex flex-col items-center justify-center gap-1 text-[#334155] active:bg-[#EFF6FF] active:text-[#0B5CD6] rounded-lg transition-colors"
        >
          <Stethoscope className="w-[19px] h-[19px] text-[#0D9488]" strokeWidth={2} />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            {l.doctors}
          </span>
        </a>

        <a
          href={`tel:+91${config.phone}`}
          className="flex flex-col items-center justify-center gap-1 text-[#DC2626] active:bg-rose-50 rounded-lg transition-colors"
        >
          <PhoneCall className="w-[19px] h-[19px] text-[#DC2626]" strokeWidth={2.2} />
          <span className="text-[11px] font-bold leading-none whitespace-nowrap">
            {l.emergency}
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
