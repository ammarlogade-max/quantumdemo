import { CalendarClock, CheckCircle2, MessageCircle } from 'lucide-react';
import { ClinicConfig, Language } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import { buildWhatsAppBookingUrl, buildWhatsAppReportUrl, GALLERY_MEDIA } from '../utils/clinicUtils';
import { SafeImage } from './SafeImage';
import { Reveal } from './Reveal';

interface FacilitiesAndDoctorsProps {
  config: ClinicConfig;
  t: TranslationDict;
  lang: Language;
}

const COUNSELING_COPY: Record<
  Language,
  {
    kicker: string;
    title: string;
    body: string;
    point1: string;
    point2: string;
    cta: string;
    imgAlt: string;
  }
> = {
  en: {
    kicker: 'Transparent Billing & Counseling',
    title: 'Clear Estimates & Discharge Summaries in Plain Language',
    body: "Hospital stays shouldn't come with confusing bills or sudden surprises. Our doctors and billing coordinators walk your family through treatment plans, TPA approvals, and discharge guidance in Marathi, Hindi, or English.",
    point1: 'Written Pre-Admission Estimate',
    point2: 'Daily Billing Updates',
    cta: 'Speak With Care Coordinator',
    imgAlt: 'Doctor explaining treatment plan clearly to a patient family',
  },
  mr: {
    kicker: 'पारदर्शक बिलिंग व समुपदेशन',
    title: 'अंदाजे खर्च आणि डिस्चार्ज माहिती सोप्या भाषेत',
    body: 'रुग्णालयातील उपचारादरम्यान कोणताही गोंधळ किंवा अचानक खर्च नसावा. आमचे डॉक्टर्स व बिलिंग समन्वयक तुम्हाला मराठी, हिंदी किंवा इंग्रजीत उपचार, टीपीए मंजुरी व डिस्चार्ज मार्गदर्शन स्पष्टपणे देतात.',
    point1: 'ॲडमिशनपूर्वी लेखी अंदाज',
    point2: 'दररोजच्या बिलाचा तपशील',
    cta: 'केअर समन्वयकांशी बोला',
    imgAlt: 'कुटुंबाला उपचार माहिती समजावून सांगणाऱ्या डॉक्टर',
  },
  hi: {
    kicker: 'पारदर्शी बिलिंग व परामर्श',
    title: 'अनुमानित खर्च और डिस्चार्ज जानकारी आसान भाषा में',
    body: 'अस्पताल में भर्ती के दौरान किसी भी भ्रम या अचानक शुल्क की चिंता नहीं। हमारे डॉक्टर और बिलिंग समन्वयक आपको मराठी, हिंदी या अंग्रेजी में उपचार, टीपीए स्वीकृति व डिस्चार्ज सलाह सरल भाषा में समझाते हैं।',
    point1: 'भर्ती से पहले लिखित अनुमान',
    point2: 'दैनिक बिलिंग अपडेट',
    cta: 'केयर समन्वयक से बात करें',
    imgAlt: 'परिवार को उपचार योजना समझाती डॉक्टर',
  },
};

export function FacilitiesAndDoctors({ config, t, lang }: FacilitiesAndDoctorsProps) {
  const counseling = COUNSELING_COPY[lang];
  const galleryCards = [
    {
      src: GALLERY_MEDIA.icuCare,
      spanClass: 'lg:col-span-7',
      aspectClass: 'aspect-[16/10]',
      ...t.galleryItems.icuCare,
    },
    {
      src: GALLERY_MEDIA.modularOt,
      spanClass: 'lg:col-span-5',
      aspectClass: 'aspect-[16/10] lg:aspect-auto lg:h-full',
      ...t.galleryItems.modularOt,
    },
    {
      src: GALLERY_MEDIA.privateRoom,
      spanClass: 'lg:col-span-5',
      aspectClass: 'aspect-[16/10] lg:aspect-auto lg:h-full',
      ...t.galleryItems.privateRoom,
    },
    {
      src: GALLERY_MEDIA.ecgSuite,
      spanClass: 'lg:col-span-7',
      aspectClass: 'aspect-[16/10]',
      ...t.galleryItems.ecgSuite,
    },
  ];

  const doctors = [
    {
      name: config.doctorName,
      qualification: config.doctorQualification,
      role: t.doc1Role,
      experience: config.doctorExperience,
      timing: t.doc1Timing,
      photo: GALLERY_MEDIA.doctorMale,
    },
    {
      name: t.doc2Name,
      qualification: t.doc2Qual,
      role: t.doc2Role,
      experience: t.doc2Exp,
      timing: t.doc2Timing,
      photo: GALLERY_MEDIA.doctorFemale,
    },
  ];

  return (
    <div className="no-print">
      {/* Authoritative Slate Hospital Infrastructure Mosaic */}
      <section
        id="facilities"
        className="scroll-mt-24 py-16 sm:py-22 lg:py-24 bg-[#0F172A] text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-2.5 max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#60A5FA] uppercase">
                  <span className="w-5 h-0.5 bg-[#0B5CD6] rounded-full" aria-hidden="true" />
                  {t.galleryKicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-[-0.02em] leading-[1.15] text-balance">
                  {t.galleryTitle}
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
                {t.gallerySubtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {galleryCards.map((card, idx) => (
              <Reveal key={card.title} delayMs={idx * 55} className={card.spanClass}>
                <figure className="group relative rounded-2xl overflow-hidden bg-slate-900 border border-slate-700/70 h-full">
                  <div className={`w-full overflow-hidden ${card.aspectClass}`}>
                    <SafeImage
                      src={card.src}
                      alt={card.title}
                      fallbackTitle={card.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-[#0F172A]/95 via-[#0F172A]/60 to-transparent">
                    <div className="inline-block text-[11px] font-bold tracking-wider uppercase text-[#5EEAD4]">
                      {card.tag}
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-white mt-1">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-200 mt-1 line-clamp-2 max-w-lg">
                      {card.subtitle}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Senior Consulting Doctors + Family Estimate Walkthrough */}
      <section
        id="doctors"
        className="scroll-mt-24 py-16 sm:py-22 bg-white border-b border-[#E2E8F0]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <Reveal>
              <div className="max-w-2xl space-y-2.5 mb-10">
                <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#0B5CD6] uppercase">
                  <span className="w-5 h-0.5 bg-[#0B5CD6] rounded-full" aria-hidden="true" />
                  {t.doctorsKicker}
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-[-0.02em] leading-[1.15] text-balance">
                  {t.doctorsTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {t.doctorsSubtitle}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {doctors.map((doc, idx) => {
                const waUrl = buildWhatsAppBookingUrl(
                  config,
                  `OPD Consultation with ${doc.name}`
                );
                return (
                  <Reveal key={`${doc.role}-${idx}`} delayMs={idx * 70}>
                    <article className="group bg-[#F4F8FC] rounded-2xl border border-[#E2E8F0] hover:border-[#0B5CD6]/50 hover:shadow-[0_14px_34px_-18px_rgba(11,92,214,0.18)] transition-all duration-200 overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch h-full">
                      <div className="sm:col-span-5 relative aspect-[4/3] sm:aspect-auto sm:min-h-[268px] overflow-hidden bg-[#EFF6FF]">
                        <SafeImage
                          src={doc.photo}
                          alt={doc.name}
                          fallbackTitle={doc.name}
                          objectPosition="object-top"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5 bg-white">
                        <div className="space-y-2.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#EFF6FF] text-[#0B5CD6] text-[11px] font-bold tracking-wide">
                            {doc.role}
                          </span>
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] tracking-[-0.015em]">
                            {doc.name}
                          </h3>
                          <p className="text-sm font-medium text-[#475569]">
                            {doc.qualification}
                          </p>

                          <div className="pt-3.5 border-t border-[#E2E8F0] space-y-2.5 text-xs sm:text-sm text-[#475569]">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[#64748B]">{t.expLabel}</span>
                              <span className="font-bold text-[#0F172A] tabular-nums">
                                {doc.experience}
                              </span>
                            </div>
                            <div className="flex items-start gap-2 text-xs text-[#475569]">
                              <CalendarClock
                                className="w-4 h-4 text-[#0B5CD6] shrink-0 mt-0.5"
                                strokeWidth={2}
                              />
                              <span>
                                <strong className="font-semibold text-[#0F172A]">
                                  {t.opdLabel}:
                                </strong>{' '}
                                {doc.timing}
                              </span>
                            </div>
                          </div>
                        </div>

                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0B5CD6] hover:bg-[#0847A8] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 min-h-[44px] rounded-xl transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                          <span>{t.docBookBtn}</span>
                        </a>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Transparent Billing & Discharge Walkthrough Card */}
          <Reveal delayMs={60}>
            <div className="rounded-2xl bg-[#F4F8FC] border border-[#E2E8F0] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 space-y-5">
                <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#0D9488] uppercase">
                  <span className="w-5 h-0.5 bg-[#0D9488] rounded-full" aria-hidden="true" />
                  {counseling.kicker}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-[-0.02em] leading-[1.18] text-balance">
                  {counseling.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                  {counseling.body}
                </p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold text-[#0F172A] pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488]" strokeWidth={2.2} />
                    {counseling.point1}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#0D9488]" strokeWidth={2.2} />
                    {counseling.point2}
                  </span>
                </div>
                <div className="pt-2">
                  <a
                    href={buildWhatsAppReportUrl(config)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-white hover:bg-[#16A34A] text-[#0F172A] hover:text-white border border-[#CBD5E1] hover:border-[#16A34A] text-xs sm:text-sm font-semibold transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                    <span>{counseling.cta}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px] overflow-hidden bg-[#EFF6FF]">
                <SafeImage
                  src={GALLERY_MEDIA.familyCare}
                  alt={counseling.imgAlt}
                  fallbackTitle={config.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
