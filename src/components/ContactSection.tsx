import { Clock, ExternalLink, MapPin, MessageCircle, PhoneCall } from 'lucide-react';
import { ClinicConfig } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import { buildMapsSearchUrl, buildWhatsAppBookingUrl } from '../utils/clinicUtils';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  config: ClinicConfig;
  t: TranslationDict;
}

const TIMINGS_BY_TYPE = {
  hospital: {
    row1: '24×7 Open',
    row2: '09:00 AM – 01:30 PM',
    row3: '05:00 PM – 09:00 PM',
    row4: '11 AM–1 PM · 5–7 PM',
  },
  clinic: {
    row1: 'Mon – Sat',
    row2: '09:00 AM – 01:30 PM',
    row3: '05:30 PM – 09:00 PM',
    row4: 'By Appointment',
  },
  lab: {
    row1: '90–120 Mins',
    row2: '07:00 AM – 08:00 PM',
    row3: '06:00 AM – 11:00 AM',
    row4: '2–4 Hours PDF',
  },
};

export function ContactSection({ config, t }: ContactSectionProps) {
  const waHref = buildWhatsAppBookingUrl(config);
  const mapHref = buildMapsSearchUrl(config);
  const isHospital = config.type === 'hospital';
  const timings = TIMINGS_BY_TYPE[config.type];

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-16 sm:py-22 bg-[#F4F8FC] no-print"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#0B5CD6] uppercase">
                <span className="w-5 h-0.5 bg-[#0B5CD6] rounded-full" aria-hidden="true" />
                {t.contactKicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-[-0.02em] leading-[1.14] text-balance">
                {t.contactTitle}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-sm">
              {t.contactSubtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Contact & Hours Card */}
          <Reveal className="lg:col-span-6">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between gap-8 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.14)]">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display font-bold text-2xl text-[#0F172A]">
                    {config.name}
                  </h3>
                  <p className="text-sm text-[#64748B] mt-1">
                    {t.typeLabels[config.type]} · {config.city}
                  </p>
                </div>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#0B5CD6] flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-[#64748B]">{t.addressLabel}</div>
                      <p className="text-[#0F172A] font-medium mt-0.5 leading-relaxed">
                        {config.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        isHospital
                          ? 'bg-rose-50 text-[#DC2626]'
                          : 'bg-[#EFF6FF] text-[#0B5CD6]'
                      }`}
                    >
                      <PhoneCall className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <div>
                      <div
                        className={`text-xs font-semibold ${
                          isHospital ? 'text-[#DC2626]' : 'text-[#0B5CD6]'
                        }`}
                      >
                        {t.emergencyLabel}
                      </div>
                      <a
                        href={`tel:+91${config.phone}`}
                        className={`inline-block font-display text-lg font-bold text-[#0F172A] tabular-nums mt-0.5 transition-colors ${
                          isHospital ? 'hover:text-[#DC2626]' : 'hover:text-[#0B5CD6]'
                        }`}
                      >
                        +91 {config.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="w-9 h-9 rounded-lg bg-[#F0FDFA] text-[#0D9488] flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4" strokeWidth={2} />
                    </span>
                    <div className="flex-1 space-y-2">
                      <div className="text-xs font-semibold text-[#64748B]">{t.timingsTitle}</div>
                      <div className="flex justify-between gap-3 text-xs sm:text-sm">
                        <span className="text-[#475569]">{t.emergencyHours}</span>
                        <span
                          className={`font-bold tabular-nums ${
                            isHospital ? 'text-[#DC2626]' : 'text-[#0D9488]'
                          }`}
                        >
                          {timings.row1}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3 text-xs sm:text-sm">
                        <span className="text-[#475569]">{t.morningOpd}</span>
                        <span className="font-semibold text-[#0F172A] tabular-nums">
                          {timings.row2}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3 text-xs sm:text-sm">
                        <span className="text-[#475569]">{t.eveningOpd}</span>
                        <span className="font-semibold text-[#0F172A] tabular-nums">
                          {timings.row3}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3 text-xs sm:text-sm">
                        <span className="text-[#475569]">{t.visitingHours}</span>
                        <span className="font-semibold text-[#0F172A] tabular-nums">
                          {timings.row4}
                        </span>
                      </div>
                      <p className="text-xs text-[#64748B] pt-1">{t.sundayNote}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 pt-4 border-t border-[#E2E8F0]">
                <a
                  href={`tel:+91${config.phone}`}
                  className={`col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 text-white text-sm font-semibold px-5 py-2.5 min-h-[44px] rounded-xl transition-colors ${
                    isHospital
                      ? 'bg-[#DC2626] hover:bg-[#B91C1C]'
                      : 'bg-[#0B5CD6] hover:bg-[#0847A8]'
                  }`}
                >
                  <PhoneCall className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{t.callNowBtn}</span>
                </a>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-4 sm:px-5 py-2.5 min-h-[44px] rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                  <span>{t.chatWaBtn}</span>
                </a>
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#EFF6FF] text-[#0F172A] border border-[#CBD5E1] text-sm font-semibold px-4 py-2.5 min-h-[44px] rounded-xl transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-[#0B5CD6] shrink-0" strokeWidth={2} />
                  <span>{t.openMapsBtn}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Crisp Sky-Blue Illustrated Map Card */}
          <Reveal delayMs={60} className="lg:col-span-6">
            <div className="relative h-full min-h-[360px] rounded-2xl overflow-hidden border border-[#CBD5E1] bg-[#E8F1FB] flex items-center justify-center p-8 text-center">
              <svg
                aria-hidden="true"
                className="absolute inset-0 w-full h-full opacity-90 pointer-events-none"
                viewBox="0 0 600 400"
                preserveAspectRatio="xMidYMid slice"
              >
                <rect width="600" height="400" fill="#E8F1FB" />
                <path d="M0 90 L600 120 M0 210 L600 190 M0 320 L600 295" stroke="#FFFFFF" strokeWidth="14" />
                <path d="M130 0 L155 400 M310 0 L285 400 M470 0 L495 400" stroke="#FFFFFF" strokeWidth="12" />
                <path d="M-20 350 Q 220 240 620 60" stroke="#CBE3F5" strokeWidth="18" fill="none" />
                <rect x="170" y="130" width="105" height="65" rx="10" fill="#D8E8F8" />
                <rect x="330" y="215" width="130" height="75" rx="10" fill="#D8E8F8" />
              </svg>

              <div className="relative z-10 max-w-xs w-full bg-white/95 backdrop-blur-sm border border-[#E2E8F0] rounded-2xl p-6 shadow-[0_20px_45px_-25px_rgba(15,23,42,0.28)] space-y-3.5">
                <div className="w-11 h-11 mx-auto rounded-full bg-[#0B5CD6] text-white flex items-center justify-center shadow-sm">
                  <MapPin className="w-5 h-5" strokeWidth={2.2} />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-bold tracking-wider uppercase text-[#0B5CD6]">
                    {t.mapCardTag}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#0F172A]">
                    {config.name}
                  </h3>
                  <p className="text-xs text-[#64748B]">{config.city}</p>
                </div>
                <a
                  href={mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0F172A] hover:bg-[#0B5CD6] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>{t.openMapsBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
