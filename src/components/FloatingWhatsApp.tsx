import { MessageCircle } from 'lucide-react';
import { ClinicConfig } from '../types/clinic';
import { buildWhatsAppBookingUrl } from '../utils/clinicUtils';

interface FloatingWhatsAppProps {
  config: ClinicConfig;
  label: string;
  hasShortlist?: boolean;
}

export function FloatingWhatsApp({ config, label, hasShortlist = false }: FloatingWhatsAppProps) {
  if (hasShortlist) {
    return null;
  }

  const waHref = buildWhatsAppBookingUrl(config);

  return (
    <a
      href={waHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="no-print hidden md:inline-flex fixed bottom-5 right-5 z-40 items-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-5 py-3 rounded-full shadow-lg shadow-slate-900/20 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" strokeWidth={2.2} />
      <span className="text-sm whitespace-nowrap">{label}</span>
    </a>
  );
}
