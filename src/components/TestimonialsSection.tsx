import { useState } from 'react';
import { BadgeCheck, Star } from 'lucide-react';
import { Language } from '../types/clinic';
import { TranslationDict } from '../data/translations';
import { Reveal } from './Reveal';

interface TestimonialsSectionProps {
  t: TranslationDict;
  lang: Language;
}

const REVIEW_BADGES: Record<Language, { ratingsLabel: string; verified: string }> = {
  en: { ratingsLabel: '1,240+ Verified Patient Ratings', verified: 'Verified' },
  mr: { ratingsLabel: '१,२४०+ प्रमाणित रुग्ण अभिप्राय', verified: 'प्रमाणित' },
  hi: { ratingsLabel: '1,240+ सत्यापित मरीज़ समीक्षाएं', verified: 'सत्यापित' },
};

export function TestimonialsSection({ t, lang }: TestimonialsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const badges = REVIEW_BADGES[lang];
  const visible = showAll ? t.testimonials : t.testimonials.slice(0, 3);

  if (!t.testimonials.length) return null;

  const getInitials = (name: string) =>
    name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2);

  return (
    <section
      id="reviews"
      className="scroll-mt-24 py-16 sm:py-22 bg-white border-b border-[#E2E8F0] no-print"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#0B5CD6] uppercase">
                <span className="w-5 h-0.5 bg-[#0B5CD6] rounded-full" aria-hidden="true" />
                {t.testimonialsKicker}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] tracking-[-0.02em] leading-[1.14] text-balance">
                {t.testimonialsTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {t.testimonialsSubtitle}
              </p>
            </div>

            {/* Crisp Google-Style Verified 4.9 Rating Summary Box */}
            <div className="inline-flex items-center gap-4 bg-[#F4F8FC] border border-[#E2E8F0] rounded-2xl px-5 py-3.5 shrink-0 self-start lg:self-auto">
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tabular-nums leading-none">
                4.9
                <span className="text-sm font-semibold text-[#64748B] ml-0.5">/5</span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#334155]">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#0B5CD6]" strokeWidth={2.2} />
                  <span>{badges.ratingsLabel}</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Balanced 3-Column Patient Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {visible.map((item, idx) => (
            <Reveal key={item.name} delayMs={idx * 55}>
              <article className="bg-[#F4F8FC] border border-[#E2E8F0] hover:border-[#CBD5E1] rounded-2xl p-6 h-full flex flex-col justify-between gap-5 transition-colors">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {[0, 1, 2, 3, 4].map((starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D9488] bg-[#F0FDFA] border border-[#CCFBF1] px-2 py-0.5 rounded-md">
                      <BadgeCheck className="w-3 h-3" strokeWidth={2.2} />
                      {badges.verified}
                    </span>
                  </div>

                  <p className="text-[14.5px] text-[#1E293B] leading-relaxed">
                    “{item.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#0B5CD6] text-white font-display font-bold text-xs flex items-center justify-center shrink-0">
                    {getInitials(item.name)}
                  </div>
                  <div className="min-w-0 leading-tight">
                    <p className="font-semibold text-sm text-[#0F172A] truncate">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#64748B] truncate mt-0.5">
                      {item.service} · {item.area}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {!showAll && t.testimonials.length > 3 && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center px-5 py-2.5 rounded-xl border border-[#CBD5E1] bg-white hover:border-[#0B5CD6] hover:text-[#0B5CD6] text-xs sm:text-sm font-semibold text-[#0F172A] transition-colors cursor-pointer"
            >
              {t.testimonialsShowAll}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
