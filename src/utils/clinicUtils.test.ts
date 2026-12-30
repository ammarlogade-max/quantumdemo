import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildClientUrl,
  buildWhatsAppBookingUrl,
  buildWhatsAppHomeCollectionUrl,
  buildWhatsAppPrescriptionUrl,
  buildWhatsAppQuickBookUrl,
  buildWhatsAppReportUrl,
  buildWhatsAppSalesPitchUrl,
  buildWhatsAppShortlistUrl,
  calculateShortlistTotal,
  filterRateItems,
  formatINR,
  getLiveClinicStatus,
  isValidIndianPhone,
  normalizeEstablishmentType,
  normalizeRateItemInput,
  parseClinicParams,
  sanitizePhone,
} from './clinicUtils';
import { RateItem } from '../types/clinic';

const sampleItems: RateItem[] = [
  {
    id: '1',
    category: 'consult',
    rate: 500,
    turnaround: { en: 'Same Visit', mr: 'त्याच वेळी', hi: 'उसी समय' },
    name: {
      en: 'OPD General Consultation',
      mr: 'ओपीडी सामान्य तपासणी',
      hi: 'ओपीडी सामान्य परामर्श',
    },
    description: {
      en: 'Physical exam and prescription',
      mr: 'तपासणी व उपचार सल्ला',
      hi: 'जांच और उपचार परामर्श',
    },
  },
  {
    id: '2',
    category: 'pathology',
    rate: 550,
    turnaround: { en: '6 Hours', mr: '६ तास', hi: '6 घंटे' },
    name: {
      en: 'Thyroid Profile (T3, T4, TSH)',
      mr: 'थायरॉईड प्रोफाईल (T3, T4, TSH)',
      hi: 'थायराइड प्रोफाइल (T3, T4, TSH)',
    },
    description: {
      en: 'Automated hormone panel',
      mr: 'हार्मोन तपासणी',
      hi: 'हार्मोन जांच',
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

test('getLiveClinicStatus computes IST OPD windows accurately', () => {
  // Monday 05:00 UTC = 10:30 IST -> Morning OPD Open
  assert.deepEqual(getLiveClinicStatus(new Date('2026-12-28T05:00:00Z')), {
    isOpen: true,
    labelKey: 'openMorning',
  });
  // Monday 13:00 UTC = 18:30 IST -> Evening OPD Open
  assert.deepEqual(getLiveClinicStatus(new Date('2026-12-28T13:00:00Z')), {
    isOpen: true,
    labelKey: 'openEvening',
  });
  // Monday 09:30 UTC = 15:00 IST -> Lab Only Open
  assert.deepEqual(getLiveClinicStatus(new Date('2026-12-28T09:30:00Z')), {
    isOpen: true,
    labelKey: 'openLabOnly',
  });
  // Monday 18:30 UTC = 00:00 IST -> After Hours
  assert.deepEqual(getLiveClinicStatus(new Date('2026-12-28T18:30:00Z')), {
    isOpen: false,
    labelKey: 'afterHours',
  });
});

test('calculateShortlistTotal sums selected tests cleanly', () => {
  const result = calculateShortlistTotal(sampleItems, ['1', '2']);
  assert.equal(result.count, 2);
  assert.equal(result.total, 1050);
  const empty = calculateShortlistTotal(sampleItems, ['missing']);
  assert.equal(empty.count, 0);
  assert.equal(empty.total, 0);
});

test('normalizeEstablishmentType maps common aliases cleanly', () => {
  assert.equal(normalizeEstablishmentType('lab'), 'lab');
  assert.equal(normalizeEstablishmentType('Pathology'), 'lab');
  assert.equal(normalizeEstablishmentType('hospital'), 'hospital');
  assert.equal(normalizeEstablishmentType('clinic'), 'clinic');
  assert.equal(normalizeEstablishmentType('unknown'), 'clinic');
});

test('parseClinicParams extracts personalized fields and visibility flags', () => {
  const { config, flags, initialLang } = parseClinicParams(
    '?name=Aarogya+Lab&city=Baner,+Pune&phone=9822011223&type=lab&doc=Dr.+Meera+Joshi&preview=client&lang=mr'
  );
  assert.equal(config.name, 'Aarogya Lab');
  assert.equal(config.city, 'Baner, Pune');
  assert.equal(config.phone, '9822011223');
  assert.equal(config.type, 'lab');
  assert.equal(config.doctorName, 'Dr. Meera Joshi');
  assert.equal(flags.hideAdmin, true);
  assert.equal(flags.openAdmin, false);
  assert.equal(flags.hasCustomParams, true);
  assert.equal(initialLang, 'mr');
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
});

test('filterRateItems supports category filter and multilingual search', () => {
  assert.equal(filterRateItems(sampleItems, 'all', '').length, 2);
  assert.equal(filterRateItems(sampleItems, 'pathology', '').length, 1);
  assert.equal(filterRateItems(sampleItems, 'all', 'थायरॉईड').length, 1);
  assert.equal(filterRateItems(sampleItems, 'all', 'थायराइड').length, 1);
  assert.equal(filterRateItems(sampleItems, 'consult', 'thyroid').length, 0);
});

test('formatINR formats Indian locale currency cleanly', () => {
  assert.equal(formatINR(1999), '₹1,999');
  assert.equal(formatINR(500), '₹500');
  assert.equal(formatINR(0), '₹0');
});

test('WhatsApp booking, shortlist, quick-book and sales pitch URLs encode cleanly', () => {
  const cfg = {
    name: 'Sai Clinic',
    type: 'clinic' as const,
    city: 'Pune',
    address: 'Pune',
    phone: '9822011223',
    doctorName: 'Dr. A',
    doctorQualification: 'MBBS',
    doctorExperience: '10 Years',
  };
  const booking = buildWhatsAppBookingUrl(cfg, 'CBC', 350);
  assert.ok(booking.startsWith('https://wa.me/919822011223?text='));
  assert.ok(decodeURIComponent(booking).includes('CBC (₹350)'));

  const shortlist = buildWhatsAppShortlistUrl(cfg, sampleItems);
  assert.ok(decodeURIComponent(shortlist).includes('Estimated Total: ₹1,050'));

  const quick = buildWhatsAppQuickBookUrl(cfg, {
    patientName: 'Amit Patil',
    patientPhone: '9988776655',
    service: 'Full Body Checkup',
    slot: 'Morning (9 AM – 1 PM)',
  });
  assert.ok(decodeURIComponent(quick).includes('Amit Patil'));

  const pitch = buildWhatsAppSalesPitchUrl(cfg, 'https://example.com/?name=Sai+Clinic');
  assert.ok(pitch.startsWith('https://wa.me/919822011223?text='));
  assert.ok(decodeURIComponent(pitch).includes('Quantum Digital Solutions'));

  const report = buildWhatsAppReportUrl(cfg, 'SS-2026-042');
  assert.ok(decodeURIComponent(report).includes('SS-2026-042'));

  const home = buildWhatsAppHomeCollectionUrl(cfg);
  assert.ok(decodeURIComponent(home).includes('Home Blood Sample Collection'));

  const homeWithSlot = buildWhatsAppHomeCollectionUrl(cfg, '06:30–08:00 AM');
  assert.ok(decodeURIComponent(homeWithSlot).includes('06:30–08:00 AM'));

  const rx = buildWhatsAppPrescriptionUrl(cfg);
  assert.ok(rx.startsWith('https://wa.me/919822011223?text='));
  assert.ok(decodeURIComponent(rx).toLowerCase().includes('prescription'));
});

test('normalizeRateItemInput rejects invalid entries and builds valid items', () => {
  assert.equal(normalizeRateItemInput({ nameEn: '  ', category: 'consult', rate: 300 }), null);
  assert.equal(normalizeRateItemInput({ nameEn: 'Vitamin D', category: 'pathology', rate: -10 }), null);
  const created = normalizeRateItemInput({
    nameEn: 'Vitamin B12 Test',
    category: 'pathology',
    rate: 750,
    turnaroundEn: 'Same Day',
  });
  assert.ok(created);
  assert.equal(created?.rate, 750);
  assert.equal(created?.name.en, 'Vitamin B12 Test');
  assert.equal(created?.turnaround.mr, 'त्याच दिवशी');
});
