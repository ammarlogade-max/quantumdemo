import { FileDown, MessageCircle, Phone, ReceiptText } from 'lucide-react';
import { ClinicConfig, Language } from '../types/clinic';
import { buildWhatsAppBookingUrl } from '../utils/clinicUtils';

interface MobileBottomNavProps {
  config: ClinicConfig;
  lang: Language;
  hasShortlist?: boolean;
}

const LABELS: Record<
  Language,
  { rates: string; reports: string; call: string; book: string }
> = {
  en: { rates: 'Rates', reports: 'Reports', call: 'Call', book: 'WhatsApp' },
  mr: { rates: 'दरपत्रक', reports: 'रिपोर्ट्स', call: 'कॉल', book: 'व्हॉट्सॲप' },
  hi: { rates: 'दर सूची', reports: 'रिपोर्ट', call: 'कॉल', book: 'व्हाट्सएप' },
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
            {l.rates}
          </span>
        </a>

        <a
          href="#reports"
          className="flex flex-col items-center justify-center gap-1 text-[#334155] active:bg-[#EFF6FF] active:text-[#0B5CD6] rounded-lg transition-colors"
        >
          <FileDown className="w-[19px] h-[19px] text-[#0D9488]" strokeWidth={2} />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
            {l.reports}
          </span>
        </a>

        <a
          href={`tel:+91${config.phone}`}
          className="flex flex-col items-center justify-center gap-1 text-[#334155] active:bg-[#EFF6FF] active:text-[#0B5CD6] rounded-lg transition-colors"
        >
          <Phone className="w-[19px] h-[19px] text-[#0F172A]" strokeWidth={2} />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">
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
