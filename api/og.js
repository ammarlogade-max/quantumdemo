const SITE_NAME_FALLBACK = 'Healthcare Rate Card';

const MODE_META = {
  hospital: {
    en: {
      suffix: 'Hospital Tariff Card',
      desc: (loc) =>
        `Official 3-language (Marathi, Hindi, English) hospital tariff card${loc} — room & ICU charges, specialist OPD fees, surgical packages, 24×7 emergency & cashless TPA desk.`,
    },
    mr: {
      suffix: 'हॉस्पिटल दरपत्रक',
      desc: (loc) =>
        `${loc ? `${loc.trim()} येथील ` : ''}रूम व आयसीयू दर, तज्ज्ञ ओपीडी फी, शस्त्रक्रिया पॅकेजेस, २४×७ इमर्जन्सी व कॅशलेस TPA माहिती — अधिकृत ३-भाषिक दरपत्रक.`,
    },
    hi: {
      suffix: 'अस्पताल टैरिफ कार्ड',
      desc: (loc) =>
        `${loc ? `${loc.trim()} में ` : ''}रूम व आईसीयू शुल्क, विशेषज्ञ ओपीडी, सर्जरी पैकेज, 24×7 इमरजेंसी व कैशलेस TPA सुविधा — आधिकारिक 3-भाषिक टैरिफ कार्ड।`,
    },
  },
  clinic: {
    en: {
      suffix: 'Clinic OPD Rate Card',
      desc: (loc) =>
        `Official 3-language (Marathi, Hindi, English) clinic rate card${loc} — doctor consultation fees, minor procedures, ECG/sugar checks & WhatsApp appointment booking.`,
    },
    mr: {
      suffix: 'क्लिनिक ओपीडी दरपत्रक',
      desc: (loc) =>
        `${loc ? `${loc.trim()} येथील ` : ''}डॉक्टर तपासणी फी, नेब्युलायझेशन, ईसीजी, होम व्हिजिट व व्हॉट्सॲप अपॉइंटमेंट बुकिंग — अधिकृत ३-भाषिक दरपत्रक.`,
    },
    hi: {
      suffix: 'क्लिनिक ओपीडी रेट कार्ड',
      desc: (loc) =>
        `${loc ? `${loc.trim()} में ` : ''}डॉक्टर परामर्श शुल्क, माइनर प्रोसीजर, ईसीजी, होम विज़िट व व्हाट्सएप बुकिंग — आधिकारिक 3-भाषिक रेट कार्ड।`,
    },
  },
  lab: {
    en: {
      suffix: 'Pathology Lab Rate Card',
      desc: (loc) =>
        `Official 3-language (Marathi, Hindi, English) pathology lab rate card${loc} — blood tests, full body health packages, doorstep home collection & fast WhatsApp PDF reports.`,
    },
    mr: {
      suffix: 'पॅथॉलॉजी लॅब दरपत्रक',
      desc: (loc) =>
        `${loc ? `${loc.trim()} येथील ` : ''}रक्त तपासण्या, फुल बॉडी चेकअप पॅकेजेस, घरपोच सॅम्पल कलेक्शन व जलद व्हॉट्सॲप PDF रिपोर्ट — अधिकृत ३-भाषिक दरपत्रक.`,
    },
    hi: {
      suffix: 'पैथोलॉजी लैब रेट कार्ड',
      desc: (loc) =>
        `${loc ? `${loc.trim()} में ` : ''}ब्लड टेस्ट, फुल बॉडी हेल्थ पैकेज, होम सैंपल कलेक्शन व व्हाट्सएप PDF रिपोर्ट — आधिकारिक 3-भाषिक रेट कार्ड।`,
    },
  },
};

const DEFAULT_META = {
  title: '3-Language Healthcare Rate Card | Hospital, Clinic & Lab',
  description:
    'Official 3-language (Marathi, Hindi, English) digital rate card for Hospitals, Clinics, and Pathology Labs — transparent charges, print PDF & WhatsApp booking.',
  siteName: SITE_NAME_FALLBACK,
};

function cleanText(raw, maxLen) {
  return String(raw || '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function normalizeType(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (value === 'lab' || value === 'pathology' || value === 'pathlab' || value === 'diagnostics') {
    return 'lab';
  }
  if (value === 'clinic' || value === 'opd' || value === 'polyclinic') {
    return 'clinic';
  }
  if (value === 'hospital') {
    return 'hospital';
  }
  return null;
}

function normalizeLang(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (value === 'mr' || value === 'hi') return value;
  return 'en';
}

export function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function buildOgMeta(params) {
  const get = (key) => {
    if (params instanceof URLSearchParams) return params.get(key);
    const val = params ? params[key] : undefined;
    return Array.isArray(val) ? val[0] : val;
  };

  const rawName = cleanText(get('name'), 100);
  const rawCity = cleanText(get('city'), 60);
  const rawType = normalizeType(get('type'));
  const lang = normalizeLang(get('lang'));

  if (!rawName && !rawType) {
    return { ...DEFAULT_META };
  }

  const resolvedType = rawType || 'hospital';
  const modeStrings = MODE_META[resolvedType][lang];
  const fallbackName =
    resolvedType === 'lab'
      ? 'Pathology & Diagnostic Lab'
      : resolvedType === 'clinic'
        ? 'Family Clinic & Polyclinic'
        : 'Multispeciality Hospital';

  const displayName = rawName || fallbackName;
  const includeCityInTitle =
    rawCity && !displayName.toLowerCase().includes(rawCity.toLowerCase());
  const title = includeCityInTitle
    ? `${displayName} (${rawCity}) | ${modeStrings.suffix}`
    : `${displayName} | ${modeStrings.suffix}`;

  const locationClause = rawCity
    ? lang === 'en'
      ? ` in ${rawCity}`
      : rawCity
    : '';
  const description = modeStrings.desc(locationClause);

  return {
    title,
    description,
    siteName: displayName,
  };
}

export function injectMetaTags(html, meta, canonicalUrl) {
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeSiteName = escapeHtml(meta.siteName || SITE_NAME_FALLBACK);
  const safeUrl = canonicalUrl ? escapeHtml(canonicalUrl) : '';

  const ogTags = [
    `<title>${safeTitle}</title>`,
    `<meta name="description" content="${safeDesc}" />`,
    `<meta property="og:title" content="${safeTitle}" />`,
    `<meta property="og:description" content="${safeDesc}" />`,
    `<meta property="og:site_name" content="${safeSiteName}" />`,
    `<meta property="og:type" content="website" />`,
    safeUrl ? `<meta property="og:url" content="${safeUrl}" />` : '',
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${safeTitle}" />`,
    `<meta name="twitter:description" content="${safeDesc}" />`,
  ]
    .filter(Boolean)
    .join('\n    ');

  let updated = String(html || '');
  updated = updated.replace(/<title>[\s\S]*?<\/title>/i, '');
  updated = updated.replace(/<meta\s+[^>]*name=["']description["'][^>]*>/gi, '');
  updated = updated.replace(/<meta\s+[^>]*property=["']og:(?:title|description|site_name|type|url)["'][^>]*>/gi, '');
  updated = updated.replace(/<meta\s+[^>]*name=["']twitter:(?:card|title|description)["'][^>]*>/gi, '');

  if (/<\/head>/i.test(updated)) {
    return updated.replace(/<\/head>/i, `    ${ogTags}\n  </head>`);
  }
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    ${ogTags}
  </head>
  <body></body>
</html>`;
}

function resolveOrigin(req) {
  const hostHeader = String(
    req.headers?.['x-forwarded-host'] || req.headers?.host || ''
  )
    .split(',')[0]
    .trim();
  const safeHost = /^[a-zA-Z0-9.-]+(:\d+)?$/.test(hostHeader) ? hostHeader : '';
  const protoHeader = String(req.headers?.['x-forwarded-proto'] || 'https')
    .split(',')[0]
    .trim()
    .toLowerCase();
  const proto = protoHeader === 'http' ? 'http' : 'https';
  if (safeHost) return `${proto}://${safeHost}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'https://quantum-solutions-demo.vercel.app';
}

export default async function handler(req, res) {
  const origin = resolveOrigin(req);
  const rawUrl = req.url || '/';
  const parsedUrl = new URL(rawUrl, origin);
  const searchParams = new URLSearchParams(parsedUrl.search);

  // Merge req.query entries if Vercel populated them separately from req.url
  if (req.query && typeof req.query === 'object') {
    for (const [k, v] of Object.entries(req.query)) {
      if (!searchParams.has(k) && v !== undefined) {
        searchParams.set(k, Array.isArray(v) ? String(v[0]) : String(v));
      }
    }
  }

  const meta = buildOgMeta(searchParams);
  const canonicalUrl = `${origin}/${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;

  let baseHtml = '';
  try {
    const htmlRes = await fetch(`${origin}/index.html`, {
      headers: { 'user-agent': 'QDS-Internal-OG/1.0' },
      signal: AbortSignal.timeout(2500),
    });
    if (htmlRes.ok) {
      baseHtml = await htmlRes.text();
    }
  } catch {
    // Fall back to lightweight OG-only HTML below
  }

  const finalHtml = injectMetaTags(baseHtml, meta, canonicalUrl);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=300, s-maxage=300');
  res.status(200).send(finalHtml);
}
