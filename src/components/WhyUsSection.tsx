import {
  Activity,
  Clock,
  FileCheck2,
  HeartPulse,
  Home,
  ShieldCheck,
  Siren,
  Stethoscope,
  TestTube2,
  Users,
} from 'lucide-react';
import { EstablishmentType } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import { Reveal } from './Reveal';

interface WhyUsSectionProps {
  t: TranslationDict;
  type?: EstablishmentType;
}

const ICONS_BY_TYPE: Record<EstablishmentType, Array<typeof ShieldCheck>> = {
  hospital: [Siren, HeartPulse, Activity, ShieldCheck, FileCheck2, Users],
  clinic: [Stethoscope, FileCheck2, Home, HeartPulse, Clock, Users],
  lab: [TestTube2, Clock, Home, ShieldCheck, FileCheck2, Activity],
};

export function WhyUsSection({ t, type = 'hospital' }: WhyUsSectionProps) {
  const icons = ICONS_BY_TYPE[type];
  return (
    <section
      id="why-us"
      className="scroll-mt-24 py-16 sm:py-22 bg-[#F4F8FC] border-b border-slate-200 no-print"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 space-y-3">
            <p className="text-xs font-bold tracking-wider uppercase text-[#0B5CD6]">
              {t.whyUsKicker}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-[#0F172A] tracking-[-0.02em] leading-[1.15] text-balance">
              {t.whyUsTitle}
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
              {t.whyUsSubtitle}
            </p>
          </Reveal>

          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl divide-y divide-slate-200/80 overflow-hidden shadow-2xs">
            {t.whyUsItems.map((item, idx) => {
              const Icon = icons[idx] || ShieldCheck;
              return (
                <Reveal key={item.number} delayMs={idx * 40}>
                  <article className="group p-5 sm:p-6 flex items-start justify-between gap-4 sm:gap-6 hover:bg-[#F8FAFC] transition-colors">
                    <div className="flex items-start gap-4 sm:gap-5 min-w-0 flex-1">
                      <span className="font-display text-lg sm:text-xl font-extrabold text-[#0B5CD6] tabular-nums w-8 shrink-0 pt-0.5">
                        {item.number}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <h3 className="font-display text-base sm:text-lg font-bold text-[#0F172A]">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`hidden sm:flex w-10 h-10 rounded-lg items-center justify-center shrink-0 ${
                        idx === 0 && type === 'hospital'
                          ? 'bg-rose-50 text-[#DC2626]'
                          : 'bg-[#EFF6FF] text-[#0B5CD6]'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" strokeWidth={2} />
                    </span>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
