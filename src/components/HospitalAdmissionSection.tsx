import { useState } from 'react';
import { BedDouble, Check, Clock, Home, MessageCircle, ShieldCheck } from 'lucide-react';
import { ClinicConfig, EstablishmentType, Language } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import {
  buildWhatsAppAdmissionUrl,
  ESTABLISHMENT_GALLERY_MEDIA,
} from '../utils/clinicUtils';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface HospitalAdmissionSectionProps {
  config: ClinicConfig;
  t: TranslationDict;
  lang: Language;
}

const MODE_OPTIONS: Record<
  EstablishmentType,
  Record<Language, { label: string; options: string[]; tags: string[] }>
> = {
  hospital: {
    en: {
      label: 'Check bed availability & TPA estimate for:',
      options: [
        'General Ward (₹1,500/day)',
        'Semi-Private (₹3,000/day)',
        'Private Deluxe (₹4,800/day)',
        'ICU / Critical Care (₹7,500/day)',
      ],
      tags: ['Major Health TPAs', 'PM-JAY / MJPJAY Desk', 'Mediclaim Pre-Auth', '24×7 Pharmacy'],
    },
    mr: {
      label: 'बेड उपलब्धता व टीपीए (TPA) अंदाजासाठी निवडा:',
      options: [
        'जनरल वॉर्ड (₹१,५००/दिन)',
        'सेमी-प्रायव्हेट (₹३,०००/दिन)',
        'प्रायव्हेट डिलक्स (₹४,८००/दिन)',
        'आयसीयू बेड (₹७,५००/दिन)',
      ],
      tags: ['प्रमुख हेल्थ TPA', 'PM-JAY / MJPJAY सहाय्य', 'कॅशलेस प्री-ऑथो', '२४×७ फार्मसी'],
    },
    hi: {
      label: 'बेड उपलब्धता व टीपीए अनुमान के लिए चुनें:',
      options: [
        'जनरल वार्ड (₹1,500/दिन)',
        'सेमी-प्राइवेट (₹3,000/दिन)',
        'प्राइवेट डीलक्स (₹4,800/दिन)',
        'आईसीयू बेड (₹7,500/दिन)',
      ],
      tags: ['प्रमुख हेल्थ TPA', 'PM-JAY / MJPJAY डेस्क', 'कैशलेस प्री-ऑथ', '24×7 फार्मेसी'],
    },
  },
  clinic: {
    en: {
      label: 'Choose your preferred consultation type:',
      options: [
        'Clinic Walk-In Slot (₹300)',
        'Senior Home Visit (₹600)',
        'Report Follow-Up (₹150)',
        'Vaccination / Nebulization',
      ],
      tags: ['Low Wait Time', 'Senior Care Friendly', 'Digital Rx', '7-Day Follow-Up'],
    },
    mr: {
      label: 'तुमचा पसंतीचा तपासणी प्रकार निवडा:',
      options: [
        'क्लिनिक ओपीडी स्लॉट (₹३००)',
        'ज्येष्ठ होम व्हिजिट (₹६००)',
        'रिपोर्ट फॉलो-अप (₹१५०)',
        'लसीकरण / नेब्युलायझेशन',
      ],
      tags: ['कमी प्रतीक्षा', 'ज्येष्ठांसाठी सोयीचे', 'डिजिटल चिठ्ठी', '७ दिवस फॉलो-अप'],
    },
    hi: {
      label: 'अपनी पसंदीदा जांच सेवा चुनें:',
      options: [
        'क्लिनिक ओपीडी स्लॉट (₹300)',
        'वरिष्ठ होम विज़िट (₹600)',
        'रिपोर्ट फॉलो-अप (₹150)',
        'टीकाकरण / नेबुलाइज़ेशन',
      ],
      tags: ['कम प्रतीक्षा', 'वरिष्ठ अनुकूल', 'डिजिटल पर्ची', '7 दिन फॉलो-अप'],
    },
  },
  lab: {
    en: {
      label: 'Pick a preferred home collection time slot:',
      options: [
        '6:00 – 7:30 AM (Fasting)',
        '7:30 – 9:00 AM (Morning)',
        '9:00 – 11:00 AM (Mid-Morning)',
        '5:00 – 7:00 PM (Evening)',
      ],
      tags: ['Sterile Sealed Kits', 'Cold-Chain Box', 'Free Above ₹999', '2–4 Hr PDF'],
    },
    mr: {
      label: 'घरपोच सॅम्पल कलेक्शनसाठी वेळ निवडा:',
      options: [
        'स. ६:०० – ७:३० (उपाशीपोटी)',
        'स. ७:३० – ९:०० (सकाळ)',
        'स. ९:०० – ११:००',
        'सायं. ५:०० – ७:००',
      ],
      tags: ['निर्जंतुक किट्स', 'कोल्ड-चेन बॉक्स', '₹९९९+ वर मोफत', '२–४ तासांत PDF'],
    },
    hi: {
      label: 'घर पर सैंपल कलेक्शन का समय चुनें:',
      options: [
        'सुबह 6:00 – 7:30 (फास्टिंग)',
        'सुबह 7:30 – 9:00',
        'सुबह 9:00 – 11:00',
        'शाम 5:00 – 7:00',
      ],
      tags: ['स्टेराइल किट', 'कोल्ड-चेन बॉक्स', '₹999+ पर मुफ्त', '2–4 घंटे में PDF'],
    },
  },
};

export function HospitalAdmissionSection({ config, t, lang }: HospitalAdmissionSectionProps) {
  const modeMeta = MODE_OPTIONS[config.type][lang];
  const [selectedIdx, setSelectedIdx] = useState(config.type === 'hospital' ? 2 : 0);
  const safeIdx = selectedIdx < modeMeta.options.length ? selectedIdx : 0;
  const selectedOption = modeMeta.options[safeIdx] || modeMeta.options[0];
  const waHref = buildWhatsAppAdmissionUrl(config, selectedOption);
  const showcaseSrc = ESTABLISHMENT_GALLERY_MEDIA[config.type].showcase;
  const ModeIcon =
    config.type === 'lab' ? Clock : config.type === 'clinic' ? Home : BedDouble;

  return (
    <section
      id="admission"
      className="scroll-mt-24 py-16 sm:py-22 bg-white border-b border-slate-200 no-print"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Mode-Authentic Showcase Photo */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3] shadow-lg shadow-slate-900/5">
              <SafeImage
                src={showcaseSrc}
                alt={t.admissionTitle}
                fallbackTitle={config.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-white/95 backdrop-blur-sm text-[#0F172A] rounded-xl px-4 py-3 border border-slate-200 shadow-md flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#EFF6FF] text-[#0B5CD6] flex items-center justify-center shrink-0">
                  <ModeIcon className="w-4 h-4" strokeWidth={2.2} />
                </span>
                <div className="leading-tight">
                  <div className="text-xs sm:text-[13px] font-bold">{t.admissionCaptionTitle}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{t.admissionCaptionSub}</div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Copy + Interactive Mode Selector */}
          <Reveal delayMs={60} className="lg:col-span-6 space-y-5 order-1 lg:order-2">
            <div className="space-y-2">
              <p className="text-xs font-bold tracking-wider uppercase text-[#0B5CD6]">
                {t.admissionKicker}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.2rem] font-extrabold text-[#0F172A] tracking-[-0.02em] leading-[1.12] text-balance">
                {t.admissionTitle}
              </h2>
            </div>

            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl">
              {t.admissionSubtitle}
            </p>

            <ul className="space-y-2.5 pt-0.5">
              {t.admissionPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-[#0F172A] font-medium"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-emerald-50 text-[#16A34A] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={2.75} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              {modeMeta.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#0F172A] bg-[#EFF6FF] border border-blue-200/70 px-2.5 py-1 rounded-md"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0B5CD6] shrink-0" strokeWidth={2.2} />
                  <span>{tag}</span>
                </span>
              ))}
            </div>

            <div className="bg-[#F4F8FC] border border-slate-200 rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A]">
                <ModeIcon className="w-3.5 h-3.5 text-[#0B5CD6]" strokeWidth={2.2} />
                <span>{modeMeta.label}</span>
              </div>
              <div
                className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2"
                role="group"
                aria-label={modeMeta.label}
              >
                {modeMeta.options.map((option, idx) => {
                  const active = idx === safeIdx;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedIdx(idx)}
                      className={`px-2.5 py-2.5 min-h-[44px] flex items-center justify-center text-center leading-tight rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-normal tabular-nums ${
                        active
                          ? 'bg-[#0B5CD6] text-white border-[#0B5CD6] shadow-xs'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-[#0B5CD6] hover:text-[#0B5CD6]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-1">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold px-6 py-3.5 min-h-[48px] rounded-lg transition-colors text-sm sm:text-[15px] whitespace-nowrap shadow-xs"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2.2} />
                <span>{t.admissionCta}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
