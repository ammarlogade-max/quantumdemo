import {
  ClinicConfig,
  EstablishmentType,
  Language,
  RateCategory,
  RateItem,
  URLBootFlags,
} from '../types/clinic';

export const DEFAULT_CLINIC_CONFIG: ClinicConfig = {
  name: 'Shree Sai Multispeciality Hospital',
  type: 'hospital',
  city: 'Kothrud, Pune',
  address: 'Survey No. 48, Karve Road, Near Dashbhuja Temple, Kothrud, Pune 411038',
  phone: '9876543210',
  doctorName: 'Dr. Rajesh Deshmukh',
  doctorQualification: 'MBBS, MS (General Surgery), FMAS',
  doctorExperience: '18+ Years',
};

export const ESTABLISHMENT_MEDIA: Record<
  EstablishmentType,
  { hero: string; secondary: string; heroAlt: string }
> = {
  hospital: {
    hero: '/src/assets/images/hospital_ward_nurses_1798616821310.jpg',
    secondary: '/src/assets/images/hospital_icu_care_1798653322383.jpg',
    heroAlt: 'Doctors and nursing staff walking through a modern Indian hospital ICU and ward wing',
  },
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
};

export const GALLERY_MEDIA = {
  icuCare: '/src/assets/images/hospital_icu_care_1798653322383.jpg',
  modularOt: '/src/assets/images/hospital_modular_ot_1798653322311.jpg',
  privateRoom: '/src/assets/images/hospital_private_room_1798653322949.jpg',
  ecgSuite: '/src/assets/images/ecg_imaging_suite_1798616821188.jpg',
  hospitalWard: '/src/assets/images/hospital_ward_nurses_1798616821310.jpg',
  familyCare: '/src/assets/images/doctor_family_care_1798616822435.jpg',
  doctorMale: '/src/assets/images/doctor_male_1798615687881.jpg',
  doctorFemale: '/src/assets/images/doctor_female_1798615688198.jpg',
};

export interface LiveClinicStatus {
  isOpen: boolean;
  labelKey: 'openMorning' | 'openEvening' | 'openEmergencyOnly' | 'openEmergencyNight';
}

/**
 * Computes live Hospital OPD / 24x7 Emergency status from IST (UTC+5:30).
 */
export function getLiveClinicStatus(date: Date = new Date()): LiveClinicStatus {
  const istOffsetMinutes = 5 * 60 + 30;
  const utcMinutes = date.getUTCHours() * 60 + date.getUTCMinutes();
  const totalIst = ((utcMinutes + istOffsetMinutes) % 1440 + 1440) % 1440;
  const istDay = new Date(date.getTime() + istOffsetMinutes * 60_000).getUTCDay();

  // Sunday: 24x7 emergency always open
  if (istDay === 0) {
    return { isOpen: true, labelKey: 'openEmergencyOnly' };
  }

  // Morning Specialist OPD: 09:00 - 13:30
  if (totalIst >= 9 * 60 && totalIst < 13 * 60 + 30) {
    return { isOpen: true, labelKey: 'openMorning' };
  }
  // Evening Specialist OPD: 17:00 - 21:00
  if (totalIst >= 17 * 60 && totalIst < 21 * 60) {
    return { isOpen: true, labelKey: 'openEvening' };
  }
  // Afternoon IPD/Diagnostics/Emergency: 07:00 - 21:30
  if (totalIst >= 7 * 60 && totalIst < 21 * 60 + 30) {
    return { isOpen: true, labelKey: 'openEmergencyOnly' };
  }
  return { isOpen: true, labelKey: 'openEmergencyNight' };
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
    (item, idx) =>
      `${idx + 1}. ${item.name.en} — ${formatINR(item.rate)}${item.isPerDay ? '/day' : ''}`
  );
  const total = selectedItems.reduce((sum, it) => sum + it.rate, 0);
  const message = [
    `Hello ${config.name} (${config.city}), I would like a tariff estimate / booking for:`,
    '',
    ...lines,
    '',
    `Estimated Base Total: ${formatINR(total)}`,
    'Please confirm room/OPD availability and cashless TPA eligibility.',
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
    `Hello ${config.name} (${config.city}), New Hospital Appointment Request:`,
    `• Patient: ${payload.patientName.trim()}`,
    `• Contact: +91 ${sanitizePhone(payload.patientPhone)}`,
    `• Department / Service: ${payload.service}`,
    `• Preferred Slot: ${payload.slot}`,
    '',
    'Please confirm my OPD token / admission inquiry.',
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
    ? `Hello ${config.name} (${config.city}), please share my digital PDF lab report / discharge summary for UHID / Patient ID: ${cleanId}.`
    : `Hello ${config.name} (${config.city}), I would like to request my digital PDF report or discharge summary on WhatsApp.`;
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppAdmissionUrl(
  config: ClinicConfig,
  roomType?: string
): string {
  const phone = sanitizePhone(config.phone);
  const cleanRoom = (roomType || '').trim();
  const message = cleanRoom
    ? `Hello ${config.name} (${config.city}), I would like to inquire about bed availability, estimated charges, and cashless TPA pre-authorization for: ${cleanRoom}.`
    : `Hello ${config.name} (${config.city}), I would like to inquire about inpatient admission, room availability, and cashless insurance (TPA) process.`;
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppEmergencyUrl(config: ClinicConfig): string {
  const phone = sanitizePhone(config.phone);
  const message = `URGENT — Hello ${config.name} (${config.city}), I need immediate Emergency / Ambulance assistance. Please call me back urgently.`;
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppPrescriptionUrl(config: ClinicConfig): string {
  const phone = sanitizePhone(config.phone);
  const message = `Hello ${config.name} (${config.city}), I have an admission note / doctor's advice to share. Please confirm the estimated hospital package and cashless TPA eligibility.`;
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
  if (value === 'clinic' || value === 'opd' || value === 'polyclinic') {
    return 'clinic';
  }
  return 'hospital';
}

export interface TariffDiffUpdate {
  /** Item id */
  0: string;
  /** Updated rate in INR */
  1: number;
  /** Optional updated English name */
  2?: string;
  /** Optional updated Marathi name */
  3?: string;
  /** Optional updated Hindi name */
  4?: string;
  /** Optional updated category */
  5?: RateCategory;
  /** Optional updated turnaround label */
  6?: string;
}

export interface TariffDiffAddition {
  i: string;
  c: RateCategory;
  r: number;
  en: string;
  mr?: string;
  hi?: string;
  t?: string;
  de?: string;
}

export interface TariffDiff {
  u?: TariffDiffUpdate[];
  d?: string[];
  a?: TariffDiffAddition[];
}

const VALID_RATE_CATEGORIES = new Set<RateCategory>([
  'rooms',
  'consult',
  'procedures',
  'diagnostics',
]);

function bytesToBase64(bytes: Uint8Array): string {
  if (typeof btoa === 'function') {
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }
  return Buffer.from(bytes).toString('base64');
}

function base64ToBytes(base64: string): Uint8Array {
  if (typeof atob === 'function') {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }
  return new Uint8Array(Buffer.from(base64, 'base64'));
}

function toUrlSafeBase64(input: string): string {
  const bytes = new TextEncoder().encode(input);
  return bytesToBase64(bytes).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromUrlSafeBase64(encoded: string): string {
  let b64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) {
    b64 += '=';
  }
  const bytes = base64ToBytes(b64);
  return new TextDecoder().decode(bytes);
}

/**
 * Computes a compact diff between default and current tariff items so custom
 * prices, edits, deletions, and new Marathi/Hindi/English items can travel inside
 * a shareable client URL without a backend database.
 */
export function buildTariffDiff(
  defaultItems: RateItem[],
  currentItems: RateItem[]
): TariffDiff {
  const defaultMap = new Map(defaultItems.map((item) => [item.id, item]));
  const currentMap = new Map(currentItems.map((item) => [item.id, item]));

  const updates: TariffDiffUpdate[] = [];
  const additions: TariffDiffAddition[] = [];
  const deletions: string[] = [];

  for (const def of defaultItems) {
    if (!currentMap.has(def.id)) {
      deletions.push(def.id);
    }
  }

  for (const item of currentItems) {
    const def = defaultMap.get(item.id);
    if (!def) {
      const add: TariffDiffAddition = {
        i: item.id,
        c: item.category,
        r: Math.max(0, Math.round(item.rate)),
        en: item.name.en,
      };
      if (item.name.mr && item.name.mr !== item.name.en) add.mr = item.name.mr;
      if (item.name.hi && item.name.hi !== item.name.en) add.hi = item.name.hi;
      if (item.turnaround.en && item.turnaround.en !== 'Same Day') add.t = item.turnaround.en;
      if (
        item.description.en &&
        item.description.en !== 'Standardized tariff published at hospital reception.'
      ) {
        add.de = item.description.en;
      }
      additions.push(add);
      continue;
    }

    const rateChanged = Math.round(item.rate) !== Math.round(def.rate);
    const enChanged = item.name.en !== def.name.en;
    const mrChanged = item.name.mr !== def.name.mr;
    const hiChanged = item.name.hi !== def.name.hi;
    const catChanged = item.category !== def.category;
    const turnChanged = item.turnaround.en !== def.turnaround.en;

    if (rateChanged || enChanged || mrChanged || hiChanged || catChanged || turnChanged) {
      const entry: TariffDiffUpdate = [item.id, Math.max(0, Math.round(item.rate))];
      if (enChanged || mrChanged || hiChanged || catChanged || turnChanged) {
        entry[2] = enChanged ? item.name.en : undefined;
        entry[3] = mrChanged ? item.name.mr : undefined;
        entry[4] = hiChanged ? item.name.hi : undefined;
        entry[5] = catChanged ? item.category : undefined;
        entry[6] = turnChanged ? item.turnaround.en : undefined;
      }
      updates.push(entry);
    }
  }

  const diff: TariffDiff = {};
  if (updates.length > 0) diff.u = updates;
  if (deletions.length > 0) diff.d = deletions;
  if (additions.length > 0) diff.a = additions;
  return diff;
}

export function countTariffChanges(
  defaultItems: RateItem[],
  currentItems: RateItem[]
): number {
  const diff = buildTariffDiff(defaultItems, currentItems);
  return (diff.u?.length ?? 0) + (diff.d?.length ?? 0) + (diff.a?.length ?? 0);
}

export function encodeTariffDiff(
  defaultItems: RateItem[],
  currentItems: RateItem[]
): string {
  const diff = buildTariffDiff(defaultItems, currentItems);
  if (!diff.u && !diff.d && !diff.a) return '';
  try {
    return toUrlSafeBase64(JSON.stringify(diff));
  } catch {
    return '';
  }
}

export function decodeTariffDiff(encoded: string | null | undefined): TariffDiff | null {
  const trimmed = (encoded || '').trim();
  if (!trimmed) return null;
  try {
    const raw = JSON.parse(fromUrlSafeBase64(trimmed)) as unknown;
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const obj = raw as Record<string, unknown>;
    const diff: TariffDiff = {};

    if (Array.isArray(obj.u)) {
      diff.u = obj.u.filter(
        (entry): entry is TariffDiffUpdate =>
          Array.isArray(entry) &&
          typeof entry[0] === 'string' &&
          typeof entry[1] === 'number' &&
          Number.isFinite(entry[1]) &&
          entry[1] >= 0
      );
    }
    if (Array.isArray(obj.d)) {
      diff.d = obj.d.filter((id): id is string => typeof id === 'string');
    }
    if (Array.isArray(obj.a)) {
      diff.a = obj.a.filter(
        (item): item is TariffDiffAddition =>
          Boolean(item) &&
          typeof item === 'object' &&
          typeof (item as TariffDiffAddition).i === 'string' &&
          typeof (item as TariffDiffAddition).en === 'string' &&
          (item as TariffDiffAddition).en.trim().length > 0 &&
          typeof (item as TariffDiffAddition).r === 'number' &&
          Number.isFinite((item as TariffDiffAddition).r) &&
          (item as TariffDiffAddition).r >= 0 &&
          VALID_RATE_CATEGORIES.has((item as TariffDiffAddition).c)
      );
    }

    if (!diff.u?.length && !diff.d?.length && !diff.a?.length) return null;
    return diff;
  } catch {
    return null;
  }
}

export function applyTariffDiff(
  defaultItems: RateItem[],
  diff: TariffDiff | null
): RateItem[] {
  if (!diff) return defaultItems;
  const deletedSet = new Set(diff.d ?? []);
  const updateMap = new Map((diff.u ?? []).map((entry) => [entry[0], entry]));

  const updatedDefaults = defaultItems
    .filter((item) => !deletedSet.has(item.id))
    .map((item) => {
      const upd = updateMap.get(item.id);
      if (!upd) return item;
      const nextCat =
        upd[5] && VALID_RATE_CATEGORIES.has(upd[5]) ? upd[5] : item.category;
      const nextTurnEn = typeof upd[6] === 'string' && upd[6].trim() ? upd[6].trim() : null;
      return {
        ...item,
        rate: Math.max(0, Math.round(upd[1])),
        category: nextCat,
        name: {
          en: typeof upd[2] === 'string' && upd[2].trim() ? upd[2] : item.name.en,
          mr: typeof upd[3] === 'string' && upd[3].trim() ? upd[3] : item.name.mr,
          hi: typeof upd[4] === 'string' && upd[4].trim() ? upd[4] : item.name.hi,
        },
        turnaround: nextTurnEn
          ? {
              en: nextTurnEn,
              mr: nextTurnEn === 'Same Day' ? 'त्याच दिवशी' : nextTurnEn,
              hi: nextTurnEn === 'Same Day' ? 'उसी दिन' : nextTurnEn,
            }
          : item.turnaround,
      };
    });

  const addedItems: RateItem[] = [];
  for (const add of diff.a ?? []) {
    const normalized = normalizeRateItemInput({
      id: add.i,
      category: add.c,
      rate: add.r,
      nameEn: add.en,
      nameMr: add.mr,
      nameHi: add.hi,
      turnaroundEn: add.t,
      descEn: add.de,
    });
    if (normalized) {
      addedItems.push(normalized);
    }
  }

  return [...addedItems, ...updatedDefaults];
}

export function parseClinicParams(search: string): {
  config: ClinicConfig;
  flags: URLBootFlags;
  initialLang?: Language;
  encodedTariffs?: string;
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
  const encodedTariffs = params.get('tariffs')?.trim() || undefined;

  const hasCustomParams = Boolean(
    name || city || address || phoneRaw || typeRaw || doc || qual || encodedTariffs
  );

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
  const isClientPreview = previewParam === 'client' || previewParam === '1';
  const isAdminMode = (adminParam === 'true' || adminParam === '1') && !isClientPreview;

  // Admin button is hidden by default on the bare domain and every client link.
  // Only visiting /?admin=true reveals and opens the editor drawer.
  const flags: URLBootFlags = {
    openAdmin: isAdminMode,
    hideAdmin: !isAdminMode,
    hasCustomParams,
  };

  let initialLang: Language | undefined;
  if (langRaw === 'mr' || langRaw === 'hi' || langRaw === 'en') {
    initialLang = langRaw;
  }

  return { config, flags, initialLang, encodedTariffs };
}

export function buildClientUrl(
  baseUrl: string,
  config: ClinicConfig,
  options?: { clientPreview?: boolean; lang?: Language; encodedTariffs?: string }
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
  if (
    config.doctorQualification.trim() &&
    config.doctorQualification !== DEFAULT_CLINIC_CONFIG.doctorQualification
  ) {
    params.set('qual', config.doctorQualification.trim());
  }
  if (config.address.trim() && config.address !== DEFAULT_CLINIC_CONFIG.address) {
    params.set('address', config.address.trim());
  }
  if (options?.lang && options.lang !== 'en') {
    params.set('lang', options.lang);
  }
  if (options?.encodedTariffs && options.encodedTariffs.trim()) {
    params.set('tariffs', options.encodedTariffs.trim());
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
    ? `Hello ${config.name} (${config.city}), I would like to book / inquire about: ${serviceName}${
        price !== undefined ? ` (${formatINR(price)})` : ''
      }. Please share available slots and details.`
    : `Hello ${config.name} (${config.city}), I would like to book a Specialist OPD appointment / check room availability. Please share timings.`;
  return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppSalesPitchUrl(
  config: ClinicConfig,
  shareUrl: string
): string {
  const phone = sanitizePhone(config.phone);
  const message = [
    `नमस्कार! *Quantum Digital Solutions* तर्फे *${config.name} (${config.city})* साठी खास 3-Language (मराठी | हिन्दी | English) *Hospital Website & Tariff Card* चा FREE Live Demo तयार केला आहे.`,
    '',
    `महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट विधेयक (२०२६) नुसार तुमचे रूम, ICU, OPD व ऑपरेशन दरपत्रक ऑनलाइन पाहण्यासाठी येथे क्लिक करा:`,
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
  const descEn = (input.descEn || '').trim() || 'Standardized tariff published at hospital reception.';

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
