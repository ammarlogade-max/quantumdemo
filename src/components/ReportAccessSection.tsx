import { useState } from 'react';
import { CheckCircle2, FileText, MessageCircle } from 'lucide-react';
import { ClinicConfig } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import { buildWhatsAppReportUrl } from '../utils/clinicUtils';
import { Reveal } from './Reveal';

interface ReportAccessSectionProps {
  config: ClinicConfig;
  t: TranslationDict;
}

export function ReportAccessSection({ config, t }: ReportAccessSectionProps) {
  const [patientId, setPatientId] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [readyId, setReadyId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = patientId.trim();
    if (cleaned.length < 3) {
      setError(t.reportErrorEmpty);
      setReadyId(null);
      return;
    }
    setError(null);
    setReadyId(cleaned.toUpperCase());
  };

  const directWaUrl = buildWhatsAppReportUrl(config);
  const readyWaUrl = readyId ? buildWhatsAppReportUrl(config, readyId) : '';

  return (
    <section
      id="reports"
      className="scroll-mt-24 py-16 sm:py-22 bg-[#F4F8FC] border-b border-[#E2E8F0] no-print"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Copy */}
          <Reveal className="lg:col-span-5 space-y-4">
            <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#0B5CD6] uppercase">
              <span className="w-5 h-0.5 bg-[#0B5CD6] rounded-full" aria-hidden="true" />
              {t.reportKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-[-0.02em] leading-[1.14] text-balance">
              {t.reportTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              {t.reportSubtitle}
            </p>
            <div className="pt-1">
              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#16A34A] hover:text-[#15803D] underline underline-offset-4 decoration-[#16A34A]/40 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span>{t.reportAltBtn}</span>
              </a>
            </div>
          </Reveal>

          {/* Right Crisp White Retrieval Card */}
          <Reveal delayMs={60} className="lg:col-span-7">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 shadow-[0_14px_34px_-24px_rgba(15,23,42,0.16)] space-y-6">
              <div className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-[#EFF6FF] text-[#0B5CD6] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" strokeWidth={2} />
                </span>
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-xl text-[#0F172A]">
                    {t.reportCardTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {t.reportCardDesc}
                  </p>
                </div>
              </div>

              {readyId ? (
                <div className="bg-[#F0FDFA] border border-[#CCFBF1] rounded-xl p-5 sm:p-6 space-y-3.5 lang-transition">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {t.reportReadyTitle}: <span className="tabular-nums font-bold">{readyId}</span>
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#334155]">{t.reportReadyDesc}</p>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                    <a
                      href={readyWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" strokeWidth={2.2} />
                      <span>{t.reportSendWaBtn}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setReadyId(null);
                        setPatientId('');
                      }}
                      className="px-4 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-semibold text-[#334155] hover:border-[#0B5CD6] hover:text-[#0B5CD6] transition-colors cursor-pointer"
                    >
                      {t.clearSearch}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3">
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={patientId}
                      onChange={(e) => {
                        setPatientId(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder={t.reportInputPlaceholder}
                      aria-label={t.reportInputPlaceholder}
                      className={`flex-1 px-4 py-3 rounded-xl border text-sm text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 transition-colors tabular-nums ${
                        error
                          ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                          : 'border-[#CBD5E1] bg-[#F8FAFC] focus:border-[#0B5CD6] focus:bg-white focus:ring-[#0B5CD6]/20'
                      }`}
                    />
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 py-3 min-h-[46px] rounded-xl bg-[#0B5CD6] hover:bg-[#0847A8] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {t.reportGetBtn}
                    </button>
                  </div>
                  {error && <p className="text-xs font-medium text-rose-600 pl-1">{error}</p>}
                </form>
              )}

              <p className="text-xs text-[#64748B] pt-3 border-t border-[#E2E8F0]">
                {t.reportAltLabel}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
