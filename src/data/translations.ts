import { EstablishmentType, Language, RateCategory } from '../types/clinic';

export interface TestimonialItem {
  name: string;
  area: string;
  service: string;
  quote: string;
  rating: string;
}

export interface WhyUsItem {
  number: string;
  title: string;
  desc: string;
}

export interface TranslationDict {
  utilityHome: string;
  utilityHours: string;
  navRateCard: string;
  navWhyUs: string;
  navFacility: string;
  navReports: string;
  navContact: string;
  navBookWa: string;
  heroKicker: Record<EstablishmentType, string>;
  heroSubtitle: Record<EstablishmentType, string>;
  heroBtnWa: string;
  heroBtnRateCard: string;
  heroStats: Array<{ value: string; label: string }>;
  heroSealTop: string;
  heroSealSub: string;
  heroCaptionTitle: string;
  heroCaptionSub: string;
  heroTrustStrip: string[];
  rateKicker: string;
  rateTitle: string;
  rateSubtitle: string;
  viewCardsLabel: string;
  viewTableLabel: string;
  searchPlaceholder: string;
  clearSearch: string;
  printBtn: string;
  printHeaderNote: string;
  printDateLabel: string;
  printComplianceFooter: string;
  categories: Record<'all' | RateCategory, string>;
  colService: string;
  colCategory: string;
  colTime: string;
  colRate: string;
  colAction: string;
  popularLabel: string;
  bookBtn: string;
  addBtn: string;
  addedBtn: string;
  shortlistTitle: string;
  shortlistSelectedSuffix: string;
  shortlistEstimateLabel: string;
  shortlistBookWaBtn: string;
  shortlistClearBtn: string;
  itemCountLabel: string;
  emptyTitle: string;
  emptyDesc: string;
  rateDisclaimer: string;
  moreTestsTitle: string;
  moreTestsPrompt: string;
  moreTestsCta: string;
  moreTestsList: string[];
  whyUsKicker: string;
  whyUsTitle: string;
  whyUsSubtitle: string;
  whyUsItems: WhyUsItem[];
  galleryKicker: string;
  galleryTitle: string;
  gallerySubtitle: string;
  galleryItems: {
    icuCare: { title: string; subtitle: string; tag: string };
    modularOt: { title: string; subtitle: string; tag: string };
    privateRoom: { title: string; subtitle: string; tag: string };
    ecgSuite: { title: string; subtitle: string; tag: string };
  };
  doctorsKicker: string;
  doctorsTitle: string;
  doctorsSubtitle: string;
  doc1Role: string;
  doc1Timing: string;
  doc2Name: string;
  doc2Qual: string;
  doc2Role: string;
  doc2Exp: string;
  doc2Timing: string;
  docBookBtn: string;
  expLabel: string;
  opdLabel: string;
  admissionKicker: string;
  admissionTitle: string;
  admissionSubtitle: string;
  admissionPoints: string[];
  admissionCta: string;
  admissionCaptionTitle: string;
  admissionCaptionSub: string;
  reportKicker: string;
  reportTitle: string;
  reportSubtitle: string;
  reportCardTitle: string;
  reportCardDesc: string;
  reportInputPlaceholder: string;
  reportGetBtn: string;
  reportErrorEmpty: string;
  reportReadyTitle: string;
  reportReadyDesc: string;
  reportSendWaBtn: string;
  reportAltLabel: string;
  reportAltBtn: string;
  testimonialsKicker: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  testimonialsShowAll: string;
  testimonials: TestimonialItem[];
  contactKicker: string;
  contactTitle: string;
  contactSubtitle: string;
  timingsTitle: string;
  morningOpd: string;
  eveningOpd: string;
  emergencyHours: string;
  visitingHours: string;
  sundayNote: string;
  addressLabel: string;
  phoneLabel: string;
  emergencyLabel: string;
  chatWaBtn: string;
  callNowBtn: string;
  mapCardTag: string;
  openMapsBtn: string;
  footerCompliance: string;
  footerQuickLinks: string;
  footerContact: string;
  footerRights: string;
  footerPowered: string;
  floatingWaLabel: string;
  typeLabels: Record<EstablishmentType, string>;
}

export const TRANSLATIONS: Record<Language, TranslationDict> = {
  en: {
    utilityHome: '24×7 Emergency & Ambulance Desk',
    utilityHours: 'Emergency 24×7 · OPD 09:00 AM – 09:00 PM',
    navRateCard: 'Tariff Card',
    navWhyUs: 'Why Us',
    navFacility: 'Wards & OT',
    navReports: 'Reports',
    navContact: 'Contact',
    navBookWa: 'Book OPD',
    heroKicker: {
      hospital: '24×7 Multispeciality Care · Emergency, ICU & Modular OT',
      clinic: 'Serving families with transparent pricing',
      lab: 'Automated pathology & diagnostic center',
    },
    heroSubtitle: {
      hospital:
        'Compassionate multispeciality care with 24×7 Emergency, ICU, Modular OT, Cashless TPA desk, and an official 3-language tariff card published upfront for every family.',
      clinic:
        'Experienced physicians and an official 3-language rate card published upfront. Book consultations or tests directly on WhatsApp.',
      lab:
        'Calibrated automated blood analyzers and verified same-day digital PDF reports delivered cleanly to your WhatsApp.',
    },
    heroBtnWa: 'Book Specialist OPD',
    heroBtnRateCard: 'View Tariff',
    heroStats: [
      { value: '100+', label: 'Beds & ICU Units' },
      { value: '25+', label: 'Specialist Doctors' },
      { value: '24×7', label: 'Emergency & OT' },
      { value: '4.9 ★', label: 'Patient Rating' },
    ],
    heroSealTop: 'MH Bill 2026 Compliant',
    heroSealSub: '3-Language Hospital Tariff Card',
    heroCaptionTitle: '24×7 Admission & TPA Desk',
    heroCaptionSub: 'Cashless pre-auth & instant room status',
    heroTrustStrip: [
      '24×7 Emergency & Trauma',
      'Modular OT & ICU Wing',
      'Cashless TPA & Mediclaim',
      '3-Language Tariff Card',
      'Digital Discharge & Reports',
    ],
    rateKicker: 'Official Hospital Schedule of Charges',
    rateTitle: 'Hospital Tariff & Rate Card',
    rateSubtitle:
      'Room rents, ICU charges, specialist OPD fees, key surgical & maternity packages, and diagnostic rates published transparently in Marathi, Hindi, and English.',
    viewCardsLabel: 'Cards',
    viewTableLabel: 'Full Table',
    searchPlaceholder: 'Search ICU bed, Room, OPD, Delivery, CT Scan...',
    clearSearch: 'Clear',
    printBtn: 'Print PDF',
    printHeaderNote:
      'Displayed pursuant to the Maharashtra Clinical Establishments Bill (2026) — Standard Principal Hospital Tariff Card (Inpatient, ICU, OPD & Procedures).',
    printDateLabel: 'Printed on',
    printComplianceFooter:
      'Note: Charges shown are standard base rates for General/Semi-Private categories where applicable. Room-grade differentials, high-end implants, specialized medicines, or emergency ICU interventions are communicated prior to billing.',
    categories: {
      all: 'All Services',
      rooms: 'Room & ICU Tariff',
      consult: 'Specialist OPD',
      procedures: 'Surgery & Packages',
      diagnostics: 'Imaging & Lab',
    },
    colService: 'Service / Room / Procedure',
    colCategory: 'Department',
    colTime: 'Basis / Stay',
    colRate: 'Base Tariff',
    colAction: 'Estimate / Book',
    popularLabel: 'Key Tariff',
    bookBtn: 'Inquire',
    addBtn: 'Add',
    addedBtn: 'Added',
    shortlistTitle: 'Hospital Estimate',
    shortlistSelectedSuffix: 'selected',
    shortlistEstimateLabel: 'Estimated Base Total',
    shortlistBookWaBtn: 'Get Quote on WhatsApp',
    shortlistClearBtn: 'Clear',
    itemCountLabel: 'tariffs shown',
    emptyTitle: 'No matching hospital service found',
    emptyDesc: 'Try a simpler keyword like ICU, Room, OPD, Delivery, or reset to All Services.',
    rateDisclaimer:
      'Standardized base tariffs published for patient transparency. Final admission estimates vary by room class, clinical complexity, and TPA policy terms.',
    moreTestsTitle: 'Speciality Departments & Clinics',
    moreTestsPrompt: 'Need a specific specialist?',
    moreTestsCta: 'Check OPD slot on WhatsApp →',
    moreTestsList: [
      'Cardiology & Heart Care',
      'Orthopaedics & Joint Replacement',
      'General & Laparoscopic Surgery',
      'Gynaecology & Maternity Care',
      'Pediatrics & Neonatal ICU',
      'Internal Medicine & Diabetes',
      'Neurology & Stroke Care',
      'Nephrology & Dialysis Unit',
      'Urology & Stone Clinic',
      'Pulmonology & Chest Care',
      'ENT & Head-Neck Surgery',
      'Ophthalmology & Cataract',
      'Dermatology & Skin Care',
      'Physiotherapy & Rehab',
      'Anesthesiology & Pain Clinic',
      '24×7 Pharmacy & Blood Support',
    ],
    whyUsKicker: 'Why Families Choose Us',
    whyUsTitle: 'Built for Safe, Transparent Care',
    whyUsSubtitle:
      'Six clinical and billing standards designed to give patients and families complete clarity during planned or emergency hospital stays.',
    whyUsItems: [
      {
        number: '01',
        title: '24×7 Emergency & Trauma Care',
        desc: 'Dedicated casualty bay, rapid triage doctors, resuscitation monitors, and ambulance coordination available round the clock.',
      },
      {
        number: '02',
        title: 'Advanced ICU & Critical Care',
        desc: 'Glass-walled isolation bays, multiparameter cardiac monitoring, ventilator support, and 1:1 critical care nursing supervision.',
      },
      {
        number: '03',
        title: 'Modular Operation Theatres',
        desc: 'Strict infection-control laminar airflow OTs supporting laparoscopic surgery, orthopaedics, maternity, and emergency procedures.',
      },
      {
        number: '04',
        title: 'Published 3-Language Tariff',
        desc: 'Room rents, ICU charges, OPD fees, and package rates published upfront in Marathi, Hindi, and English with zero hidden billing.',
      },
      {
        number: '05',
        title: 'Cashless Insurance & TPA Desk',
        desc: 'Dedicated billing coordinators to help families process pre-authorization and claims smoothly across major insurers and TPAs.',
      },
      {
        number: '06',
        title: 'Family-First Discharge Support',
        desc: 'Clear itemized bills, plain-language discharge summaries in your preferred language, and digital access to all lab & scan reports.',
      },
    ],
    galleryKicker: 'Hospital Infrastructure',
    galleryTitle: 'Inside Our Hospital Wings',
    gallerySubtitle:
      'Real intensive care bays, sterile modular operating rooms, bright private inpatient rooms, and cardiac/imaging suites.',
    galleryItems: {
      icuCare: {
        tag: 'Critical Care',
        title: 'ICU & Glass-Bay Monitoring',
        subtitle: '24×7 intensivist oversight, multipara monitors, and trained critical care nurses.',
      },
      modularOt: {
        tag: 'Surgical Wing',
        title: 'Modular Operation Theatre',
        subtitle: 'Sterile LED surgical suites for laparoscopic, orthopaedic, and maternity procedures.',
      },
      privateRoom: {
        tag: 'Inpatient Ward',
        title: 'Private Deluxe AC Room',
        subtitle: 'Motorized medical bed, bedside gas line, vitals monitor, and attendant sofa.',
      },
      ecgSuite: {
        tag: 'Diagnostics',
        title: '2D Echo, ECG & Ultrasound Suite',
        subtitle: 'In-house cardiac evaluation and high-resolution radiology reporting.',
      },
    },
    doctorsKicker: 'Medical Leadership',
    doctorsTitle: 'Senior Consulting Doctors',
    doctorsSubtitle:
      'Experienced specialists leading our surgical, critical care, and inpatient departments with clear ethical guidance.',
    doc1Role: 'Medical Director & Senior Laparoscopic Surgeon',
    doc1Timing: 'Mon – Sat · 10:00 AM – 01:30 PM, 05:30 PM – 08:30 PM',
    doc2Name: 'Dr. Sunita Sharma',
    doc2Qual: 'MBBS, MD (Internal Medicine), IDCCM',
    doc2Role: 'Head of Medicine & Critical Care (ICU)',
    doc2Exp: '15+ Years',
    doc2Timing: 'Mon – Sat · 09:00 AM – 01:00 PM, 05:00 PM – 08:00 PM',
    docBookBtn: 'Book OPD Appointment',
    expLabel: 'Experience',
    opdLabel: 'OPD Hours',
    admissionKicker: 'Inpatient Admission & Insurance',
    admissionTitle: 'Rooms, ICU & Cashless TPA Desk',
    admissionSubtitle:
      'Planning a surgery, maternity delivery, or emergency admission? Check real-time bed category availability, estimated room charges, and cashless insurance eligibility right on WhatsApp.',
    admissionPoints: [
      'Cashless pre-authorization assistance for major Health Insurance & TPAs',
      'Guidance for Ayushman Bharat / PM-JAY & MJPJAY eligible families',
      'Transparent written estimate provided before every planned admission',
      '24×7 in-house pharmacy, oxygen pipeline, and rapid emergency transfer',
    ],
    admissionCta: 'Inquire Room & TPA Desk',
    admissionCaptionTitle: 'Private & Sharing Wards',
    admissionCaptionSub: 'Clean, hygienic inpatient care',
    reportKicker: 'Patient Records & Summaries',
    reportTitle: 'Digital Reports & Discharge Summary',
    reportSubtitle:
      'Lab reports, radiology films, and discharge summaries are shared digitally once signed off. Enter your UHID / Patient ID to request a copy on WhatsApp.',
    reportCardTitle: 'Request Records via WhatsApp',
    reportCardDesc: 'Enter the UHID or IPD Patient ID printed on your hospital file or receipt.',
    reportInputPlaceholder: 'Enter UHID / IPD ID (e.g. SH-2026-104)',
    reportGetBtn: 'Request Copy',
    reportErrorEmpty: 'Please enter a valid UHID or Patient ID from your receipt.',
    reportReadyTitle: 'Request Ready for UHID',
    reportReadyDesc: 'Tap below to ask our Medical Records desk to send your PDF report or discharge summary on WhatsApp.',
    reportSendWaBtn: 'Send Request on WhatsApp',
    reportAltLabel: "Don't have your UHID / Patient ID handy?",
    reportAltBtn: 'Message Records Desk on WhatsApp',
    testimonialsKicker: 'Patient & Family Stories',
    testimonialsTitle: 'Trusted by Families Across the City',
    testimonialsSubtitle:
      'Real feedback on our emergency response, surgical care, nursing warmth, and transparent hospital billing.',
    testimonialsShowAll: 'More stories',
    testimonials: [
      {
        name: 'Ramesh Shinde',
        area: 'Kothrud',
        service: 'Emergency & ICU Care',
        quote:
          'When my father suffered sudden chest pain at night, the casualty team stabilized him within minutes. Having the ICU and room charges clearly displayed online in Marathi gave us immense trust.',
        rating: '5.0',
      },
      {
        name: 'Priya & Nikhil Joshi',
        area: 'Karve Nagar',
        service: 'Maternity Delivery Package',
        quote:
          'Our entire delivery stay in the Private Deluxe Room was smooth and reassuring. The nurses were gentle round the clock, and the final bill matched the written package estimate to the rupee.',
        rating: '5.0',
      },
      {
        name: 'Aslam Khan',
        area: 'Warje',
        service: 'Laparoscopic Surgery',
        quote:
          'Dr. Deshmukh explained the surgery clearly before admission. The TPA desk handled cashless approval smoothly, and recovery took only two days.',
        rating: '5.0',
      },
      {
        name: 'Anjali Kulkarni',
        area: 'Baner',
        service: '2D Echo & Specialist OPD',
        quote:
          'Clean hospital corridors, minimal waiting time for specialist OPD, and polite billing staff who explain every charge patiently.',
        rating: '4.9',
      },
    ],
    contactKicker: 'Find & Reach Us',
    contactTitle: 'Emergency, Location & Timings',
    contactSubtitle:
      'Our casualty and ambulance desk operates 24×7. Visit for specialist OPD or message our admission coordinator on WhatsApp.',
    timingsTitle: 'Hospital Timings',
    morningOpd: 'Morning Specialist OPD',
    eveningOpd: 'Evening Specialist OPD',
    emergencyHours: 'Emergency, ICU & Pharmacy',
    visitingHours: 'Inpatient Visiting Hours',
    sundayNote: 'Sunday: 24×7 Emergency, ICU & Inpatient care open. Routine OPD closed.',
    addressLabel: 'Hospital Address',
    phoneLabel: '24×7 Helpline / WhatsApp',
    emergencyLabel: '24×7 Emergency & Ambulance',
    chatWaBtn: 'WhatsApp Desk',
    callNowBtn: 'Call Emergency',
    mapCardTag: 'Google Maps',
    openMapsBtn: 'Get Directions',
    footerCompliance:
      'Official 3-language Hospital Tariff & Schedule of Charges published online in alignment with Maharashtra Clinical Establishments Bill (2026) transparency guidelines.',
    footerQuickLinks: 'Quick Links',
    footerContact: 'Hospital Desk',
    footerRights: 'All rights reserved.',
    footerPowered: 'Powered by Quantum Digital Solutions',
    floatingWaLabel: 'Book OPD / Help',
    typeLabels: {
      hospital: 'Multispeciality Hospital',
      clinic: 'Clinic',
      lab: 'Pathology Lab',
    },
  },
  mr: {
    utilityHome: '२४×७ इमर्जन्सी व रुग्णवाहिका सेवा',
    utilityHours: 'इमर्जन्सी २४×७ · ओपीडी स. ०९:०० – रा. ०९:००',
    navRateCard: 'दरपत्रक',
    navWhyUs: 'वैशिष्ट्ये',
    navFacility: 'वॉर्ड व ओटी',
    navReports: 'रिपोर्ट्स',
    navContact: 'संपर्क',
    navBookWa: 'ओपीडी बुक करा',
    heroKicker: {
      hospital: '२४×७ मल्टीस्पेशालिटी रुग्णालय · इमर्जन्सी, आयसीयू व मॉड्युलर ओटी',
      clinic: 'पारदर्शक दरांसह कुटुंबांची विश्वसनीय आरोग्यसेवा',
      lab: 'ऑटोमेटेड पॅथॉलॉजी व निदान केंद्र',
    },
    heroSubtitle: {
      hospital:
        '२४×७ इमर्जन्सी, आयसीयू, मॉड्युलर ओटी, कॅशलेस टीपीए (TPA) डेस्क आणि प्रत्येक कुटुंबासाठी मराठी, हिंदी व इंग्रजीत प्रसिद्ध अधिकृत रुग्णालय दरपत्रक.',
      clinic:
        'अचूक निदान, अनुभवी डॉक्टर्स आणि ३-भाषिक अधिकृत दरपत्रक. थेट व्हॉट्सॲपवरून अपॉइंटमेंट बुक करा.',
      lab:
        'अत्याधुनिक ऑटोमेटेड रक्त तपासणी यंत्रणा आणि त्याच दिवशी व्हॉट्सॲपवर डिजिटल PDF रिपोर्ट.',
    },
    heroBtnWa: 'तज्ज्ञ ओपीडी बुक करा',
    heroBtnRateCard: 'दरपत्रक पहा',
    heroStats: [
      { value: '१००+', label: 'बेड्स व आयसीयू' },
      { value: '२५+', label: 'तज्ज्ञ डॉक्टर्स' },
      { value: '२४×७', label: 'इमर्जन्सी व ओटी' },
      { value: '4.9 ★', label: 'रुग्ण रेटिंग' },
    ],
    heroSealTop: 'महाराष्ट्र विधेयक २०२६ सुसंगत',
    heroSealSub: '३-भाषिक रुग्णालय दरपत्रक',
    heroCaptionTitle: '२४×७ ॲडमिशन व टीपीए डेस्क',
    heroCaptionSub: 'कॅशलेस सुविधा व तात्काळ रूम माहिती',
    heroTrustStrip: [
      '२४×७ इमर्जन्सी व ट्रॉमा केअर',
      'मॉड्युलर ओटी व आयसीयू विभाग',
      'कॅशलेस टीपीए व मेडिक्लेम',
      '३-भाषिक दरपत्रक',
      'डिजिटल डिस्चार्ज व रिपोर्ट्स',
    ],
    rateKicker: 'अधिकृत रुग्णालय सेवा व शुल्क सूची',
    rateTitle: 'रुग्णालय दरपत्रक (टॅरिफ कार्ड)',
    rateSubtitle:
      'रूम भाडे, आयसीयू दर, तज्ज्ञ ओपीडी शुल्क, प्रसूती व शस्त्रक्रिया पॅकेजेस आणि निदान तपासण्यांचे पारदर्शक दर मराठी, हिंदी व इंग्रजीत.',
    viewCardsLabel: 'कार्ड्स',
    viewTableLabel: 'पूर्ण तक्ता',
    searchPlaceholder: 'आयसीयू बेड, रूम, ओपीडी, प्रसूती, सीटी स्कॅन शोधा...',
    clearSearch: 'साफ करा',
    printBtn: 'PDF प्रिंट',
    printHeaderNote:
      'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट विधेयक (२०२६) नुसार प्रसिद्ध अधिकृत ३-भाषिक रुग्णालय दरपत्रक (वॉर्ड, आयसीयू, ओपीडी व शस्त्रक्रिया).',
    printDateLabel: 'प्रिंट दिनांक',
    printComplianceFooter:
      'टीप: दर्शविलेले दर जनरल/सेमी-प्रायव्हेट वर्गासाठी प्रमाणित मूळ दर आहेत. रूम प्रकार, विशेष औषधे, इम्प्लांट किंवा अतिरिक्त आयसीयू उपचारांचे दर पूर्वकल्पना देऊन आकारले जातात.',
    categories: {
      all: 'सर्व सेवा',
      rooms: 'रूम व आयसीयू दर',
      consult: 'तज्ज्ञ ओपीडी',
      procedures: 'शस्त्रक्रिया व पॅकेजेस',
      diagnostics: 'इमेजिंग व लॅब',
    },
    colService: 'सेवा / रूम / शस्त्रक्रिया',
    colCategory: 'विभाग',
    colTime: 'आकारणी / मुक्काम',
    colRate: 'मूळ दर',
    colAction: 'अंदाज / चौकशी',
    popularLabel: 'महत्त्वाचे',
    bookBtn: 'चौकशी करा',
    addBtn: 'जोडा',
    addedBtn: 'जोडले',
    shortlistTitle: 'अंदाजे खर्च',
    shortlistSelectedSuffix: 'निवडल्या',
    shortlistEstimateLabel: 'एकूण अंदाजित मूळ दर',
    shortlistBookWaBtn: 'व्हॉट्सॲपवर कोटेशन घ्या',
    shortlistClearBtn: 'साफ करा',
    itemCountLabel: 'सेवा उपलब्ध',
    emptyTitle: 'जुळणारी सेवा सापडली नाही',
    emptyDesc: 'कृपया ICU, रूम, OPD, प्रसूती असा सोपा शब्द शोधा किंवा "सर्व सेवा" निवडा.',
    rateDisclaimer:
      'हे प्रमाणित मूळ दर असून अंतिम अंदाजित बिल रूम वर्ग, वैद्यकीय गुंतागुंत व विमा पॉलिसीनुसार ठरते.',
    moreTestsTitle: 'उपलब्ध स्पेशालिटी विभाग',
    moreTestsPrompt: 'विशिष्ट तज्ज्ञ डॉक्टर हवे आहेत का?',
    moreTestsCta: 'व्हॉट्सॲपवर ओपीडी वेळ विचारा →',
    moreTestsList: [
      'हृदयरोग विभाग (Cardiology)',
      'अस्थिरोग व सांधेरोपण (Orthopaedics)',
      'जनरल व दुर्बिण शस्त्रक्रिया',
      'स्त्रीरोग व प्रसूती विभाग',
      'बालरोग व नवजात आयसीयू (NICU)',
      'इंटरनल मेडिसिन व मधुमेह',
      'मेंदू व मज्जारोग (Neurology)',
      'किडनी व डायलिसिस विभाग',
      'मूत्ररोग (Urology) विभाग',
      'श्वसनरोग व छाती विभाग',
      'कान-नाक-घसा (ENT) विभाग',
      'नेत्ररोग व मोतीबिंदू शस्त्रक्रिया',
      'त्वचारोग विभाग',
      'फिजिओथेरपी व पुनर्वसन',
      'भूलतज्ज्ञ व पेन क्लिनिक',
      '२४×७ फार्मसी व रक्त सहाय्य',
    ],
    whyUsKicker: 'कुटुंबांचा आमच्यावर विश्वास का?',
    whyUsTitle: 'सुरक्षित व पारदर्शक रुग्णालय सेवा',
    whyUsSubtitle:
      'नियोजित किंवा तातडीच्या उपचारादरम्यान रुग्ण आणि नातेवाईकांना पूर्ण स्पष्टता देणारी सहा वैशिष्ट्ये.',
    whyUsItems: [
      {
        number: '01',
        title: '२४×७ इमर्जन्सी व ट्रॉमा केअर',
        desc: 'स्वतंत्र कॅज्युअल्टी बेड, त्वरित डॉक्टर तपासणी, अत्याधुनिक मॉनिटर्स आणि रुग्णवाहिका समन्वय दिवसरात्र उपलब्ध.',
      },
      {
        number: '02',
        title: 'अत्याधुनिक आयसीयू (ICU) विभाग',
        desc: 'काचेची स्वतंत्र केबिन, मल्टिपॅरा मॉनिटर, व्हेंटिलेटर सुविधा आणि प्रशिक्षित नर्सिंग स्टाफची अखंड देखरेख.',
      },
      {
        number: '03',
        title: 'मॉड्युलर ऑपरेशन थिएटर',
        desc: 'निर्जंतुक लॅमिनार एअरफ्लो ओटीमध्ये दुर्बिण शस्त्रक्रिया, अस्थिरोग, प्रसूती व तातडीच्या शस्त्रक्रिया सुरक्षितपणे.',
      },
      {
        number: '04',
        title: '३-भाषिक प्रसिद्ध दरपत्रक',
        desc: 'मराठी, हिंदी व इंग्रजीत रूम, आयसीयू, ओपीडी व पॅकेजचे स्पष्ट दर—कोणतेही छुपे शुल्क नाही.',
      },
      {
        number: '05',
        title: 'कॅशलेस विमा व टीपीए डेस्क',
        desc: 'प्रमुख आरोग्य विमा कंपन्या व टीपीए (TPA) द्वारे कॅशलेस मंजुरीसाठी स्वतंत्र समन्वयक.',
      },
      {
        number: '06',
        title: 'सोपा डिस्चार्ज व डिजिटल नोंदी',
        desc: 'तपशीलवार बिल, सोप्या भाषेतील डिस्चार्ज समरी आणि सर्व रिपोर्ट्स थेट व्हॉट्सॲपवर उपलब्ध.',
      },
    ],
    galleryKicker: 'रुग्णालय पायाभूत सुविधा',
    galleryTitle: 'आमच्या रुग्णालय विभागांची झलक',
    gallerySubtitle:
      'प्रत्यक्ष आयसीयू विभाग, मॉड्युलर ऑपरेशन थिएटर, स्वच्छ डिलक्स रूम आणि हृदयरोग/सोनोग्राफी कक्ष.',
    galleryItems: {
      icuCare: {
        tag: 'अतिदक्षता विभाग',
        title: 'आयसीयू व काचेचे मॉनिटरिंग केबिन',
        subtitle: '२४×७ तज्ज्ञ डॉक्टर, मल्टिपॅरा मॉनिटर्स आणि प्रशिक्षित क्रिटिकल केअर नर्सेस.',
      },
      modularOt: {
        tag: 'शस्त्रक्रिया विभाग',
        title: 'मॉड्युलर ऑपरेशन थिएटर',
        subtitle: 'दुर्बिण शस्त्रक्रिया, अस्थिरोग व प्रसूतीसाठी निर्जंतुक एलईडी शस्त्रक्रिया कक्ष.',
      },
      privateRoom: {
        tag: 'इनपेशंट वॉर्ड',
        title: 'प्रायव्हेट डिलक्स एसी रूम',
        subtitle: 'मोटाराइज्ड बेड, ऑक्सिजन लाईन, मॉनिटर व नातेवाईकांसाठी सोफा सुविधा.',
      },
      ecgSuite: {
        tag: 'निदान विभाग',
        title: '२डी इको, ईसीजी व सोनोग्राफी कक्ष',
        subtitle: 'रुग्णालयातच हृदयाची तपासणी व उच्च दर्जाचे रेडिओलॉजी रिपोर्ट्स.',
      },
    },
    doctorsKicker: 'वैद्यकीय नेतृत्व',
    doctorsTitle: 'वरिष्ठ तज्ज्ञ डॉक्टर्स',
    doctorsSubtitle:
      'स्पष्ट मार्गदर्शन आणि नैतिक उपचारांसह रुग्णालय विभागांचे नेतृत्व करणारे अनुभवी तज्ज्ञ.',
    doc1Role: 'वैद्यकीय संचालक व वरिष्ठ लॅप्रोस्कोपिक सर्जन',
    doc1Timing: 'सोम – शनि · स. १०:०० – ०१:३०, सायं. ०५:३० – ०८:३०',
    doc2Name: 'डॉ. सुनीता शर्मा',
    doc2Qual: 'MBBS, MD (मेडिसिन), IDCCM',
    doc2Role: 'मेडिसिन व आयसीयू (ICU) विभागप्रमुख',
    doc2Exp: '१५+ वर्षे',
    doc2Timing: 'सोम – शनि · स. ०९:०० – ०१:००, सायं. ०५:०० – ०८:००',
    docBookBtn: 'ओपीडी अपॉइंटमेंट घ्या',
    expLabel: 'अनुभव',
    opdLabel: 'ओपीडी वेळ',
    admissionKicker: 'ॲडमिशन व विमा सहाय्य',
    admissionTitle: 'रूम, आयसीयू व कॅशलेस टीपीए डेस्क',
    admissionSubtitle:
      'शस्त्रक्रिया, प्रसूती किंवा तातडीच्या ॲडमिशनसाठी रूमची उपलब्धता, अंदाजे दर व कॅशलेस विमा पात्रता थेट व्हॉट्सॲपवर तपासा.',
    admissionPoints: [
      'प्रमुख आरोग्य विमा व टीपीए (TPA) साठी कॅशलेस प्री-ऑथोरायझेशन सहाय्य',
      'आयुष्मान भारत / PM-JAY व MJPJAY पात्र कुटुंबांसाठी मार्गदर्शन',
      'नियोजित ॲडमिशनपूर्वी लेखी अंदाजित खर्चाचा तपशील',
      '२४×७ फार्मसी, ऑक्सिजन पुरवठा व तात्काळ रुग्णवाहिका समन्वय',
    ],
    admissionCta: 'रूम व टीपीए चौकशी करा',
    admissionCaptionTitle: 'प्रायव्हेट व शेअरिंग वॉर्ड्स',
    admissionCaptionSub: 'स्वच्छ व सुरक्षित रुग्णालयीन सेवा',
    reportKicker: 'डिजिटल नोंदी व रिपोर्ट्स',
    reportTitle: 'रिपोर्ट्स व डिस्चार्ज समरी मिळवा',
    reportSubtitle:
      'तपासणी रिपोर्ट्स व डिस्चार्ज समरी तयार झाल्यावर डिजिटल स्वरूपात पाठवली जाते. पुन्हा मिळवण्यासाठी तुमचा UHID / पेशंट आयडी टाका.',
    reportCardTitle: 'व्हॉट्सॲपवर नोंदी मागवा',
    reportCardDesc: 'तुमच्या रुग्णालय फाईल किंवा पावतीवरील UHID / IPD क्रमांक खाली टाका.',
    reportInputPlaceholder: 'UHID / IPD आयडी टाका (उदा. SH-2026-104)',
    reportGetBtn: 'प्रत मागवा',
    reportErrorEmpty: 'कृपया पावतीवरील वैध UHID किंवा पेशंट आयडी प्रविष्ट करा.',
    reportReadyTitle: 'UHID साठी विनंती तयार',
    reportReadyDesc: 'मेडिकल रेकॉर्ड्स डेस्ककडून PDF रिपोर्ट किंवा डिस्चार्ज समरी मिळवण्यासाठी खाली दाबा.',
    reportSendWaBtn: 'व्हॉट्सॲपवर विनंती पाठवा',
    reportAltLabel: 'UHID / पेशंट आयडी जवळ नाही का?',
    reportAltBtn: 'मेडिकल रेकॉर्ड्स डेस्कला मेसेज करा',
    testimonialsKicker: 'रुग्ण व कुटुंबांचे अनुभव',
    testimonialsTitle: 'शहरातील अनेक कुटुंबांचा विश्वास',
    testimonialsSubtitle:
      'इमर्जन्सी प्रतिसाद, शस्त्रक्रिया काळजी, नर्सिंग सेवा आणि पारदर्शक बिलिंगबद्दल खरे अनुभव.',
    testimonialsShowAll: 'अधिक अनुभव',
    testimonials: [
      {
        name: 'रमेश शिंदे',
        area: 'कोथरूड',
        service: 'इमर्जन्सी व आयसीयू उपचार',
        quote:
          'बाबांना रात्री अचानक छातीत दुखू लागल्यावर कॅज्युअल्टी टीमने काही मिनिटांत स्थिर केले. मराठीत आयसीयू व रूम दर आधीच दिसल्यामुळे मोठा विश्वास मिळाला.',
        rating: '5.0',
      },
      {
        name: 'प्रिया व निखिल जोशी',
        area: 'कर्वे नगर',
        service: 'प्रसूती पॅकेज',
        quote:
          'प्रायव्हेट डिलक्स रूममध्ये संपूर्ण प्रसूतीचा अनुभव खूप सुरक्षित होता. नर्सेसची काळजी उत्तम होती आणि अंतिम बिल दिलेल्या अंदाजाशी तंतोतंत जुळले.',
        rating: '5.0',
      },
      {
        name: 'अस्लम खान',
        area: 'वारजे',
        service: 'दुर्बिण शस्त्रक्रिया',
        quote:
          'डॉ. देशमुखांनी ऑपरेशनपूर्वी सर्व माहिती सोप्या भाषेत सांगितली. टीपीए डेस्कने कॅशलेस मंजुरी वेळेत करून दिली व दोन दिवसांत डिस्चार्ज मिळाला.',
        rating: '5.0',
      },
      {
        name: 'अंजली कुलकर्णी',
        area: 'बाणेर',
        service: '२डी इको व तज्ज्ञ ओपीडी',
        quote:
          'स्वच्छ कॉरिडॉर, तज्ज्ञ ओपीडीसाठी कमी प्रतीक्षा आणि प्रत्येक शुल्क समजावून सांगणारा विनम्र बिलिंग स्टाफ.',
        rating: '4.9',
      },
    ],
    contactKicker: 'आमचे स्थान व संपर्क',
    contactTitle: 'इमर्जन्सी, पत्ता व वेळा',
    contactSubtitle:
      'आमची कॅज्युअल्टी व रुग्णवाहिका सेवा २४×७ सुरू आहे. ओपीडी किंवा ॲडमिशन चौकशीसाठी थेट व्हॉट्सॲपवर संपर्क साधा.',
    timingsTitle: 'रुग्णालयाच्या वेळा',
    morningOpd: 'सकाळची तज्ज्ञ ओपीडी',
    eveningOpd: 'संध्याकाळची तज्ज्ञ ओपीडी',
    emergencyHours: 'इमर्जन्सी, आयसीयू व फार्मसी',
    visitingHours: 'रुग्ण भेटण्याच्या वेळा',
    sundayNote: 'रविवार: २४×७ इमर्जन्सी, आयसीयू व वॉर्ड सुरू. नियमित ओपीडी बंद.',
    addressLabel: 'रुग्णालयाचा पत्ता',
    phoneLabel: '२४×७ हेल्पलाईन / व्हॉट्सॲप',
    emergencyLabel: '२४×७ इमर्जन्सी व रुग्णवाहिका',
    chatWaBtn: 'व्हॉट्सॲप डेस्क',
    callNowBtn: 'इमर्जन्सी कॉल',
    mapCardTag: 'Google Maps',
    openMapsBtn: 'दिशा पहा',
    footerCompliance:
      'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट विधेयक (२०२६) च्या पारदर्शकता मार्गदर्शक तत्त्वांनुसार प्रसिद्ध अधिकृत ३-भाषिक रुग्णालय दरपत्रक.',
    footerQuickLinks: 'महत्त्वाचे दुवे',
    footerContact: 'रुग्णालय डेस्क',
    footerRights: 'सर्व हक्क राखीव.',
    footerPowered: 'Quantum Digital Solutions द्वारे निर्मित',
    floatingWaLabel: 'ओपीडी / मदत',
    typeLabels: {
      hospital: 'मल्टीस्पेशालिटी रुग्णालय',
      clinic: 'क्लिनिक',
      lab: 'पॅथॉलॉजी लॅब',
    },
  },
  hi: {
    utilityHome: '24×7 इमरजेंसी व एम्बुलेंस सेवा',
    utilityHours: 'इमरजेंसी 24×7 · ओपीडी प्रा. 09:00 – रा. 09:00',
    navRateCard: 'रेट कार्ड',
    navWhyUs: 'विशेषताएं',
    navFacility: 'वार्ड व ओटी',
    navReports: 'रिपोर्ट्स',
    navContact: 'संपर्क',
    navBookWa: 'ओपीडी बुक करें',
    heroKicker: {
      hospital: '24×7 मल्टीस्पेशलिटी अस्पताल · इमरजेंसी, आईसीयू व मॉड्यूलर ओटी',
      clinic: 'पारदर्शी शुल्क के साथ भरोसेमंद पारिवारिक देखभाल',
      lab: 'ऑटोमेटेड पैथोलॉजी व डायग्नोस्टिक सेंटर',
    },
    heroSubtitle: {
      hospital:
        '24×7 इमरजेंसी, आईसीयू, मॉड्यूलर ओटी, कैशलेस टीपीए (TPA) डेस्क और हर परिवार के लिए मराठी, हिंदी व अंग्रेजी में प्रकाशित आधिकारिक अस्पताल रेट कार्ड।',
      clinic:
        'सटीक निदान, अनुभवी डॉक्टर और 3-भाषा आधिकारिक रेट कार्ड। सीधे व्हाट्सएप पर अपॉइंटमेंट बुक करें।',
      lab:
        'कैलिब्रेटेड ऑटोमेटेड ब्लड एनालाइज़र और उसी दिन व्हाट्सएप पर डिजिटल PDF रिपोर्ट।',
    },
    heroBtnWa: 'विशेषज्ञ ओपीडी बुक करें',
    heroBtnRateCard: 'रेट कार्ड देखें',
    heroStats: [
      { value: '100+', label: 'बेड्स व आईसीयू' },
      { value: '25+', label: 'विशेषज्ञ डॉक्टर' },
      { value: '24×7', label: 'इमरजेंसी व ओटी' },
      { value: '4.9 ★', label: 'मरीज़ रेटिंग' },
    ],
    heroSealTop: 'महाराष्ट्र बिल 2026 अनुरूप',
    heroSealSub: '3-भाषा अस्पताल रेट कार्ड',
    heroCaptionTitle: '24×7 एडमिशन व टीपीए डेस्क',
    heroCaptionSub: 'कैशलेस स्वीकृति व तुरंत रूम जानकारी',
    heroTrustStrip: [
      '24×7 इमरजेंसी व ट्रॉमा केयर',
      'मॉड्यूलर ओटी व आईसीयू विंग',
      'कैशलेस टीपीए व मेडिक्लेम',
      '3-भाषा रेट कार्ड',
      'डिजिटल डिस्चार्ज व रिपोर्ट्स',
    ],
    rateKicker: 'आधिकारिक अस्पताल शुल्क सूची',
    rateTitle: 'अस्पताल रेट कार्ड (टैरिफ)',
    rateSubtitle:
      'रूम किराया, आईसीयू शुल्क, विशेषज्ञ ओपीडी फीस, प्रमुख सर्जरी व डिलीवरी पैकेज और जांच दरें मराठी, हिंदी व अंग्रेजी में स्पष्ट रूप से।',
    viewCardsLabel: 'कार्ड्स',
    viewTableLabel: 'पूर्ण टेबल',
    searchPlaceholder: 'आईसीयू बेड, रूम, ओपीडी, डिलीवरी, सीटी स्कैन खोजें...',
    clearSearch: 'साफ़ करें',
    printBtn: 'PDF प्रिंट',
    printHeaderNote:
      'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट बिल (2026) के अंतर्गत प्रदर्शित मानक 3-भाषा अस्पताल रेट कार्ड (वार्ड, आईसीयू, ओपीडी व सर्जरी)।',
    printDateLabel: 'प्रिंट तिथि',
    printComplianceFooter:
      'नोट: दर्शाई गई दरें जनरल/सेमी-प्राइवेट श्रेणी के मानक मूल शुल्क हैं। रूम वर्ग, विशेष इम्प्लांट, दवाइयों या अतिरिक्त आईसीयू देखभाल के शुल्क पूर्व सूचना के साथ लागू होते हैं।',
    categories: {
      all: 'सभी सेवाएं',
      rooms: 'रूम व आईसीयू दर',
      consult: 'विशेषज्ञ ओपीडी',
      procedures: 'सर्जरी व पैकेज',
      diagnostics: 'इमेजिंग व लैब',
    },
    colService: 'सेवा / रूम / सर्जरी',
    colCategory: 'विभाग',
    colTime: 'आधार / स्टे',
    colRate: 'मूल शुल्क',
    colAction: 'अनुमान / पूछताछ',
    popularLabel: 'प्रमुख',
    bookBtn: 'पूछताछ करें',
    addBtn: 'जोड़ें',
    addedBtn: 'जोड़ा',
    shortlistTitle: 'अनुमानित खर्च',
    shortlistSelectedSuffix: 'चयनित',
    shortlistEstimateLabel: 'कुल अनुमानित मूल दर',
    shortlistBookWaBtn: 'व्हाट्सएप पर कोटेशन पाएं',
    shortlistClearBtn: 'साफ़ करें',
    itemCountLabel: 'सेवाएं उपलब्ध',
    emptyTitle: 'कोई मिलती-जुलती सेवा नहीं मिली',
    emptyDesc: 'कृपया ICU, रूम, OPD, डिलीवरी जैसा सरल शब्द खोजें या "सभी सेवाएं" चुनें।',
    rateDisclaimer:
      'ये मानक मूल दरें हैं। अंतिम अनुमानित बिल रूम श्रेणी, उपचार की जटिलता और टीपीए पॉलिसी शर्तों पर निर्भर करता है।',
    moreTestsTitle: 'उपलब्ध स्पेशलिटी विभाग',
    moreTestsPrompt: 'किसी विशेष डॉक्टर से मिलना है?',
    moreTestsCta: 'व्हाट्सएप पर ओपीडी समय पूछें →',
    moreTestsList: [
      'हृदय रोग (Cardiology)',
      'हड्डी व जोड़ प्रत्यारोपण (Orthopaedics)',
      'जनरल व दूरबीन सर्जरी',
      'स्त्री रोग व प्रसूति विभाग',
      'बाल रोग व नवजात आईसीयू (NICU)',
      'इंटरनल मेडिसिन व मधुमेह',
      'न्यूरोलॉजी व स्ट्रोक केयर',
      'नेफ्रोलॉजी व डायलिसिस यूनिट',
      'यूरोलॉजी विभाग',
      'श्वसन व छाती रोग विभाग',
      'ईएनटी (कान-नाक-गला)',
      'नेत्र रोग व मोतियाबिंद',
      'त्वचा रोग विभाग',
      'फिजियोथेरेपी व रिहैब',
      'एनेस्थीसिया व पेन क्लिनिक',
      '24×7 फार्मेसी व ब्लड सपोर्ट',
    ],
    whyUsKicker: 'परिवार हम पर भरोसा क्यों करते हैं',
    whyUsTitle: 'सुरक्षित व पारदर्शी अस्पताल सेवा',
    whyUsSubtitle:
      'नियोजित या आपातकालीन भर्ती के दौरान परिवारों को पूरी स्पष्टता देने वाले छह मानक।',
    whyUsItems: [
      {
        number: '01',
        title: '24×7 इमरजेंसी व ट्रॉमा केयर',
        desc: 'तत्काल कैज़ुअल्टी बेड, इमरजेंसी डॉक्टर, मॉनिटर्स और एम्बुलेंस समन्वय चौबीसों घंटे उपलब्ध।',
      },
      {
        number: '02',
        title: 'उन्नत आईसीयू (ICU) यूनिट',
        desc: 'ग्लास-बे आइसोलेशन, मल्टीपैरा मॉनिटरिंग, वेंटिलेटर सुविधा और 1:1 क्रिटिकल केयर नर्सिंग।',
      },
      {
        number: '03',
        title: 'मॉड्यूलर ऑपरेशन थिएटर',
        desc: 'स्टेराइल लैमिनार एयरफ्लो ओटी में लैप्रोस्कोपिक, ऑर्थोपेडिक, डिलीवरी व इमरजेंसी सर्जरी।',
      },
      {
        number: '04',
        title: '3-भाषा प्रकाशित रेट कार्ड',
        desc: 'मराठी, हिंदी और अंग्रेजी में रूम, आईसीयू, ओपीडी व पैकेज दरें पहले से स्पष्ट—कोई छिपा शुल्क नहीं।',
      },
      {
        number: '05',
        title: 'कैशलेस बीमा व टीपीए डेस्क',
        desc: 'प्रमुख हेल्थ इंश्योरेंस कंपनियों व टीपीए से कैशलेस प्री-ऑथोराइज़ेशन में समर्पित सहायता।',
      },
      {
        number: '06',
        title: 'डिजिटल डिस्चार्ज व रिकॉर्ड्स',
        desc: 'स्पष्ट बिल, सरल डिस्चार्ज समरी और सभी लैब/स्कैन रिपोर्ट व्हाट्सएप पर उपलब्ध।',
      },
    ],
    galleryKicker: 'अस्पताल संरचना',
    galleryTitle: 'हमारे अस्पताल विंग्स की झलक',
    gallerySubtitle:
      'वास्तविक आईसीयू बे, मॉड्यूलर ऑपरेशन थिएटर, स्वच्छ प्राइवेट रूम और कार्डियक/इमेजिंग सूट।',
    galleryItems: {
      icuCare: {
        tag: 'क्रिटिकल केयर',
        title: 'आईसीयू व ग्लास-बे मॉनिटरिंग',
        subtitle: '24×7 इंटेंसिविस्ट निगरानी, मल्टीपैरा मॉनिटर व प्रशिक्षित नर्सिंग टीम।',
      },
      modularOt: {
        tag: 'सर्जिकल विंग',
        title: 'मॉड्यूलर ऑपरेशन थिएटर',
        subtitle: 'दूरबीन, हड्डी व प्रसूति सर्जरी के लिए स्टेराइल एलईडी ऑपरेशन कक्ष।',
      },
      privateRoom: {
        tag: 'इनपेशेंट वार्ड',
        title: 'प्राइवेट डीलक्स एसी रूम',
        subtitle: 'मोटराइज्ड बेड, ऑक्सीजन लाइन, मॉनिटर और अटेंडेंट सोफा सुविधा।',
      },
      ecgSuite: {
        tag: 'डायग्नोस्टिक्स',
        title: '2D इको, ईसीजी व सोनोग्राफी सूट',
        subtitle: 'अस्पताल के भीतर ही हृदय जांच और उच्च गुणवत्ता वाली रेडियोलॉजी।',
      },
    },
    doctorsKicker: 'चिकित्सा नेतृत्व',
    doctorsTitle: 'वरिष्ठ विशेषज्ञ डॉक्टर्स',
    doctorsSubtitle:
      'स्पष्ट मार्गदर्शन और नैतिक उपचार के साथ विभागों का नेतृत्व करने वाले अनुभवी चिकित्सक।',
    doc1Role: 'मेडिकल डायरेक्टर व वरिष्ठ लैप्रोस्कोपिक सर्जन',
    doc1Timing: 'सोम – शनि · प्रा. 10:00 – 01:30, सायं 05:30 – 08:30',
    doc2Name: 'डॉ. सुनीता शर्मा',
    doc2Qual: 'MBBS, MD (मेडिसिन), IDCCM',
    doc2Role: 'मेडिसिन व आईसीयू (ICU) विभागाध्यक्ष',
    doc2Exp: '15+ वर्ष',
    doc2Timing: 'सोम – शनि · प्रा. 09:00 – 01:00, सायं 05:00 – 08:00',
    docBookBtn: 'ओपीडी अपॉइंटमेंट लें',
    expLabel: 'अनुभव',
    opdLabel: 'ओपीडी समय',
    admissionKicker: 'भर्ती व बीमा सहायता',
    admissionTitle: 'रूम, आईसीयू व कैशलेस टीपीए डेस्क',
    admissionSubtitle:
      'सर्जरी, प्रसूति या आपातकालीन भर्ती के लिए रूम उपलब्धता, अनुमानित शुल्क और कैशलेस बीमा पात्रता सीधे व्हाट्सएप पर जांचें।',
    admissionPoints: [
      'प्रमुख हेल्थ इंश्योरेंस व टीपीए के लिए कैशलेस प्री-ऑथोराइज़ेशन सहायता',
      'आयुष्मान भारत / PM-JAY व MJPJAY पात्र परिवारों के लिए मार्गदर्शन',
      'नियोजित भर्ती से पहले लिखित अनुमानित खर्च विवरण',
      '24×7 फार्मेसी, ऑक्सीजन लाइन और त्वरित एम्बुलेंस समन्वय',
    ],
    admissionCta: 'रूम व टीपीए पूछताछ करें',
    admissionCaptionTitle: 'प्राइवेट व शेयरिंग वार्ड',
    admissionCaptionSub: 'स्वच्छ व सुरक्षित अस्पताल देखभाल',
    reportKicker: 'डिजिटल रिपोर्ट्स व रिकॉर्ड्स',
    reportTitle: 'रिपोर्ट्स व डिस्चार्ज समरी पाएं',
    reportSubtitle:
      'सत्यापन के बाद लैब रिपोर्ट व डिस्चार्ज समरी डिजिटल रूप में भेजी जाती है। दोबारा मंगाने के लिए UHID / पेशेंट आईडी डालें।',
    reportCardTitle: 'व्हाट्सएप पर रिकॉर्ड मंगाएं',
    reportCardDesc: 'अपनी अस्पताल फाइल या रसीद पर छपा UHID / IPD नंबर दर्ज करें।',
    reportInputPlaceholder: 'UHID / IPD आईडी डालें (उदा. SH-2026-104)',
    reportGetBtn: 'कॉपी पाएं',
    reportErrorEmpty: 'कृपया अपनी रसीद वाला सही UHID या पेशेंट आईडी दर्ज करें।',
    reportReadyTitle: 'UHID के लिए अनुरोध तैयार',
    reportReadyDesc: 'मेडिकल रिकॉर्ड्स डेस्क से PDF रिपोर्ट या डिस्चार्ज समरी मंगाने के लिए नीचे दबाएं।',
    reportSendWaBtn: 'व्हाट्सएप पर अनुरोध भेजें',
    reportAltLabel: 'क्या UHID / पेशेंट आईडी पास नहीं है?',
    reportAltBtn: 'मेडिकल रिकॉर्ड्स डेस्क को मैसेज करें',
    testimonialsKicker: 'मरीज़ों व परिवारों की राय',
    testimonialsTitle: 'शहर के परिवारों का भरोसा',
    testimonialsSubtitle:
      'इमरजेंसी सेवा, सर्जिकल केयर, विनम्र नर्सिंग और पारदर्शी बिलिंग पर वास्तविक अनुभव।',
    testimonialsShowAll: 'और समीक्षाएं',
    testimonials: [
      {
        name: 'रमेश शिंदे',
        area: 'कोथरूड',
        service: 'इमरजेंसी व आईसीयू सेवा',
        quote:
          'रात में पिताजी को सीने में दर्द होने पर कैज़ुअल्टी टीम ने तुरंत संभाला। ऑनलाइन मराठी व हिंदी में आईसीयू शुल्क साफ दिखने से पूरा भरोसा मिला।',
        rating: '5.0',
      },
      {
        name: 'प्रिया व निखिल जोशी',
        area: 'कर्वे नगर',
        service: 'डिलीवरी पैकेज',
        quote:
          'प्राइवेट डीलक्स रूम में डिलीवरी का पूरा अनुभव बहुत सुरक्षित रहा। नर्सिंग स्टाफ ने हर समय ध्यान रखा और बिल बिल्कुल पहले बताए अनुमान के अनुसार था।',
        rating: '5.0',
      },
      {
        name: 'अस्लम खान',
        area: 'वारजे',
        service: 'लैप्रोस्कोपिक सर्जरी',
        quote:
          'डॉ. देशमुख ने ऑपरेशन से पहले सब कुछ सरल भाषा में समझाया। टीपीए डेस्क ने कैशलेस प्रक्रिया आसानी से पूरी कराई।',
        rating: '5.0',
      },
      {
        name: 'अंजलि कुलकर्णी',
        area: 'बाणेर',
        service: '2D इको व विशेषज्ञ ओपीडी',
        quote:
          'स्वच्छ अस्पताल कॉरिडोर, कम इंतज़ार और हर शुल्क विस्तार से समझाने वाला विनम्र बिलिंग स्टाफ।',
        rating: '4.9',
      },
    ],
    contactKicker: 'हमारा स्थान व संपर्क',
    contactTitle: 'इमरजेंसी, पता व समय',
    contactSubtitle:
      'हमारी कैज़ुअल्टी व एम्बुलेंस सेवा 24×7 उपलब्ध है। विशेषज्ञ ओपीडी या भर्ती पूछताछ के लिए व्हाट्सएप पर संपर्क करें।',
    timingsTitle: 'अस्पताल का समय',
    morningOpd: 'सुबह की विशेषज्ञ ओपीडी',
    eveningOpd: 'शाम की विशेषज्ञ ओपीडी',
    emergencyHours: 'इमरजेंसी, आईसीयू व फार्मेसी',
    visitingHours: 'मरीज़ से मिलने का समय',
    sundayNote: 'रविवार: 24×7 इमरजेंसी, आईसीयू व वार्ड खुले। नियमित ओपीडी बंद।',
    addressLabel: 'अस्पताल का पता',
    phoneLabel: '24×7 हेल्पलाइन / व्हाट्सएप',
    emergencyLabel: '24×7 इमरजेंसी व एम्बुलेंस',
    chatWaBtn: 'व्हाट्सएप डेस्क',
    callNowBtn: 'इमरजेंसी कॉल',
    mapCardTag: 'Google Maps',
    openMapsBtn: 'दिशा देखें',
    footerCompliance:
      'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट बिल (2026) के पारदर्शिता दिशानिर्देशों के अनुरूप ऑनलाइन प्रकाशित आधिकारिक 3-भाषा अस्पताल रेट कार्ड।',
    footerQuickLinks: 'त्वरित लिंक',
    footerContact: 'अस्पताल डेस्क',
    footerRights: 'सर्वाधिकार सुरक्षित।',
    footerPowered: 'Quantum Digital Solutions द्वारा निर्मित',
    floatingWaLabel: 'ओपीडी / मदद',
    typeLabels: {
      hospital: 'मल्टीस्पेशलिटी अस्पताल',
      clinic: 'क्लिनिक',
      lab: 'पैथोलॉजी लैब',
    },
  },
};
