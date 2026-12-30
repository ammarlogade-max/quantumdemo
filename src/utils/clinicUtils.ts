import {
  ClinicConfig,
  EstablishmentType,
  Language,
  RateCategory,
  RateItem,
  URLBootFlags,
} from '../types/clinic';

export const DEFAULT_CLINIC_CONFIG: ClinicConfig = {
  name: 'Shree Sai Diagnostics & Clinic',
  type: 'clinic',
  city: 'Kothrud, Pune',
  address: 'Shop 4 & 5, Ground Floor, Near Karve Statue, Kothrud, Pune 411038',
  phone: '9876543210',
  doctorName: 'Dr. Ravi Sharma',
  doctorQualification: 'MBBS, MD (Internal Medicine)',
  doctorExperience: '18+ Years',
};

export const ESTABLISHMENT_MEDIA: Record<
  EstablishmentType,
  { hero: string; secondary: string; heroAlt: string }
> = {
  clinic: {
    hero: '/src/assets/images/clinic_exam_action_1798616820717.jpg',
    secondary: '/src/assets/images/doctor_family_care_1798616822435.jpg',
    heroAlt: 'Doctor checking blood pressure on a smiling patient in a modern Indian clinic',
  },
  lab: {
    hero: '/src/assets/images/pathology_lab_action_1798616820899.jpg',
    secondary: '/src/assets/images/ecg_imaging_suite_1798616821188.jpg',
    heroAlt: 'Lab technician loading blood sample tubes into an automated pathology analyzer',
  },
  hospital: {
    hero: '/src/assets/images/hospital_ward_nurses_1798616821310.jpg',
    secondary: '/src/assets/images/ecg_imaging_suite_1798616821188.jpg',
    heroAlt: 'Doctors and nurse reviewing patient charts in a modern Indian hospital corridor',
  },
};

export const GALLERY_MEDIA = {
  clinicExam: '/src/assets/images/clinic_exam_action_1798616820717.jpg',
  hospitalWard: '/src/assets/images/hospital_ward_nurses_1798616821310.jpg',
  labAction: '/src/assets/images/pathology_lab_action_1798616820899.jpg',
  ecgSuite: '/src/assets/images/ecg_imaging_suite_1798616821188.jpg',
  familyCare: '/src/assets/images/doctor_family_care_1798616822435.jpg',
  homeSample: '/src/assets/images/home_sample_clean_1798618558046.jpg',
  doctorMale: '/src/assets/images/doctor_male_1798615687881.jpg',
  doctorFemale: '/src/assets/images/doctor_female_1798615688198.jpg',
};

export interface LiveClinicStatus {
  isOpen: boolean;
  labelKey: 'openMorning' | 'openEvening' | 'openLabOnly' | 'afterHours';
}

/**
 * Computes real-time clinic OPD/Lab status from IST (UTC+5:30).
 */
export function getLiveClinicStatus(date: Date = new Date()): LiveClinicStatus {
  const istOffsetMinutes = 5 * 60 + 30;
  const utcMinutes = date.getUTCHours() * 60 + date.getUTCMinutes();
  const totalIst = ((utcMinutes + istOffsetMinutes) % 1440 + 1440) % 1440;
  const istDay = new Date(date.getTime() + istOffsetMinutes * 60_000).getUTCDay();

  // Sunday: morning lab collection only (08:00 - 11:30)
  if (istDay === 0) {
    if (totalIst >= 8 * 60 && totalIst < 11 * 60 + 30) {
      return { isOpen: true, labelKey: 'openLabOnly' };
    }
    return { isOpen: false, labelKey: 'afterHours' };
  }

  // Morning OPD: 09:00 - 13:30
  if (totalIst >= 9 * 60 && totalIst < 13 * 60 + 30) {
    return { isOpen: true, labelKey: 'openMorning' };
  }
  // Evening OPD: 17:00 - 21:30
  if (totalIst >= 17 * 60 && totalIst < 21 * 60 + 30) {
    return { isOpen: true, labelKey: 'openEvening' };
  }
  // Lab open window: 07:30 - 20:30
  if (totalIst >= 7 * 60 + 30 && totalIst < 20 * 60 + 30) {
    return { isOpen: true, labelKey: 'openLabOnly' };
  }
  return { isOpen: false, labelKey: 'afterHours' };
}

export function calculateShortlistTotal(
  items: RateItem[],
  selectedIds: string[]
): { count: number; total: number; selectedItems: RateItem[] } {
  const idSet = new Set(selectedIds);
  const selectedItems = items.filter((item) => idSet.has(item.id));
  const total = selectedItems.reduce((sum, item) => sum + item.rate, 0);
  return { count: selectedItems.length, total, selectedItems };
}

export function buildWhatsAppShortlistUrl(
  config: ClinicConfig,
  selectedItems: RateItem[]
): string {
  const phone = sanitizePhone(config.phone);
  const lines = selectedItems.map(
    (item, idx) => `${idx + 1}. ${item.name.en} — ${formatINR(item.rate)}`
  );
  const total = selectedItems.reduce((sum, it) => sum + it.rate, 0);
  const message = [
    `Hello ${config.name} (${config.city}), I would like to book the following services from your online rate card:`,
    '',
    ...lines,
    '',
    `Estimated Total: ${formatINR(total)}`,
    'Please confirm available appointment / home collection slots.',
  ].join('\n');
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppQuickBookUrl(
  config: ClinicConfig,
  payload: {
    patientName: string;
    patientPhone: string;
    service: string;
    slot: string;
  }
): string {
  const phone = sanitizePhone(config.phone);
  const message = [
    `Hello ${config.name} (${config.city}), New Appointment Request:`,
    `• Patient: ${payload.patientName.trim()}`,
    `• Contact: +91 ${sanitizePhone(payload.patientPhone)}`,
    `• Service: ${payload.service}`,
    `• Preferred Slot: ${payload.slot}`,
    '',
    'Please confirm my booking.',
  ].join('\n');
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppReportUrl(
  config: ClinicConfig,
  patientId?: string
): string {
  const phone = sanitizePhone(config.phone);
  const cleanId = (patientId || '').trim();
  const message = cleanId
    ? `Hello ${config.name} (${config.city}), please share my digital PDF test report for Patient ID: ${cleanId}.`
    : `Hello ${config.name} (${config.city}), I would like to request my digital PDF test report on WhatsApp.`;
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppHomeCollectionUrl(
  config: ClinicConfig,
  slot?: string
): string {
  const phone = sanitizePhone(config.phone);
  const cleanSlot = (slot || '').trim();
  const message = cleanSlot
    ? `Hello ${config.name} (${config.city}), I would like to book Home Blood Sample Collection for the ${cleanSlot} slot. Please confirm availability and charges.`
    : `Hello ${config.name} (${config.city}), I would like to book Home Blood Sample Collection. Please share available morning slots and charges.`;
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppPrescriptionUrl(config: ClinicConfig): string {
  const phone = sanitizePhone(config.phone);
  const message = `Hello ${config.name} (${config.city}), I have a doctor's prescription photo to share. Please check the tests and send me the transparent rate card quote.`;
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function sanitizePhone(raw: string): string {
  const digits = (raw || '').replace(/\D/g, '');
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return digits || DEFAULT_CLINIC_CONFIG.phone;
}

export function isValidIndianPhone(raw: string): boolean {
  const digits = (raw || '').replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 12 && digits.startsWith('91'));
}

export function normalizeEstablishmentType(raw: string | null | undefined): EstablishmentType {
  const value = (raw || '').trim().toLowerCase();
  if (value === 'lab' || value === 'pathology' || value === 'pathlab' || value === 'diagnostics') {
    return 'lab';
  }
  if (value === 'hospital' || value === 'multispecialty' || value === 'nursinghome') {
    return 'hospital';
  }
  return 'clinic';
}

export function parseClinicParams(search: string): {
  config: ClinicConfig;
  flags: URLBootFlags;
  initialLang?: Language;
} {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  const name = params.get('name')?.trim();
  const city = params.get('city')?.trim();
  const address = params.get('address')?.trim();
  const phoneRaw = params.get('phone')?.trim();
  const typeRaw = params.get('type');
  const doc = params.get('doc')?.trim();
  const qual = params.get('qual')?.trim();
  const langRaw = params.get('lang')?.trim().toLowerCase();

  const hasCustomParams = Boolean(name || city || address || phoneRaw || typeRaw || doc || qual);

  const config: ClinicConfig = {
    name: name || DEFAULT_CLINIC_CONFIG.name,
    type: typeRaw ? normalizeEstablishmentType(typeRaw) : DEFAULT_CLINIC_CONFIG.type,
    city: city || DEFAULT_CLINIC_CONFIG.city,
    address: address || (city ? `Main Road, ${city}` : DEFAULT_CLINIC_CONFIG.address),
    phone: phoneRaw ? sanitizePhone(phoneRaw) : DEFAULT_CLINIC_CONFIG.phone,
    doctorName: doc || DEFAULT_CLINIC_CONFIG.doctorName,
    doctorQualification: qual || DEFAULT_CLINIC_CONFIG.doctorQualification,
    doctorExperience: DEFAULT_CLINIC_CONFIG.doctorExperience,
  };

  const previewParam = params.get('preview')?.trim().toLowerCase();
  const adminParam = params.get('admin')?.trim().toLowerCase();

  const flags: URLBootFlags = {
    openAdmin: adminParam === 'true' || adminParam === '1',
    hideAdmin: previewParam === 'client' || previewParam === '1',
    hasCustomParams,
  };

  let initialLang: Language | undefined;
  if (langRaw === 'mr' || langRaw === 'hi' || langRaw === 'en') {
    initialLang = langRaw;
  }

  return { config, flags, initialLang };
}

export function buildClientUrl(
  baseUrl: string,
  config: ClinicConfig,
  options?: { clientPreview?: boolean; lang?: Language }
): string {
  const cleanBase = baseUrl.split('?')[0];
  const params = new URLSearchParams();
  params.set('name', config.name.trim() || DEFAULT_CLINIC_CONFIG.name);
  params.set('city', config.city.trim() || DEFAULT_CLINIC_CONFIG.city);
  params.set('phone', sanitizePhone(config.phone));
  params.set('type', config.type);
  if (config.doctorName.trim()) {
    params.set('doc', config.doctorName.trim());
  }
  if (config.doctorQualification.trim() && config.doctorQualification !== DEFAULT_CLINIC_CONFIG.doctorQualification) {
    params.set('qual', config.doctorQualification.trim());
  }
  if (config.address.trim() && config.address !== DEFAULT_CLINIC_CONFIG.address) {
    params.set('address', config.address.trim());
  }
  if (options?.lang && options.lang !== 'en') {
    params.set('lang', options.lang);
  }
  if (options?.clientPreview) {
    params.set('preview', 'client');
  }
  return `${cleanBase}?${params.toString()}`;
}

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function filterRateItems(
  items: RateItem[],
  category: RateCategory | 'all',
  query: string
): RateItem[] {
  const normalizedQuery = (query || '').trim().toLowerCase();
  return items.filter((item) => {
    const matchesCategory = category === 'all' || item.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      item.name.en,
      item.name.mr,
      item.name.hi,
      item.description.en,
      item.description.mr,
      item.description.hi,
      item.category,
      String(item.rate),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function buildWhatsAppBookingUrl(
  config: ClinicConfig,
  serviceName?: string,
  price?: number
): string {
  const phone = sanitizePhone(config.phone);
  const message = serviceName
    ? `Hello ${config.name} (${config.city}), I would like to book: ${serviceName}${
        price !== undefined ? ` (${formatINR(price)})` : ''
      }. Please share available timings.`
    : `Hello ${config.name} (${config.city}), I would like to book an appointment / lab test. Please share available timings.`;
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppSalesPitchUrl(
  config: ClinicConfig,
  shareUrl: string
): string {
  const phone = sanitizePhone(config.phone);
  const message = [
    `नमस्कार! *Quantum Digital Solutions* तर्फे *${config.name} (${config.city})* साठी खास 3-Language (मराठी | हिन्दी | English) Website चा FREE Live Demo तयार केला आहे.`,
    '',
    `महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट विधेयक (२०२६) नुसार तुमचे दरपत्रक ऑनलाइन पाहण्यासाठी येथे क्लिक करा:`,
    shareUrl,
    '',
    `फक्त ₹4,999 एकदाच • ₹0 Advance (आधी डेमो पहा, आवडल्यासच घ्या). कसा वाटला ते नक्की कळवा!`,
  ].join('\n');
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildMapsSearchUrl(config: ClinicConfig): string {
  const q = `${config.name}, ${config.address || config.city}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export function normalizeRateItemInput(input: {
  id?: string;
  nameEn: string;
  nameMr?: string;
  nameHi?: string;
  descEn?: string;
  category: RateCategory;
  rate: number;
  turnaroundEn?: string;
}): RateItem | null {
  const cleanName = input.nameEn.trim();
  const numericRate = Number(input.rate);
  if (!cleanName || !Number.isFinite(numericRate) || numericRate < 0) {
    return null;
  }

  const turnaroundEn = (input.turnaroundEn || 'Same Day').trim() || 'Same Day';
  const nameMr = (input.nameMr || '').trim() || cleanName;
  const nameHi = (input.nameHi || '').trim() || cleanName;
  const descEn = (input.descEn || '').trim() || 'Transparent standardized charge at reception.';

  return {
    id: input.id || `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    category: input.category,
    rate: Math.round(numericRate),
    turnaround: {
      en: turnaroundEn,
      mr: turnaroundEn === 'Same Day' ? 'त्याच दिवशी' : turnaroundEn,
      hi: turnaroundEn === 'Same Day' ? 'उसी दिन' : turnaroundEn,
    },
    name: {
      en: cleanName,
      mr: nameMr,
      hi: nameHi,
    },
    description: {
      en: descEn,
      mr: descEn,
      hi: descEn,
    },
  };
}
