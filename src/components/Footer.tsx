import { Plus } from 'lucide-react';
import { ClinicConfig } from '../types/clinic';
import { TranslationDict } from '../data/translations';

interface FooterProps {
  config: ClinicConfig;
  t: TranslationDict;
}

export function Footer({ config, t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & Compliance Note */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#0B5CD6] text-white flex items-center justify-center shrink-0">
                <Plus className="w-5 h-5" strokeWidth={2.5} />
              </span>
              <span className="font-display font-bold text-white text-xl tracking-[-0.015em]">
                {config.name}
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {t.footerCompliance}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#93C5FD]">
              {t.footerQuickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <a href="#rate-card" className="hover:text-white transition-colors">
                  {t.navRateCard}
                </a>
              </li>
              <li>
                <a href="#why-us" className="hover:text-white transition-colors">
                  {t.navWhyUs}
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-white transition-colors">
                  {t.navFacility}
                </a>
              </li>
              <li>
                <a href="#reports" className="hover:text-white transition-colors">
                  {t.navReports}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  {t.navContact}
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#93C5FD]">
              {t.footerContact}
            </h3>
            <div className="space-y-1.5 text-sm text-slate-300">
              <p>{config.city}</p>
              <a
                href={`tel:+91${config.phone}`}
                className="block font-display text-lg font-bold text-white hover:text-[#60A5FA] transition-colors tabular-nums"
              >
                +91 {config.phone}
              </a>
              <p className="text-xs text-slate-400 pt-1">{t.utilityHours}</p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center sm:text-left">
          <p>
            &copy; {year} {config.name}. {t.footerRights}
          </p>
          <p>{t.footerPowered}</p>
        </div>
      </div>
    </footer>
  );
}
