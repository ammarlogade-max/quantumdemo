import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyTariffDiff,
  buildClientUrl,
  buildWhatsAppAdmissionUrl,
  buildWhatsAppBookingUrl,
  buildWhatsAppEmergencyUrl,
  buildWhatsAppPrescriptionUrl,
  buildWhatsAppQuickBookUrl,
  buildWhatsAppReportUrl,
  buildWhatsAppSalesPitchUrl,
  buildWhatsAppShortlistUrl,
  calculateShortlistTotal,
  countTariffChanges,
  decodeTariffDiff,
  encodeTariffDiff,
  filterRateItems,
  formatINR,
  getLiveClinicStatus,
  isValidIndianPhone,
  normalizeEstablishmentType,
  normalizeRateItemInput,
  parseClinicParams,
  PRESET_CONFIGS,
  sanitizePhone,
} from './clinicUtils';
import { getDefaultRateCard } from '../data/rateCard';
import { getTranslations } from '../data/modeTranslations';
import { RateItem } from '../types/clinic';

const sampleItems: RateItem[] = [
  {
    id: '1',
    category: 'consult',
    rate: 800,
    turnaround: { en: 'By Slot', mr: 'स्लॉटनुसार', hi: 'स्लॉट से' },
    name: {
      en: 'Super-Speciality OPD Consult',
      mr: 'सुपर-स्पेशालिटी ओपीडी तपासणी',
      hi: 'सुपर-स्पेशलिटी ओपीडी परामर्श',
    },
    description: {
      en: 'Senior specialist consultation',
      mr: 'वरिष्ठ तज्ज्ञ डॉक्टर सल्ला',
      hi: 'वरिष्ठ विशेषज्ञ डॉक्टर परामर्श',
    },
  },
  {
    id: '2',
    category: 'rooms',
    rate: 7500,
    isPerDay: true,
    cashlessEligible: true,
    turnaround: { en: 'Per Day', mr: 'प्रति दिन', hi: 'प्रति दिन' },
    name: {
      en: 'ICU / Critical Care Bed',
      mr: 'आयसीयू (ICU) बेड',
      hi: 'आईसीयू (ICU) बेड',
    },
    description: {
      en: 'Glass-bay monitoring bed',
      mr: 'अतिदक्षता विभाग बेड',
      hi: 'क्रिटिकल केयर बेड',
    },
  },
];

test('sanitizePhone keeps last 10 digits or falls back to default', () => {
  assert.equal(sanitizePhone('+91 98765-43210'), '9876543210');
  assert.equal(sanitizePhone('091-9822011223'), '9822011223');
  assert.equal(sanitizePhone(''), '9876543210');
});

test('isValidIndianPhone checks 10-digit and +91 formats', () => {
  assert.equal(isValidIndianPhone('9876543210'), true);
  assert.equal(isValidIndianPhone('+91 98765 43210'), true);
  assert.equal(isValidIndianPhone('12345'), false);
  assert.equal(isValidIndianPhone(''), false);
});

test('getLiveClinicStatus computes IST OPD and 24x7 Emergency windows accurately', () => {
  // Monday 05:00 UTC = 10:30 IST -> Morning Specialist OPD
  assert.deepEqual(getLiveClinicStatus(new Date('2026-12-28T05:00:00Z')), {
    isOpen: true,
    labelKey: 'openMorning',
  });
  // Monday 13:00 UTC = 18:30 IST -> Evening Specialist OPD
  assert.deepEqual(getLiveClinicStatus(new Date('2026-12-28T13:00:00Z')), {
    isOpen: true,
    labelKey: 'openEvening',
  });
  // Monday 09:30 UTC = 15:00 IST -> 24x7 Emergency Open
  assert.deepEqual(getLiveClinicStatus(new Date('2026-12-28T09:30:00Z')), {
    isOpen: true,
    labelKey: 'openEmergencyOnly',
  });
  // Monday 18:30 UTC = 00:00 IST -> 24x7 Night Emergency Open
  assert.deepEqual(getLiveClinicStatus(new Date('2026-12-28T18:30:00Z')), {
    isOpen: true,
    labelKey: 'openEmergencyNight',
  });
});

test('calculateShortlistTotal sums selected hospital tariffs cleanly', () => {
  const result = calculateShortlistTotal(sampleItems, ['1', '2']);
  assert.equal(result.count, 2);
  assert.equal(result.total, 8300);
  const empty = calculateShortlistTotal(sampleItems, ['missing']);
  assert.equal(empty.count, 0);
  assert.equal(empty.total, 0);
});

test('normalizeEstablishmentType defaults to hospital and maps common aliases', () => {
  assert.equal(normalizeEstablishmentType('lab'), 'lab');
  assert.equal(normalizeEstablishmentType('Pathology'), 'lab');
  assert.equal(normalizeEstablishmentType('hospital'), 'hospital');
  assert.equal(normalizeEstablishmentType('clinic'), 'clinic');
  assert.equal(normalizeEstablishmentType('unknown'), 'hospital');
});

test('parseClinicParams hides admin by default and reveals only on ?admin=true', () => {
  const defaults = parseClinicParams('');
  assert.equal(defaults.config.type, 'hospital');
  assert.equal(defaults.flags.hideAdmin, true);
  assert.equal(defaults.flags.openAdmin, false);

  const adminMode = parseClinicParams('?admin=true');
  assert.equal(adminMode.flags.hideAdmin, false);
  assert.equal(adminMode.flags.openAdmin, true);

  const blockedOverride = parseClinicParams('?admin=true&preview=client');
  assert.equal(blockedOverride.flags.hideAdmin, true);
  assert.equal(blockedOverride.flags.openAdmin, false);

  const { config, flags, initialLang, encodedTariffs } = parseClinicParams(
    '?name=Sahyadri+City+Hospital&city=Baner,+Pune&phone=9822011223&type=hospital&doc=Dr.+Patil&lang=mr&tariffs=abc123'
  );
  assert.equal(config.name, 'Sahyadri City Hospital');
  assert.equal(config.city, 'Baner, Pune');
  assert.equal(config.phone, '9822011223');
  assert.equal(config.type, 'hospital');
  assert.equal(config.doctorName, 'Dr. Patil');
  assert.equal(flags.hideAdmin, true);
  assert.equal(flags.openAdmin, false);
  assert.equal(flags.hasCustomParams, true);
  assert.equal(initialLang, 'mr');
  assert.equal(encodedTariffs, 'abc123');
});

test('tariff diff encodes price updates, deletions, and Marathi/Hindi additions into URLs', () => {
  assert.equal(encodeTariffDiff(sampleItems, sampleItems), '');
  assert.equal(countTariffChanges(sampleItems, sampleItems), 0);

  const customAdded = normalizeRateItemInput({
    id: 'custom-vip-1',
    nameEn: 'VIP Suite Room',
    nameMr: 'व्हीआयपी सूट रूम',
    nameHi: 'वीआईपी सुइट रूम',
    category: 'rooms',
    rate: 12000,
    turnaroundEn: 'Per Day',
  })!;

  const edited: RateItem[] = [
    customAdded,
    {
      ...sampleItems[1],
      rate: 9200,
      name: { ...sampleItems[1].name, en: 'Deluxe ICU Bed' },
    },
    // sampleItems[0] deleted
  ];

  assert.equal(countTariffChanges(sampleItems, edited), 3);
  const encoded = encodeTariffDiff(sampleItems, edited);
  assert.ok(encoded.length > 0);
  assert.ok(!/[+/=]/.test(encoded), 'Encoded diff must be URL-safe base64');

  const decoded = decodeTariffDiff(encoded);
  assert.ok(decoded);
  const applied = applyTariffDiff(sampleItems, decoded);
  assert.equal(applied.length, 2);
  assert.equal(applied[0].id, 'custom-vip-1');
  assert.equal(applied[0].name.mr, 'व्हीआयपी सूट रूम');
  assert.equal(applied[0].name.hi, 'वीआईपी सुइट रूम');
  assert.equal(applied[0].rate, 12000);
  assert.equal(applied[1].id, '2');
  assert.equal(applied[1].rate, 9200);
  assert.equal(applied[1].name.en, 'Deluxe ICU Bed');
  assert.equal(applied[1].isPerDay, true);
  assert.equal(applied[1].cashlessEligible, true);

  assert.equal(decodeTariffDiff('%%%not-valid-base64%%%'), null);
  assert.deepEqual(applyTariffDiff(sampleItems, null), sampleItems);

  const url = buildClientUrl(
    'https://quantum-solutions-demo.vercel.app/',
    {
      name: 'Apex Hospital',
      type: 'hospital',
      city: 'Pune',
      address: 'Pune',
      phone: '9876543210',
      doctorName: 'Dr. Joshi',
      doctorQualification: 'MS',
      doctorExperience: '15 Years',
    },
    { clientPreview: true, encodedTariffs: encoded }
  );
  assert.ok(url.includes(`tariffs=${encoded}`));
  assert.ok(!url.includes('admin='));
  assert.equal(parseClinicParams(url.split('?')[1]).flags.hideAdmin, true);
});

test('buildClientUrl creates clean shareable link with optional preview flag', () => {
  const url = buildClientUrl(
    'https://demo.example.com/',
    {
      name: 'Shree Ganesh Hospital',
      type: 'hospital',
      city: 'Nashik',
      address: 'College Road, Nashik',
      phone: '9988776655',
      doctorName: 'Dr. Kulkarni',
      doctorQualification: 'MS (Ortho)',
      doctorExperience: '15+ Years',
    },
    { clientPreview: true }
  );
  assert.match(url, /name=Shree\+Ganesh\+Hospital/);
  assert.match(url, /type=hospital/);
  assert.match(url, /phone=9988776655/);
  assert.match(url, /preview=client/);
  assert.doesNotMatch(url, /tariffs=/);
  assert.doesNotMatch(url, /admin=/);
});

test('filterRateItems supports hospital category filter and multilingual search', () => {
  assert.equal(filterRateItems(sampleItems, 'all', '').length, 2);
  assert.equal(filterRateItems(sampleItems, 'rooms', '').length, 1);
  assert.equal(filterRateItems(sampleItems, 'all', 'आयसीयू').length, 1);
  assert.equal(filterRateItems(sampleItems, 'all', 'आईसीयू').length, 1);
  assert.equal(filterRateItems(sampleItems, 'consult', 'icu').length, 0);
});

test('formatINR formats Indian locale currency cleanly', () => {
  assert.equal(formatINR(58000), '₹58,000');
  assert.equal(formatINR(7500), '₹7,500');
  assert.equal(formatINR(0), '₹0');
});

test('WhatsApp hospital booking, shortlist, admission, emergency and sales pitch URLs encode cleanly', () => {
  const cfg = {
    name: 'Shree Sai Hospital',
    type: 'hospital' as const,
    city: 'Pune',
    address: 'Pune',
    phone: '9822011223',
    doctorName: 'Dr. A',
    doctorQualification: 'MS',
    doctorExperience: '18 Years',
  };
  const booking = buildWhatsAppBookingUrl(cfg, 'ICU / Critical Care Bed', 7500);
  assert.ok(booking.startsWith('https://wa.me/919822011223?text='));
  assert.ok(decodeURIComponent(booking).includes('ICU / Critical Care Bed (₹7,500)'));

  const shortlist = buildWhatsAppShortlistUrl(cfg, sampleItems);
  assert.ok(decodeURIComponent(shortlist).includes('Estimated Base Total: ₹8,300'));
  assert.ok(decodeURIComponent(shortlist).includes('/day'));

  const quick = buildWhatsAppQuickBookUrl(cfg, {
    patientName: 'Amit Patil',
    patientPhone: '9988776655',
    service: 'Cardiology OPD',
    slot: 'Morning (9 AM – 1 PM)',
  });
  assert.ok(decodeURIComponent(quick).includes('Amit Patil'));

  const pitch = buildWhatsAppSalesPitchUrl(cfg, 'https://example.com/?name=Shree+Sai+Hospital');
  assert.ok(pitch.startsWith('https://wa.me/919822011223?text='));
  assert.ok(decodeURIComponent(pitch).includes('Hospital Website & Tariff Card'));

  const report = buildWhatsAppReportUrl(cfg, 'SH-2026-104');
  assert.ok(decodeURIComponent(report).includes('SH-2026-104'));

  const admission = buildWhatsAppAdmissionUrl(cfg, 'Private Deluxe AC Room');
  assert.ok(decodeURIComponent(admission).includes('Private Deluxe AC Room'));

  const emergency = buildWhatsAppEmergencyUrl(cfg);
  assert.ok(decodeURIComponent(emergency).toLowerCase().includes('emergency'));

  const rx = buildWhatsAppPrescriptionUrl(cfg);
  assert.ok(decodeURIComponent(rx).toLowerCase().includes('admission'));
});

test('normalizeRateItemInput rejects invalid entries and builds valid items', () => {
  assert.equal(normalizeRateItemInput({ nameEn: '  ', category: 'consult', rate: 300 }), null);
  assert.equal(normalizeRateItemInput({ nameEn: 'ICU Bed', category: 'rooms', rate: -10 }), null);
  const created = normalizeRateItemInput({
    nameEn: 'Deluxe Suite Room',
    category: 'rooms',
    rate: 6500,
    turnaroundEn: 'Same Day',
  });
  assert.ok(created);
  assert.equal(created?.rate, 6500);
  assert.equal(created?.name.en, 'Deluxe Suite Room');
  assert.equal(created?.turnaround.mr, 'त्याच दिवशी');
});

test('3-in-1 establishment presets, rate cards, translations, and sales pitch URLs switch cleanly', () => {
  // URL params auto-select preset defaults for Clinic and Pathology Lab
  const clinicBoot = parseClinicParams('?type=clinic');
  assert.equal(clinicBoot.config.type, 'clinic');
  assert.equal(clinicBoot.config.name, PRESET_CONFIGS.clinic.name);
  assert.equal(clinicBoot.flags.hideAdmin, true);

  const labBoot = parseClinicParams('?type=lab');
  assert.equal(labBoot.config.type, 'lab');
  assert.equal(labBoot.config.name, PRESET_CONFIGS.lab.name);
  assert.equal(labBoot.flags.hideAdmin, true);

  // Explicit client brand overrides preset defaults while keeping mode
  const customLab = parseClinicParams(
    '?type=lab&name=Apex+Diagnostics&city=Thane&phone=9811223344&preview=client'
  );
  assert.equal(customLab.config.type, 'lab');
  assert.equal(customLab.config.name, 'Apex Diagnostics');
  assert.equal(customLab.config.city, 'Thane');
  assert.equal(customLab.config.phone, '9811223344');

  // Distinct rate cards per mode, and zero-diff encoding against each mode's own base card
  const hospitalCard = getDefaultRateCard('hospital');
  const clinicCard = getDefaultRateCard('clinic');
  const labCard = getDefaultRateCard('lab');
  assert.ok(hospitalCard.length >= 20);
  assert.ok(clinicCard.length >= 14);
  assert.ok(labCard.length >= 16);
  assert.notEqual(hospitalCard[0].id, clinicCard[0].id);
  assert.notEqual(clinicCard[0].id, labCard[0].id);
  assert.equal(encodeTariffDiff(labCard, labCard), '');
  assert.equal(encodeTariffDiff(clinicCard, clinicCard), '');

  // Translations adapt across EN, MR, HI
  const hEn = getTranslations('hospital', 'en');
  const cEn = getTranslations('clinic', 'en');
  const lEn = getTranslations('lab', 'en');
  assert.notEqual(hEn.rateTitle, cEn.rateTitle);
  assert.notEqual(cEn.rateTitle, lEn.rateTitle);
  assert.ok(lEn.categories.consult.toLowerCase().includes('blood'));
  assert.ok(cEn.categories.consult.toLowerCase().includes('doctor'));

  const lMr = getTranslations('lab', 'mr');
  const cHi = getTranslations('clinic', 'hi');
  assert.notEqual(lMr.rateTitle, lEn.rateTitle);
  assert.notEqual(cHi.rateTitle, cEn.rateTitle);

  // WhatsApp sales pitch adapts copy per establishment type
  const labPitch = decodeURIComponent(
    buildWhatsAppSalesPitchUrl(customLab.config, 'https://quantum-solutions-demo.vercel.app/?type=lab')
  );
  assert.ok(labPitch.includes('Pathology Lab Website & Test Rate Card'));

  const clinicPitch = decodeURIComponent(
    buildWhatsAppSalesPitchUrl(PRESET_CONFIGS.clinic, 'https://quantum-solutions-demo.vercel.app/?type=clinic')
  );
  assert.ok(clinicPitch.includes('Clinic Website & OPD Rate Card'));
});

test('dynamic WhatsApp Open Graph meta generator renders exact client title, type, and escapes HTML', async () => {
  const { buildOgMeta, injectMetaTags, escapeHtml } = await import('../../api/og.js');

  const labMeta = buildOgMeta(
    new URLSearchParams(
      'name=LifeLine+Neral&city=Neral%2C+Raigad&phone=9876543210&type=lab&doc=Dr.+Amjad+Logade&preview=client'
    )
  );
  assert.equal(labMeta.title, 'LifeLine Neral (Neral, Raigad) | Pathology Lab Rate Card');
  assert.ok(labMeta.description.includes('blood tests'));
  assert.ok(!labMeta.title.includes('Shree Sai'));
  assert.ok(!labMeta.description.includes('ICU'));

  const clinicMeta = buildOgMeta(
    new URLSearchParams('name=Care+Plus+Clinic&city=Thane&type=clinic&lang=mr')
  );
  assert.equal(clinicMeta.title, 'Care Plus Clinic (Thane) | क्लिनिक ओपीडी दरपत्रक');
  assert.ok(clinicMeta.description.includes('Thane'));

  const hospitalMeta = buildOgMeta(
    new URLSearchParams('name=Apex+Hospital&city=Pune&type=hospital')
  );
  assert.equal(hospitalMeta.title, 'Apex Hospital (Pune) | Hospital Tariff Card');
  assert.ok(hospitalMeta.description.includes('ICU'));

  const defaultMeta = buildOgMeta(new URLSearchParams(''));
  assert.equal(defaultMeta.title, '3-Language Healthcare Rate Card | Hospital, Clinic & Lab');
  assert.ok(!defaultMeta.title.includes('Shree Sai'));

  const xssMeta = buildOgMeta(
    new URLSearchParams('name=<script>alert(1)</script>&type=lab')
  );
  const sampleHtml = '<html><head><title>Old</title><meta property="og:title" content="Old" /><meta name="description" content="Old" /></head><body><div id="root"></div></body></html>';
  const injected = injectMetaTags(sampleHtml, xssMeta, 'https://quantum-solutions-demo.vercel.app/?type=lab');
  assert.ok(!injected.includes('<script>alert(1)</script>'));
  assert.ok(injected.includes(escapeHtml('<script>alert(1)</script>')));
  assert.equal((injected.match(/<title>/gi) || []).length, 1);
  assert.equal((injected.match(/property="og:title"/gi) || []).length, 1);
  assert.ok(injected.includes('<div id="root"></div>'));
});

