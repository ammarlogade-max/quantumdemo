import { EstablishmentType, Language, RateItem } from '../types/clinic';

export const DEFAULT_RATE_CARD: RateItem[] = [
  // 1. Room & ICU Tariffs (Core Maharashtra Clinical Establishments Bill 2026 Hospital Schedule)
  {
    id: 'room-general',
    category: 'rooms',
    rate: 1500,
    isPerDay: true,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: 'Per Day', mr: 'प्रति दिन', hi: 'प्रति दिन' },
    name: {
      en: 'General Ward Bed',
      mr: 'जनरल वॉर्ड बेड',
      hi: 'जनरल वार्ड बेड',
    },
    description: {
      en: 'Shared air-cooled ward with 24×7 nursing station & central oxygen line',
      mr: '२४×७ नर्सिंग सेवा व ऑक्सिजन लाईनसह स्वच्छ जनरल वॉर्ड बेड',
      hi: '24×7 नर्सिंग देखभाल और ऑक्सीजन लाइन सहित स्वच्छ जनरल वार्ड बेड',
    },
  },
  {
    id: 'room-semi-private',
    category: 'rooms',
    rate: 3000,
    isPerDay: true,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: 'Per Day', mr: 'प्रति दिन', hi: 'प्रति दिन' },
    name: {
      en: 'Semi-Private Twin Sharing Room',
      mr: 'सेमी-प्रायव्हेट रूम (ट्विन शेअरिंग)',
      hi: 'सेमी-प्राइवेट ट्विन शेयरिंग रूम',
    },
    description: {
      en: 'AC twin-sharing room with privacy curtain, attendant chair & attached bath',
      mr: 'एसी रूम, प्रायव्हसी पडदा, नातेवाईक खुर्ची व स्वतंत्र बाथरूम',
      hi: 'एसी ट्विन शेयरिंग कमरा, प्राइवेसी कर्टेन, अटेंडेंट कुर्सी व अटैच बाथ',
    },
  },
  {
    id: 'room-private-deluxe',
    category: 'rooms',
    rate: 4800,
    isPerDay: true,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: 'Per Day', mr: 'प्रति दिन', hi: 'प्रति दिन' },
    name: {
      en: 'Private Deluxe AC Room',
      mr: 'प्रायव्हेट डिलक्स एसी रूम',
      hi: 'प्राइवेट डीलक्स एसी रूम',
    },
    description: {
      en: 'Single motorized bed, vitals monitor, attendant sofa-bed & dedicated bath',
      mr: 'स्वतंत्र मोटाराइज्ड बेड, मॉनिटर, नातेवाईक सोफा-बेड व एसी सुविधा',
      hi: 'सिंगल मोटराइज्ड बेड, मॉनिटर, अटेंडेंट सोफा-बेड व स्वतंत्र बाथरूम',
    },
  },
  {
    id: 'room-icu',
    category: 'rooms',
    rate: 7500,
    isPerDay: true,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: 'Per Day', mr: 'प्रति दिन', hi: 'प्रति दिन' },
    name: {
      en: 'ICU / Critical Care Bed',
      mr: 'आयसीयू (ICU) अतिदक्षता विभाग बेड',
      hi: 'आईसीयू (ICU) क्रिटिकल केयर बेड',
    },
    description: {
      en: 'Glass-bay isolation bed, multipara monitor, intensivist & 1:1 nursing care',
      mr: 'काचेचे स्वतंत्र केबिन, मल्टिपॅरा मॉनिटर व २४ तास तज्ज्ञ डॉक्टरांची देखरेख',
      hi: 'ग्लास-बे आइसोलेशन बेड, मल्टीपैरा मॉनिटर व 1:1 क्रिटिकल केयर नर्सिंग',
    },
  },
  {
    id: 'room-hdu-nicu',
    category: 'rooms',
    rate: 5500,
    isPerDay: true,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: 'Per Day', mr: 'प्रति दिन', hi: 'प्रति दिन' },
    name: {
      en: 'HDU / Neonatal ICU (NICU) Bay',
      mr: 'एचडीयू / नवजात शिशु आयसीयू (NICU)',
      hi: 'एचडीयू / नवजात शिशु आईसीयू (NICU)',
    },
    description: {
      en: 'Step-down high dependency care or radiant warmer NICU observation bay',
      mr: 'हाय डिपेंडन्सी केअर किंवा नवजात बाळांसाठी वॉर्मरसह विशेष देखभाल',
      hi: 'स्टेप-डाउन हाई डिपेंडेंसी केयर या नवजात के लिए वार्मर युक्त NICU बे',
    },
  },
  {
    id: 'room-emergency',
    category: 'rooms',
    rate: 1200,
    cashlessEligible: false,
    featuredFor: ['hospital'],
    turnaround: { en: 'Up to 6 Hrs', mr: '६ तासांपर्यंत', hi: '6 घंटे तक' },
    name: {
      en: 'Emergency / Casualty Observation Bay',
      mr: 'इमर्जन्सी व कॅज्युअल्टी निरीक्षण बेड',
      hi: 'इमरजेंसी / कैज़ुअल्टी ऑब्ज़र्वेशन बे',
    },
    description: {
      en: 'Immediate triage, IV stabilization, vitals & emergency physician review',
      mr: 'तातडीचे प्रथमोपचार, सलाईन, मॉनिटरिंग व इमर्जन्सी डॉक्टर तपासणी',
      hi: 'तत्काल ट्राइएज, आईवी स्टेबिलाइज़ेशन, मॉनिटरिंग व इमरजेंसी डॉक्टर जांच',
    },
  },

  // 2. Specialist OPD Consultations
  {
    id: 'consult-general',
    category: 'consult',
    rate: 500,
    cashlessEligible: false,
    featuredFor: ['hospital'],
    turnaround: { en: 'Same Visit', mr: 'त्याच वेळी', hi: 'उसी समय' },
    name: {
      en: 'General Medicine (MD Physician)',
      mr: 'जनरल मेडिसिन (MD फिजिशियन)',
      hi: 'जनरल मेडिसिन (MD फिजिशियन)',
    },
    description: {
      en: 'Fever, diabetes, BP, thyroid & comprehensive adult internal medicine consult',
      mr: 'ताप, मधुमेह, रक्तदाब, थायरॉईड व सर्वसाधारण आजारांवर तज्ज्ञ सल्ला',
      hi: 'बुखार, मधुमेह, बीपी, थायराइड व सामान्य वयस्क रोगों का परामर्श',
    },
  },
  {
    id: 'consult-specialist',
    category: 'consult',
    rate: 800,
    cashlessEligible: false,
    featuredFor: ['hospital'],
    turnaround: { en: 'By Slot', mr: 'स्लॉटनुसार', hi: 'स्लॉट से' },
    name: {
      en: 'Super-Speciality OPD (Cardio / Ortho / Gynae)',
      mr: 'सुपर-स्पेशालिटी ओपीडी (हृदय / अस्थिरोग / स्त्रीरोग)',
      hi: 'सुपर-स्पेशलिटी ओपीडी (हृदय / ऑर्थो / स्त्रीरोग)',
    },
    description: {
      en: 'Senior consultant evaluation with treatment plan & digital prescription',
      mr: 'वरिष्ठ तज्ज्ञ डॉक्टरांकडून सविस्तर तपासणी व उपचार आराखडा',
      hi: 'वरिष्ठ विशेषज्ञ डॉक्टर द्वारा विस्तृत जांच व उपचार योजना',
    },
  },
  {
    id: 'consult-pediatric',
    category: 'consult',
    rate: 600,
    cashlessEligible: false,
    featuredFor: ['hospital'],
    turnaround: { en: 'Same Visit', mr: 'त्याच वेळी', hi: 'उसी समय' },
    name: {
      en: 'Pediatrics & Immunization Consult',
      mr: 'बालरोग तपासणी व लसीकरण सल्ला',
      hi: 'बाल रोग परामर्श व टीकाकरण',
    },
    description: {
      en: 'Newborn to teen care, growth tracking & scheduled vaccination guidance',
      mr: 'नवजात बाळापासून किशोरवयीनांपर्यंत तपासणी व लसीकरण मार्गदर्शन',
      hi: 'नवजात से किशोर तक देखभाल, ग्रोथ ट्रैकिंग व टीकाकरण सलाह',
    },
  },
  {
    id: 'consult-emergency-night',
    category: 'consult',
    rate: 1000,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '24×7 On-Call', mr: '२४×७ उपलब्ध', hi: '24×7 उपलब्ध' },
    name: {
      en: 'Night / Emergency Doctor Consultation',
      mr: 'रात्रीची / इमर्जन्सी डॉक्टर तपासणी',
      hi: 'रात्रि / इमरजेंसी डॉक्टर परामर्श',
    },
    description: {
      en: 'Immediate after-hours physician assessment inside casualty wing',
      mr: 'रात्रीच्या वेळी कॅज्युअल्टी विभागात तात्काळ तज्ज्ञ डॉक्टर उपलब्ध',
      hi: 'रात के समय कैज़ुअल्टी विंग में तत्काल डॉक्टर मूल्यांकन',
    },
  },

  // 3. Surgery, Maternity & Key Procedures (Base Hospital Packages)
  {
    id: 'proc-normal-delivery',
    category: 'procedures',
    rate: 32000,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '2 Days Stay', mr: '२ दिवस मुक्काम', hi: '2 दिन का स्टे' },
    name: {
      en: 'Normal Delivery Package (General/Semi)',
      mr: 'नॉर्मल प्रसूती पॅकेज',
      hi: 'नॉर्मल डिलीवरी पैकेज',
    },
    description: {
      en: 'Labour room, gynaecologist fee, nursing, newborn check & 2-day stay',
      mr: 'लेबर रूम, स्त्रीरोग तज्ज्ञ फी, नर्सिंग, बाळाची तपासणी व २ दिवस रूम',
      hi: 'लेबर रूम, स्त्रीरोग विशेषज्ञ फीस, नर्सिंग, शिशु जांच व 2 दिन स्टे',
    },
  },
  {
    id: 'proc-csection',
    category: 'procedures',
    rate: 58000,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '4 Days Stay', mr: '४ दिवस मुक्काम', hi: '4 दिन का स्टे' },
    name: {
      en: 'LSCS (Caesarean Delivery) Package',
      mr: 'सिझेरियन प्रसूती (LSCS) पॅकेज',
      hi: 'सिजेरियन डिलीवरी (LSCS) पैकेज',
    },
    description: {
      en: 'Modular OT, surgeon & anesthetist team, recovery & 4-day ward stay',
      mr: 'मॉड्युलर ओटी, सर्जन-भूलतज्ज्ञ टीम, केअर व ४ दिवस मुक्काम',
      hi: 'मॉड्यूलर ओटी, सर्जन व एनेस्थेटिस्ट टीम, रिकवरी व 4 दिन स्टे',
    },
  },
  {
    id: 'proc-lap-appendectomy',
    category: 'procedures',
    rate: 45000,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '2–3 Days Stay', mr: '२–३ दिवस मुक्काम', hi: '2–3 दिन का स्टे' },
    name: {
      en: 'Laparoscopic Appendectomy',
      mr: 'दुर्बिणीद्वारे अपेंडिक्स ऑपरेशन',
      hi: 'लैप्रोस्कोपिक अपेंडिक्स ऑपरेशन',
    },
    description: {
      en: 'Keyhole minimally invasive surgery with faster recovery & OT charges',
      mr: 'कमी चीर व जलद बरे होणारे आधुनिक दुर्बिण अपेंडिक्स शस्त्रक्रिया पॅकेज',
      hi: 'कम चीरे व तेज़ रिकवरी वाली आधुनिक दूरबीन अपेंडिक्स सर्जरी पैकेज',
    },
  },
  {
    id: 'proc-lap-chole',
    category: 'procedures',
    rate: 55000,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '2–3 Days Stay', mr: '२–३ दिवस मुक्काम', hi: '2–3 दिन का स्टे' },
    name: {
      en: 'Laparoscopic Gallbladder (Cholecystectomy)',
      mr: 'दुर्बिणीद्वारे पित्ताशय शस्त्रक्रिया',
      hi: 'लैप्रोस्कोपिक पित्ताशय (गॉलब्लैडर) सर्जरी',
    },
    description: {
      en: 'Modular OT, surgeon & anesthesia fees, standard consumables & stay',
      mr: 'पित्ताशयातील खड्यांसाठी सुरक्षित दुर्बिण शस्त्रक्रिया पॅकेज',
      hi: 'पित्ताशय की पथरी हेतु सुरक्षित दूरबीन सर्जरी व वार्ड स्टे पैकेज',
    },
  },
  {
    id: 'proc-dialysis',
    category: 'procedures',
    rate: 2200,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '4 Hrs Session', mr: '४ तास सत्र', hi: '4 घंटे का सत्र' },
    name: {
      en: 'Hemodialysis Session (4 Hours)',
      mr: 'डायलिसिस सत्र (४ तास)',
      hi: 'हीमोडायलिसिस सत्र (4 घंटे)',
    },
    description: {
      en: 'Single-use sterile dialyzer monitoring under nephrologist supervision',
      mr: 'नेफ्रोलॉजिस्टच्या देखरेखीखाली सुरक्षित व स्वच्छ डायलिसिस सुविधा',
      hi: 'नेफ्रोलॉजिस्ट की निगरानी में सुरक्षित सिंगल-यूज़ डायलिसिस सेवा',
    },
  },
  {
    id: 'proc-minor-ot',
    category: 'procedures',
    rate: 1800,
    cashlessEligible: false,
    featuredFor: ['hospital'],
    turnaround: { en: 'Daycare', mr: 'डे-केअर', hi: 'डे-केयर' },
    name: {
      en: 'Minor OT Procedure / Wound Suturing',
      mr: 'मायनर ओटी / टाके व ड्रेसिंग',
      hi: 'माइनर ओटी / टांके व ड्रेसिंग',
    },
    description: {
      en: 'Sterile dressing, abscess drainage, suturing or foreign body removal',
      mr: 'जखम स्वच्छता, टाके घालणे व छोटे डे-केअर उपचार',
      hi: 'स्टेराइल ड्रेसिंग, टांके लगाना या छोटी डे-केयर प्रक्रिया',
    },
  },

  // 4. Diagnostics, Radiology & In-House Lab
  {
    id: 'diag-ecg',
    category: 'diagnostics',
    rate: 350,
    cashlessEligible: false,
    featuredFor: ['hospital'],
    turnaround: { en: '15 Mins', mr: '१५ मिनिटे', hi: '15 मिनट' },
    name: {
      en: '12-Lead Digital ECG',
      mr: '१२-लीड डिजिटल ईसीजी (ECG)',
      hi: '12-लीड डिजिटल ईसीजी (ECG)',
    },
    description: {
      en: 'Computerized cardiac rhythm tracing with printed physician strip',
      mr: 'हृदयाच्या ठोक्यांची तात्काळ संगणकीकृत तपासणी व प्रिंट रिपोर्ट',
      hi: 'हृदय की धड़कन की तुरंत कंप्यूटरीकृत जांच व प्रिंट रिपोर्ट',
    },
  },
  {
    id: 'diag-xray',
    category: 'diagnostics',
    rate: 500,
    cashlessEligible: false,
    featuredFor: ['hospital'],
    turnaround: { en: '30 Mins', mr: '३० मिनिटे', hi: '30 मिनट' },
    name: {
      en: 'Digital X-Ray (Chest / Spine / Limb)',
      mr: 'डिजिटल एक्स-रे (छाती / हाड)',
      hi: 'डिजिटल एक्स-रे (छाती / हड्डी)',
    },
    description: {
      en: 'Low-dose digital radiograph with radiologist reporting',
      mr: 'कमी रेडिएशन असलेला स्पष्ट एक्स-रे आणि रेडिओलॉजिस्ट रिपोर्ट',
      hi: 'कम रेडिएशन वाला स्पष्ट डिजिटल एक्स-रे व रेडियोलॉजिस्ट रिपोर्ट',
    },
  },
  {
    id: 'diag-usg',
    category: 'diagnostics',
    rate: 1400,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '1 Hour', mr: '१ तास', hi: '1 घंटा' },
    name: {
      en: 'Ultrasound (Abdomen & Pelvis)',
      mr: 'सोनोग्राफी (पोट व ओटीपोट)',
      hi: 'अल्ट्रासाउंड (पेट व पेल्विस)',
    },
    description: {
      en: 'High-resolution diagnostic sonography by MD Radiologist',
      mr: 'तज्ज्ञ रेडिओलॉजिस्टद्वारे उच्च दर्जाची सोनोग्राफी तपासणी',
      hi: 'योग्य एमडी रेडियोलॉजिस्ट द्वारा उच्च रिज़ॉल्यूशन सोनोग्राफी',
    },
  },
  {
    id: 'diag-echo',
    category: 'diagnostics',
    rate: 2200,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '2 Hours', mr: '२ तास', hi: '2 घंटे' },
    name: {
      en: '2D Echo & Color Doppler Study',
      mr: '२डी इको व कलर डॉप्लर चाचणी',
      hi: '2D इको व कलर डॉपलर जांच',
    },
    description: {
      en: 'Complete cardiac chamber & valve evaluation by cardiologist',
      mr: 'हृदयरोग तज्ज्ञांकडून हृदयाचे पंपिंग व झडपांची सविस्तर तपासणी',
      hi: 'हृदय रोग विशेषज्ञ द्वारा हार्ट पंपिंग व वाल्व की विस्तृत जांच',
    },
  },
  {
    id: 'diag-ct-brain',
    category: 'diagnostics',
    rate: 2800,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '2 Hours', mr: '२ तास', hi: '2 घंटे' },
    name: {
      en: 'CT Scan Brain (Plain)',
      mr: 'सीटी स्कॅन ब्रेन (प्लेन)',
      hi: 'सीटी स्कैन ब्रेन (प्लेन)',
    },
    description: {
      en: 'Rapid neuro-trauma & stroke evaluation with digital film & report',
      mr: 'डोकेदुखी, स्ट्रोक व अपघात निदानासाठी जलद सीटी स्कॅन तपासणी',
      hi: 'स्ट्रोक व न्यूरो-ट्रॉमा के त्वरित निदान हेतु डिजिटल सीटी स्कैन',
    },
  },
  {
    id: 'diag-cbc-fever',
    category: 'diagnostics',
    rate: 950,
    cashlessEligible: true,
    featuredFor: ['hospital'],
    turnaround: { en: '3 Hours', mr: '३ तास', hi: '3 घंटे' },
    name: {
      en: 'Hospital In-House Fever Panel (CBC + Dengue)',
      mr: 'इन-हाऊस फिव्हर पॅनेल (CBC + डेंग्यू)',
      hi: 'इन-हाउस फीवर पैनल (CBC + डेंगू)',
    },
    description: {
      en: 'Priority inpatient/OPD fever screening processed inside hospital lab',
      mr: 'तातडीच्या निदानासाठी हॉस्पिटल लॅबमध्ये जलद ताप तपासणी पॅनेल',
      hi: 'तत्काल निदान हेतु अस्पताल लैब में तीव्र बुखार जांच पैनल',
    },
  },
];

// Authentic Family Clinic / Polyclinic Rate Card (OPD-First)
export const CLINIC_RATE_CARD: RateItem[] = [
  // Doctor Consultations ('consult')
  {
    id: 'clinic-consult-gp',
    category: 'consult',
    rate: 300,
    featuredFor: ['clinic'],
    turnaround: { en: 'Walk-in / Slot', mr: 'थेट / स्लॉट', hi: 'वॉक-इन / स्लॉट' },
    name: {
      en: 'General Physician Consultation',
      mr: 'फॅमिली डॉक्टर / जनरल तपासणी',
      hi: 'जनरल फिजिशियन परामर्श',
    },
    description: {
      en: 'Fever, cough, cold, BP, diabetes, thyroid & full clinical exam with Rx',
      mr: 'ताप, खोकला, रक्तदाब, मधुमेह व सर्वसाधारण आजारांवर सविस्तर तपासणी',
      hi: 'बुखार, खांसी, बीपी, मधुमेह व सामान्य रोगों की पूरी जांच व प्रिस्क्रिप्शन',
    },
  },
  {
    id: 'clinic-consult-followup',
    category: 'consult',
    rate: 150,
    featuredFor: ['clinic'],
    turnaround: { en: 'Within 7 Days', mr: '७ दिवसांत', hi: '7 दिनों के भीतर' },
    name: {
      en: 'Follow-Up Review Visit',
      mr: 'फॉलो-अप / रिपोर्ट दाखविणे',
      hi: 'फॉलो-अप व रिपोर्ट समीक्षा',
    },
    description: {
      en: 'Report review, dosage adjustment & recovery check within 7 days of visit',
      mr: 'रिपोर्ट्स पाहणे, औषधांची मात्रा तपासणे व प्रकृती आढावा',
      hi: 'रिपोर्ट देखना, दवा की मात्रा समायोजन व स्वास्थ्य समीक्षा',
    },
  },
  {
    id: 'clinic-consult-pediatric',
    category: 'consult',
    rate: 400,
    featuredFor: ['clinic'],
    turnaround: { en: 'Same Visit', mr: 'त्याच वेळी', hi: 'उसी समय' },
    name: {
      en: 'Pediatric & Child Care Consult',
      mr: 'बालरोग तपासणी व सल्ला',
      hi: 'बाल रोग परामर्श व शिशु जांच',
    },
    description: {
      en: 'Newborn to adolescent fever care, growth chart & nutrition advice',
      mr: 'लहान मुलांचा ताप, सर्दी, वाढीचे मोजमाप व आहार मार्गदर्शन',
      hi: 'बच्चों के बुखार, ग्रोथ ट्रैकिंग व पोषण संबंधी परामर्श',
    },
  },
  {
    id: 'clinic-consult-senior',
    category: 'consult',
    rate: 250,
    featuredFor: ['clinic'],
    turnaround: { en: 'Priority Slot', mr: 'प्राधान्य स्लॉट', hi: 'प्राथमिकता स्लॉट' },
    name: {
      en: 'Senior Citizen Checkup (60+ Yrs)',
      mr: 'ज्येष्ठ नागरिक तपासणी (६०+ वर्षे)',
      hi: 'वरिष्ठ नागरिक जांच (60+ वर्ष)',
    },
    description: {
      en: 'Priority consultation with BP, pulse, SpO2 check & chronic care review',
      mr: 'बीपी, नाडी, ऑक्सिजन तपासणीसह ज्येष्ठांसाठी प्राधान्य सल्ला',
      hi: 'बीपी, पल्स, SpO2 जांच सहित वरिष्ठ नागरिकों हेतु प्राथमिकता परामर्श',
    },
  },
  {
    id: 'clinic-consult-home',
    category: 'consult',
    rate: 600,
    cashlessEligible: true,
    featuredFor: ['clinic'],
    turnaround: { en: 'By Appointment', mr: 'वेळ ठरवून', hi: 'अपॉइंटमेंट से' },
    name: {
      en: 'Doctor Home Visit (Nearby Area)',
      mr: 'डॉक्टर होम व्हिजिट (घरी तपासणी)',
      hi: 'डॉक्टर होम विज़िट (घर पर जांच)',
    },
    description: {
      en: 'Bedridden or elderly patient examination comfortably at your home',
      mr: 'वृद्ध किंवा हालचाल न करता येणाऱ्या रुग्णांसाठी घरी येऊन तपासणी',
      hi: 'बुज़ुर्ग व असहाय मरीज़ों के लिए घर पर ही डॉक्टर जांच सेवा',
    },
  },

  // Minor Procedures ('procedures')
  {
    id: 'clinic-proc-nebulization',
    category: 'procedures',
    rate: 150,
    featuredFor: ['clinic'],
    turnaround: { en: '15 Mins', mr: '१५ मिनिटे', hi: '15 मिनट' },
    name: {
      en: 'Nebulization Session (Asthma / Cough)',
      mr: 'नेब्युलायझेशन (वाफ देणे)',
      hi: 'नेबुलाइज़ेशन सत्र (दमा / खांसी)',
    },
    description: {
      en: 'Single-use sterile mask nebulization under physician monitoring',
      mr: 'स्वतंत्र मास्कसह दमा, कफ व श्वसनाच्या त्रासासाठी सुरक्षित वाफ उपचार',
      hi: 'सिंगल-यूज़ मास्क के साथ खांसी, दमा व सांस की तकलीफ में राहत',
    },
  },
  {
    id: 'clinic-proc-iv',
    category: 'procedures',
    rate: 250,
    featuredFor: ['clinic'],
    turnaround: { en: '30–60 Mins', mr: '३०–६० मिनिटे', hi: '30–60 मिनट' },
    name: {
      en: 'IV Drip / Injection Administration',
      mr: 'सलाईन / इंजेक्शन सेवा',
      hi: 'आईवी ड्रिप / इंजेक्शन सेवा',
    },
    description: {
      en: 'Sterile IV fluid administration or IM/IV injection (medicines extra)',
      mr: 'तज्ज्ञ नर्स व डॉक्टरांच्या देखरेखीखाली सुरक्षित सलाईन व इंजेक्शन',
      hi: 'सुरक्षित तरीके से सलाइन/ड्रिप व इंजेक्शन लगाना (दवा अलग)',
    },
  },
  {
    id: 'clinic-proc-dressing',
    category: 'procedures',
    rate: 300,
    featuredFor: ['clinic'],
    turnaround: { en: '20 Mins', mr: '२० मिनिटे', hi: '20 मिनट' },
    name: {
      en: 'Sterile Wound Dressing / Cleaning',
      mr: 'जखम स्वच्छता व ड्रेसिंग',
      hi: 'स्टेराइल घाव ड्रेसिंग व सफाई',
    },
    description: {
      en: 'Antiseptic wound cleaning, diabetic foot care & sterile bandage change',
      mr: 'जखमेची निर्जंतुक साफसफाई, मलमपट्टी व मधुमेही पायांची काळजी',
      hi: 'एंटीसेप्टिक सफाई, सुरक्षित पट्टी व डायबिटिक फुट ड्रेसिंग',
    },
  },
  {
    id: 'clinic-proc-ear',
    category: 'procedures',
    rate: 400,
    featuredFor: ['clinic'],
    turnaround: { en: '20 Mins', mr: '२० मिनिटे', hi: '20 मिनट' },
    name: {
      en: 'Ear Wax Removal & ENT Check',
      mr: 'कानातील मळ काढणे व तपासणी',
      hi: 'कान की सफाई व ईएनटी जांच',
    },
    description: {
      en: 'Safe, painless gentle ear syringing & otoscope inspection',
      mr: 'दुखापत न होता सुरक्षितपणे कानाची स्वच्छता व तपासणी',
      hi: 'बिना दर्द के सुरक्षित रूप से कान की सफाई व ऑटोस्कोप जांच',
    },
  },
  {
    id: 'clinic-proc-stitch',
    category: 'procedures',
    rate: 200,
    featuredFor: ['clinic'],
    turnaround: { en: '15 Mins', mr: '१५ मिनिटे', hi: '15 मिनट' },
    name: {
      en: 'Stitch / Suture Removal',
      mr: 'टाके काढणे व जखम तपासणी',
      hi: 'टांके हटाना व घाव जांच',
    },
    description: {
      en: 'Sterile suture removal after surgery or injury with healing check',
      mr: 'ऑपरेशन किंवा जखमेनंतर सुरक्षितपणे टाके काढणे व तपासणी',
      hi: 'सर्जरी या चोट के बाद सुरक्षित रूप से टांके हटाना',
    },
  },

  // In-Clinic Diagnostics ('diagnostics')
  {
    id: 'clinic-diag-ecg',
    category: 'diagnostics',
    rate: 300,
    featuredFor: ['clinic'],
    turnaround: { en: '10 Mins', mr: '१० मिनिटे', hi: '10 मिनट' },
    name: {
      en: 'In-Clinic 12-Lead Digital ECG',
      mr: 'क्लिनिकमध्ये डिजिटल ईसीजी (ECG)',
      hi: 'क्लिनिक में डिजिटल ईसीजी (ECG)',
    },
    description: {
      en: 'Instant cardiac rhythm strip reviewed immediately by the doctor',
      mr: 'तातडीने हृदयाच्या ठोक्यांची तपासणी व डॉक्टरांचे मार्गदर्शन',
      hi: 'डॉक्टर द्वारा तुरंत समीक्षा सहित डिजिटल ईसीजी जांच',
    },
  },
  {
    id: 'clinic-diag-sugar',
    category: 'diagnostics',
    rate: 80,
    featuredFor: ['clinic'],
    turnaround: { en: '2 Mins', mr: '२ मिनिटे', hi: '2 मिनट' },
    name: {
      en: 'Instant Blood Sugar (Glucometer)',
      mr: 'तातडीची शुगर तपासणी',
      hi: 'तुरंत ब्लड शुगर जांच',
    },
    description: {
      en: 'Fasting or random finger-prick blood glucose reading in 2 minutes',
      mr: '२ मिनिटांत अचूक रक्तातील साखरेचे प्रमाण तपासा',
      hi: 'केवल 2 मिनट में सटीक ब्लड शुगर रीडिंग',
    },
  },
  {
    id: 'clinic-diag-vitals',
    category: 'diagnostics',
    rate: 100,
    featuredFor: ['clinic'],
    turnaround: { en: '5 Mins', mr: '५ मिनिटे', hi: '5 मिनट' },
    name: {
      en: 'BP, Pulse, SpO2 & Weight Check',
      mr: 'बीपी, ऑक्सिजन व वजन तपासणी',
      hi: 'बीपी, SpO2 व वजन जांच',
    },
    description: {
      en: 'Quick wellness screening logged on your digital clinic visit card',
      mr: 'रक्तदाब, ऑक्सिजन पातळी व वजनाची झटपट तपासणी',
      hi: 'बीपी, ऑक्सीजन स्तर व वजन की त्वरित जांच',
    },
  },
  {
    id: 'clinic-diag-urine',
    category: 'diagnostics',
    rate: 120,
    featuredFor: ['clinic'],
    turnaround: { en: '10 Mins', mr: '१० मिनिटे', hi: '10 मिनट' },
    name: {
      en: 'Urine Dipstick Rapid Screen',
      mr: 'तातडीची लघवी तपासणी (Dipstick)',
      hi: 'रैपिड यूरिन डिप्स्टिक जांच',
    },
    description: {
      en: 'Quick UTI, protein & glucose screen during OPD consultation',
      mr: 'लघवीतील इन्फेक्शन व साखरेसाठी झटपट क्लिनिक तपासणी',
      hi: 'ओपीडी जांच के दौरान यूटीआई व शुगर की त्वरित जांच',
    },
  },

  // Daycare & Vaccines ('rooms')
  {
    id: 'clinic-daycare-bed',
    category: 'rooms',
    rate: 500,
    featuredFor: ['clinic'],
    turnaround: { en: 'Up to 2 Hrs', mr: '२ तासांपर्यंत', hi: '2 घंटे तक' },
    name: {
      en: 'Daycare Observation Bed (2 Hours)',
      mr: 'डे-केअर निरीक्षण बेड (२ तास)',
      hi: 'डे-केयर ऑब्ज़र्वेशन बेड (2 घंटे)',
    },
    description: {
      en: 'Clean recliner/bed for IV drip, fever recovery or dehydration monitoring',
      mr: 'सलाईन, ताप किंवा अशक्तपणासाठी आरामदायी २ तासांची निरीक्षण व्यवस्था',
      hi: 'ड्रिप, बुखार या कमज़ोरी के दौरान आरामदायक 2 घंटे की निगरानी',
    },
  },
  {
    id: 'clinic-vaccine-shot',
    category: 'rooms',
    rate: 250,
    featuredFor: ['clinic'],
    turnaround: { en: 'Same Visit', mr: 'त्याच वेळी', hi: 'उसी समय' },
    name: {
      en: 'Vaccination Service & Cold-Chain Log',
      mr: 'लसीकरण सेवा (लस किंमत वेगळी)',
      hi: 'टीकाकरण सेवा (वैक्सीन मूल्य अलग)',
    },
    description: {
      en: 'Flu, Typhoid, Tetanus, Hepatitis & child vaccine administration with card',
      mr: 'फ्लू, धनुर्वात, टायफॉइड व लहान मुलांच्या लसीकरणासाठी सुरक्षित सेवा',
      hi: 'फ्लू, टिटनेस, टाइफाइड व बाल टीकाकरण कार्ड सहित सेवा',
    },
  },
];

// Authentic Pathology Lab & Diagnostic Center Rate Card
export const LAB_RATE_CARD: RateItem[] = [
  // Core Blood Tests ('consult')
  {
    id: 'lab-cbc',
    category: 'consult',
    rate: 250,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: '2–3 Hours', mr: '२–३ तास', hi: '2–3 घंटे' },
    name: {
      en: 'CBC with ESR (Complete Blood Count)',
      mr: 'CBC व ESR (संपूर्ण रक्त तपासणी)',
      hi: 'CBC व ESR (पूर्ण रक्त गणना)',
    },
    description: {
      en: 'Haemoglobin, RBC, WBC, Platelets, Differential Count & ESR on automated analyzer',
      mr: 'हिमोग्लोबिन, पांढऱ्या पेशी, प्लेटलेट्स व ESR ची अचूक तपासणी',
      hi: 'हीमोग्लोबिन, आरबीसी, डब्ल्यूबीसी, प्लेटलेट्स व ईएसआर की ऑटोमेटेड जांच',
    },
  },
  {
    id: 'lab-sugar',
    category: 'consult',
    rate: 120,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: '2 Hours', mr: '२ तास', hi: '2 घंटे' },
    name: {
      en: 'Blood Sugar (Fasting / PP / Random)',
      mr: 'रक्तातील साखर (उपाशीपोटी / जेवणानंतर)',
      hi: 'ब्लड शुगर (फास्टिंग / पीपी / रैंडम)',
    },
    description: {
      en: 'Accurate plasma glucose testing for diabetes screening & monitoring',
      mr: 'मधुमेह निदान व नियंत्रणासाठी अचूक साखर तपासणी',
      hi: 'मधुमेह जांच व नियमित निगरानी हेतु सटीक ग्लूकोज़ टेस्ट',
    },
  },
  {
    id: 'lab-thyroid',
    category: 'consult',
    rate: 550,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day', mr: 'त्याच दिवशी', hi: 'उसी दिन' },
    name: {
      en: 'Thyroid Profile (T3, T4, TSH)',
      mr: 'थायरॉईड प्रोफाईल (T3, T4, TSH)',
      hi: 'थायराइड प्रोफाइल (T3, T4, TSH)',
    },
    description: {
      en: 'Complete thyroid gland hormone panel for fatigue, weight & hormone care',
      mr: 'थकवा, वजन बदल व थायरॉईड संतुलनासाठी पूर्ण संप्रेरक तपासणी',
      hi: 'थकान, वजन परिवर्तन व थायराइड संतुलन हेतु संपूर्ण जांच',
    },
  },
  {
    id: 'lab-lipid',
    category: 'consult',
    rate: 600,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day', mr: 'त्याच दिवशी', hi: 'उसी दिन' },
    name: {
      en: 'Lipid Profile (Cholesterol Panel)',
      mr: 'लिपिड प्रोफाईल (कोलेस्टेरॉल तपासणी)',
      hi: 'लिपिड प्रोफाइल (कोलेस्ट्रॉल पैनल)',
    },
    description: {
      en: 'Total Cholesterol, HDL, LDL, VLDL & Triglycerides for heart health',
      mr: 'हृदयाच्या आरोग्यासाठी चांगले व वाईट कोलेस्टेरॉल तपासणी',
      hi: 'हृदय स्वास्थ्य हेतु संपूर्ण कोलेस्ट्रॉल व ट्राइग्लिसराइड जांच',
    },
  },
  {
    id: 'lab-lft',
    category: 'consult',
    rate: 650,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day', mr: 'त्याच दिवशी', hi: 'उसी दिन' },
    name: {
      en: 'Liver Function Test (LFT)',
      mr: 'लिव्हर फंक्शन टेस्ट (LFT)',
      hi: 'लिवर फंक्शन टेस्ट (LFT)',
    },
    description: {
      en: 'Bilirubin, SGOT, SGPT, Alkaline Phosphatase, Total Protein & Albumin',
      mr: 'कावीळ व यकृताच्या कार्यक्षमतेसाठी सविस्तर तपासणी',
      hi: 'पीलिया व लिवर कार्यक्षमता हेतु विस्तृत जांच पैनल',
    },
  },
  {
    id: 'lab-kft',
    category: 'consult',
    rate: 650,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day', mr: 'त्याच दिवशी', hi: 'उसी दिन' },
    name: {
      en: 'Kidney Function Test (KFT / RFT)',
      mr: 'किडनी फंक्शन टेस्ट (KFT)',
      hi: 'किडनी फंक्शन टेस्ट (KFT)',
    },
    description: {
      en: 'Creatinine, Urea, Uric Acid, BUN & Electrolytes kidney screening',
      mr: 'क्रिएटिनिन, युरिया, युरिक ॲसिड व किडनी आरोग्य तपासणी',
      hi: 'क्रिएटिनिन, यूरिया, यूरिक एसिड व इलेक्ट्रोलाइट जांच',
    },
  },
  {
    id: 'lab-hba1c',
    category: 'consult',
    rate: 450,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day', mr: 'त्याच दिवशी', hi: 'उसी दिन' },
    name: {
      en: 'HbA1c (3-Month Diabetes Average)',
      mr: 'HbA1c (३ महिन्यांची सरासरी शुगर)',
      hi: 'HbA1c (3 महीने की औसत शुगर)',
    },
    description: {
      en: 'No fasting needed — shows average blood sugar control over last 90 days',
      mr: 'उपाशीपोटीची गरज नाही — मागील ३ महिन्यांतील सरासरी साखर दर्शवते',
      hi: 'बिना फास्टिंग — पिछले 90 दिनों की औसत ब्लड शुगर रिपोर्ट',
    },
  },
  {
    id: 'lab-urine',
    category: 'consult',
    rate: 120,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: '2 Hours', mr: '२ तास', hi: '2 घंटे' },
    name: {
      en: 'Urine Routine & Microscopy',
      mr: 'लघवीची नियमित व सूक्ष्मदर्शी तपासणी',
      hi: 'यूरिन रूटीन व माइक्रोस्कोपी',
    },
    description: {
      en: 'Complete urine analysis for infection, kidney & metabolic health',
      mr: 'इन्फेक्शन, किडनी व साखरेसाठी संपूर्ण लघवी तपासणी',
      hi: 'संक्रमण, किडनी व सामान्य स्वास्थ्य हेतु संपूर्ण मूत्र जांच',
    },
  },

  // Health Packages ('procedures')
  {
    id: 'lab-pkg-basic',
    category: 'procedures',
    rate: 1299,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day PDF', mr: 'त्याच दिवशी PDF', hi: 'उसी दिन PDF' },
    name: {
      en: 'Full Body Checkup (Basic — 58 Tests)',
      mr: 'फुल बॉडी चेकअप (५८ तपासण्या)',
      hi: 'फुल बॉडी चेकअप (58 जांच)',
    },
    description: {
      en: 'CBC, Fasting Sugar, Thyroid, Lipid, LFT, KFT & Urine Routine combo',
      mr: 'CBC, शुगर, थायरॉईड, कोलेस्टेरॉल, LFT, KFT व लघवी पॅकेज',
      hi: 'CBC, शुगर, थायराइड, लिपिड, LFT, KFT व यूरिन कॉम्बो पैकेज',
    },
  },
  {
    id: 'lab-pkg-senior',
    category: 'procedures',
    rate: 1999,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day PDF', mr: 'त्याच दिवशी PDF', hi: 'उसी दिन PDF' },
    name: {
      en: 'Senior Citizen Health Package (72 Tests)',
      mr: 'ज्येष्ठ नागरिक आरोग्य पॅकेज (७२ तपासण्या)',
      hi: 'वरिष्ठ नागरिक स्वास्थ्य पैकेज (72 जांच)',
    },
    description: {
      en: 'Full Body + HbA1c, Vitamin D, B12, Calcium & free home pickup',
      mr: 'फुल बॉडीसह HbA1c, व्हिटॅमिन D, B12, कॅल्शियम व फ्री होम व्हिजिट',
      hi: 'फुल बॉडी + HbA1c, विटामिन D, B12, कैल्शियम व फ्री होम कलेक्शन',
    },
  },
  {
    id: 'lab-pkg-women',
    category: 'procedures',
    rate: 1699,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day PDF', mr: 'त्याच दिवशी PDF', hi: 'उसी दिन PDF' },
    name: {
      en: "Women's Wellness Panel (Iron + Thyroid + Vit D)",
      mr: 'महिला आरोग्य पॅकेज (आयरन + थायरॉईड + Vit D)',
      hi: 'महिला स्वास्थ्य पैकेज (आयरन + थायराइड + Vit D)',
    },
    description: {
      en: 'CBC, Ferritin, Iron, TSH, Calcium, Vitamin D & B12 tailored for women',
      mr: 'हिमोग्लोबिन, लोह, थायरॉईड, कॅल्शियम व व्हिटॅमिनची संपूर्ण तपासणी',
      hi: 'हीमोग्लोबिन, आयरन, थायराइड, कैल्शियम व विटामिन जांच पैनल',
    },
  },
  {
    id: 'lab-pkg-diabetes',
    category: 'procedures',
    rate: 1499,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day PDF', mr: 'त्याच दिवशी PDF', hi: 'उसी दिन PDF' },
    name: {
      en: 'Diabetes & Heart Care Package',
      mr: 'मधुमेह व हृदय आरोग्य पॅकेज',
      hi: 'मधुमेह व हृदय देखभाल पैकेज',
    },
    description: {
      en: 'HbA1c, Fasting/PP Sugar, Lipid Profile, Creatinine, Microalbumin & CBC',
      mr: 'HbA1c, शुगर, कोलेस्टेरॉल, किडनी व CBC तपासणी पॅकेज',
      hi: 'HbA1c, शुगर, लिपिड, क्रिएटिनिन व CBC संपूर्ण पैकेज',
    },
  },

  // Fever & Speciality Panels ('diagnostics')
  {
    id: 'lab-dengue',
    category: 'diagnostics',
    rate: 950,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: '3 Hours', mr: '३ तास', hi: '3 घंटे' },
    name: {
      en: 'Dengue Duo (NS1 Antigen + IgG/IgM)',
      mr: 'डेंग्यू चाचणी (NS1 + IgG/IgM)',
      hi: 'डेंगू जांच (NS1 + IgG/IgM)',
    },
    description: {
      en: 'Rapid early-detection fever card test with verified lab reporting',
      mr: 'तापाच्या पहिल्या दिवसापासून अचूक डेंग्यू निदान चाचणी',
      hi: 'बुखार के शुरुआती दिन से सटीक डेंगू जांच रिपोर्ट',
    },
  },
  {
    id: 'lab-malaria',
    category: 'diagnostics',
    rate: 300,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: '2 Hours', mr: '२ तास', hi: '2 घंटे' },
    name: {
      en: 'Malaria (MP Smear + Rapid Card)',
      mr: 'मलेरिया (MP स्मिअर + कार्ड टेस्ट)',
      hi: 'मलेरिया (MP स्मीयर + रैपिड कार्ड)',
    },
    description: {
      en: 'Dual microscopy & antigen screening for P. vivax and P. falciparum',
      mr: 'सूक्ष्मदर्शी व रॅपिड कार्डद्वारे दुहेरी मलेरिया तपासणी',
      hi: 'माइक्रोस्कोपी व रैपिड एंटीजन द्वारा दोहरी मलेरिया जांच',
    },
  },
  {
    id: 'lab-vitamins',
    category: 'diagnostics',
    rate: 1450,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day', mr: 'त्याच दिवशी', hi: 'उसी दिन' },
    name: {
      en: 'Vitamin D3 & Vitamin B12 Combo',
      mr: 'व्हिटॅमिन D3 व व्हिटॅमिन B12 कॉम्बो',
      hi: 'विटामिन D3 व विटामिन B12 कॉम्बो',
    },
    description: {
      en: 'Essential screening for joint pain, weakness, tingling & hair fall',
      mr: 'सांधेदुखी, अशक्तपणा, मुंग्या येणे व केसगळतीसाठी आवश्यक चाचणी',
      hi: 'जोड़ों का दर्द, कमज़ोरी, झुनझुनी व थकान के लिए आवश्यक जांच',
    },
  },
  {
    id: 'lab-hep',
    category: 'diagnostics',
    rate: 550,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: 'Same Day', mr: 'त्याच दिवशी', hi: 'उसी दिन' },
    name: {
      en: 'Hepatitis B & C Screening (HBsAg + HCV)',
      mr: 'हिपॅटायटिस B व C तपासणी',
      hi: 'हेपेटाइटिस B व C स्क्रीनिंग',
    },
    description: {
      en: 'Confidential rapid immunoassay screening for pre-op & general health',
      mr: 'पूर्ण गोपनीयता राखून हिपॅटायटिस B व C अँटीबॉडी तपासणी',
      hi: 'पूर्ण गोपनीयता के साथ सुरक्षित हेपेटाइटिस B व C जांच',
    },
  },

  // Home Collection & Express ('rooms')
  {
    id: 'lab-home-pickup',
    category: 'rooms',
    rate: 100,
    cashlessEligible: true,
    featuredFor: ['lab'],
    turnaround: { en: '6 AM – 11 AM', mr: 'स. ६ – ११ वा.', hi: 'सुबह 6–11 बजे' },
    name: {
      en: 'Home Sample Collection Visit',
      mr: 'घरपोच रक्त नमुना संकलन (Home Visit)',
      hi: 'घर पर सैंपल कलेक्शन विज़िट',
    },
    description: {
      en: 'Trained phlebotomist visits your doorstep with sterile sealed kits (free above ₹999)',
      mr: 'निर्जंतुक किटसह प्रशिक्षित टेक्निशियन घरी येऊन नमुना घेतात (₹९९९+ वर मोफत)',
      hi: 'स्टेराइल किट सहित प्रशिक्षित टेक्नीशियन द्वारा घर पर कलेक्शन (₹999+ फ्री)',
    },
  },
  {
    id: 'lab-express',
    category: 'rooms',
    rate: 250,
    featuredFor: ['lab'],
    turnaround: { en: '90–120 Mins', mr: '९०–१२० मिनिटे', hi: '90–120 मिनट' },
    name: {
      en: 'Express Priority Report (2-Hour STAT)',
      mr: 'तातडीचा रिपोर्ट (२ तास एक्सप्रेस)',
      hi: 'एक्सप्रेस प्राथमिकता रिपोर्ट (2 घंटे)',
    },
    description: {
      en: 'Urgent sample fast-tracking for emergency doctor review on WhatsApp',
      mr: 'तातडीच्या उपचारांसाठी प्राधान्याने २ तासांत व्हॉट्सॲपवर PDF रिपोर्ट',
      hi: 'आपातकालीन डॉक्टर सलाह के लिए 2 घंटे में प्राथमिकता रिपोर्ट',
    },
  },
];

export const RATE_CARDS_BY_TYPE: Record<EstablishmentType, RateItem[]> = {
  hospital: DEFAULT_RATE_CARD,
  clinic: CLINIC_RATE_CARD,
  lab: LAB_RATE_CARD,
};

export function getDefaultRateCard(type: EstablishmentType): RateItem[] {
  return RATE_CARDS_BY_TYPE[type] || DEFAULT_RATE_CARD;
}
