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
    clinicExam: { title: string; subtitle: string; tag: string };
    hospitalWard: { title: string; subtitle: string; tag: string };
    labAction: { title: string; subtitle: string; tag: string };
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
  homeKicker: string;
  homeTitle: string;
  homeSubtitle: string;
  homePoints: string[];
  homeCta: string;
  homeCaptionTitle: string;
  homeCaptionSub: string;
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
  labHours: string;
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
    utilityHome: 'Home Sample Collection Available',
    utilityHours: 'Mon–Sat · 07:30 AM – 09:00 PM',
    navRateCard: 'Rate Card',
    navWhyUs: 'Why Us',
    navFacility: 'Facility',
    navReports: 'Reports',
    navContact: 'Contact',
    navBookWa: 'Book Test',
    heroKicker: {
      clinic: 'Serving families with transparent pricing',
      lab: 'Automated pathology & diagnostic center',
      hospital: 'Multispecialty outpatient & inpatient care',
    },
    heroSubtitle: {
      clinic:
        'Accurate diagnosis, experienced physicians, and an official 3-language rate card published upfront. Book consultations or lab tests directly on WhatsApp.',
      lab:
        'Calibrated automated blood analyzers, sterile home sample collection, and verified same-day digital PDF reports delivered cleanly to your WhatsApp.',
      hospital:
        'Comprehensive clinical care backed by transparent procedure, OPD, and diagnostic rates published in Marathi, Hindi, and English for every family.',
    },
    heroBtnWa: 'Book on WhatsApp',
    heroBtnRateCard: 'View Rate Card',
    heroStats: [
      { value: '18+', label: 'Years Experience' },
      { value: '50+', label: 'Tests Available' },
      { value: '15,000+', label: 'Patients Served' },
      { value: '4.9 ★', label: 'Patient Rating' },
    ],
    heroSealTop: 'MH Bill 2026 Compliant',
    heroSealSub: '3-Language Digital Rate Card',
    heroCaptionTitle: 'Reports in 2–4 Hours',
    heroCaptionSub: 'Delivered as PDF on WhatsApp',
    heroTrustStrip: [
      'NABL Compliant Practices',
      'Reports in 2–4 Hours',
      'Home Sample Collection',
      '3-Language Rate Card',
      'Digital PDF Reports',
    ],
    rateKicker: 'Our Services & Official Rate Card',
    rateTitle: 'Tests & Transparent Pricing',
    rateSubtitle:
      'Every consultation fee, blood test, ECG, scan, and preventive health package published in Marathi, Hindi, and English.',
    viewCardsLabel: 'Cards',
    viewTableLabel: 'Full Table',
    searchPlaceholder: 'Search test (CBC, Thyroid, ECG)...',
    clearSearch: 'Clear',
    printBtn: 'Print PDF',
    printHeaderNote:
      'Displayed pursuant to the Maharashtra Clinical Establishments Bill (2026) — Standard Principal Service Rate Card.',
    printDateLabel: 'Printed on',
    printComplianceFooter:
      'Note: Charges shown are standard base rates inclusive of clinic sample collection. Emergency after-hours or specialized consumables, if required, are communicated prior to billing.',
    categories: {
      all: 'All Services',
      consult: 'Consultation',
      pathology: 'Pathology & Lab',
      imaging: 'Imaging & ECG',
      packages: 'Health Packages',
    },
    colService: 'Service / Investigation',
    colCategory: 'Department',
    colTime: 'Report Time',
    colRate: 'Standard Rate',
    colAction: 'Select / Book',
    popularLabel: 'Popular',
    bookBtn: 'Book Now',
    addBtn: 'Add',
    addedBtn: 'Added',
    shortlistTitle: 'Estimate Tray',
    shortlistSelectedSuffix: 'selected',
    shortlistEstimateLabel: 'Estimated Total',
    shortlistBookWaBtn: 'Send Estimate on WhatsApp',
    shortlistClearBtn: 'Clear',
    itemCountLabel: 'services shown',
    emptyTitle: 'No matching service found',
    emptyDesc: 'Try a simpler keyword like CBC, Thyroid, OPD, or reset to All Services.',
    rateDisclaimer:
      'Standardized base rates inclusive of clinic sample collection. Home sample collection can be scheduled directly on WhatsApp.',
    moreTestsTitle: 'More Tests Available',
    moreTestsPrompt: "Don't see your test?",
    moreTestsCta: 'Ask us on WhatsApp →',
    moreTestsList: [
      'Widal Test',
      'CRP (C-Reactive Protein)',
      'Blood Group & Rh',
      'Prothrombin Time (PT/INR)',
      'Total Protein',
      'Bilirubin (Total / Direct)',
      'IgA / IgG / IgM',
      'Semen Analysis',
      'Hemoglobin (Hb)',
      'ESR',
      'Platelet Count',
      'Differential Count (DLC)',
      'Absolute Eosinophil Count',
      'Peripheral Smear',
      'Estradiol (E2)',
      'VDRL (Syphilis)',
    ],
    whyUsKicker: 'Why Patients Trust Us',
    whyUsTitle: 'What Makes Us Different',
    whyUsSubtitle:
      'Six clear standards that keep your diagnosis accurate, affordable, and stress-free.',
    whyUsItems: [
      {
        number: '01',
        title: 'Accurate Reports',
        desc: 'Calibrated automated hematology and biochemistry analyzers with daily internal quality checks for dependable clinical results.',
      },
      {
        number: '02',
        title: 'Qualified Medical Team',
        desc: 'Experienced MD physicians, pathologists, and trained technicians overseeing every consultation and lab report.',
      },
      {
        number: '03',
        title: 'Fast Report Delivery',
        desc: 'Routine blood test reports delivered within 2–4 hours. Urgent panels processed on priority and sent directly to WhatsApp.',
      },
      {
        number: '04',
        title: 'Affordable Transparent Pricing',
        desc: 'Every charge published upfront in Marathi, Hindi, and English with zero hidden fees at the reception counter.',
      },
      {
        number: '05',
        title: 'Doorstep Home Collection',
        desc: 'Too busy or elderly to travel? Our trained phlebotomist visits your home with sterile single-use collection kits.',
      },
      {
        number: '06',
        title: 'Digital Patient Records',
        desc: 'Fully computerized reporting and archived records so you can retrieve PDF copies anytime without losing paper sheets.',
      },
    ],
    galleryKicker: 'Our Facility',
    galleryTitle: 'Inside Our Center',
    gallerySubtitle:
      'Real examination rooms, hospital wards, automated analyzers, and dedicated ECG and sonography suites.',
    galleryItems: {
      clinicExam: {
        tag: 'OPD Suite',
        title: 'Patient Examination Room',
        subtitle: 'Digital BP, vitals monitoring, and unhurried physician consultations.',
      },
      hospitalWard: {
        tag: 'Hospital Wing',
        title: 'Clinical Corridor & Care Bay',
        subtitle: 'Doctors and nursing staff actively coordinating patient care.',
      },
      labAction: {
        tag: 'Pathology Lab',
        title: 'Automated Diagnostic Analyzers',
        subtitle: 'Barcoded sample processing for reliable, repeatable accuracy.',
      },
      ecgSuite: {
        tag: 'Imaging & ECG',
        title: 'ECG & Ultrasound Suite',
        subtitle: '12-lead cardiac tracing and high-resolution diagnostic sonography.',
      },
    },
    doctorsKicker: 'Medical Leadership',
    doctorsTitle: 'Consulting Doctors',
    doctorsSubtitle:
      'Experienced clinicians committed to clear explanations and ethical, evidence-based care.',
    doc1Role: 'Principal Physician & Medical Director',
    doc1Timing: 'Mon – Sat · 09:00 AM – 01:30 PM, 05:00 PM – 09:00 PM',
    doc2Name: 'Dr. Sunita Sharma',
    doc2Qual: 'MBBS, MD (Pathology)',
    doc2Role: 'Chief Pathologist & Lab Director',
    doc2Exp: '14+ Years',
    doc2Timing: 'Mon – Sat · 08:00 AM – 04:00 PM',
    docBookBtn: 'Consult on WhatsApp',
    expLabel: 'Experience',
    opdLabel: 'OPD Hours',
    homeKicker: 'Convenience First',
    homeTitle: 'Sample Collection at Your Doorstep',
    homeSubtitle:
      'Too busy to visit? Elderly or unwell? Our trained phlebotomist comes straight to your home for safe, hygienic blood and urine sample collection.',
    homePoints: [
      'Early morning fasting slots available from 06:30 AM onwards',
      'Sterile single-use vacuum tubes and barcoded labeling',
      'Digital PDF reports delivered straight to your WhatsApp within hours',
      'Dedicated coverage for senior citizens and bed-ridden patients',
    ],
    homeCta: 'Book Home Collection',
    homeCaptionTitle: 'Home Visit Service',
    homeCaptionSub: 'Safe & hygienic collection',
    reportKicker: 'Digital Reports',
    reportTitle: 'Access Your Report',
    reportSubtitle:
      'Digital PDF reports are sent to your WhatsApp automatically once verified. Enter your Patient ID below to request an instant resend.',
    reportCardTitle: 'Retrieve Report via WhatsApp',
    reportCardDesc: 'Enter the Patient ID printed on your clinic or lab receipt.',
    reportInputPlaceholder: 'Enter Patient ID (e.g. SS-2026-042)',
    reportGetBtn: 'Get Report',
    reportErrorEmpty: 'Please enter your Patient ID from your receipt.',
    reportReadyTitle: 'Request Ready for Patient ID',
    reportReadyDesc: 'Tap below to ask our lab desk to resend your verified PDF report on WhatsApp.',
    reportSendWaBtn: 'Request on WhatsApp',
    reportAltLabel: "Don't have your Patient ID handy?",
    reportAltBtn: 'Request via WhatsApp',
    testimonialsKicker: 'Patient Reviews',
    testimonialsTitle: 'What Our Patients Say',
    testimonialsSubtitle:
      'Trusted by families across the city for clear pricing, fast reports, and courteous staff.',
    testimonialsShowAll: 'More reviews',
    testimonials: [
      {
        name: 'Ramesh Shinde',
        area: 'Local Resident',
        service: 'Family Lab Testing',
        quote:
          'Seeing the exact rates upfront in Marathi gave our parents huge peace of mind. Reports are always accurate and arrive on WhatsApp without waiting at the counter.',
        rating: '5.0',
      },
      {
        name: 'Priya Joshi',
        area: 'Local Resident',
        service: 'CBC & Blood Sugar',
        quote:
          'Got my CBC and blood sugar done here. Very courteous staff, minimal waiting time, and my verified PDF report arrived on WhatsApp within three hours.',
        rating: '5.0',
      },
      {
        name: 'Aslam Khan',
        area: 'Senior Caregiver',
        service: 'Home Sample Collection',
        quote:
          'My elderly mother could not travel, so we booked home collection. The technician arrived right on time, was very gentle, and reports arrived in four hours.',
        rating: '5.0',
      },
      {
        name: 'Anjali Kulkarni',
        area: 'Working Professional',
        service: 'Executive Full Body Checkup',
        quote:
          'Clean facility, polite nurses, and transparent billing that matched the published online rate card to the rupee.',
        rating: '4.9',
      },
    ],
    contactKicker: 'Find Us',
    contactTitle: 'Contact & Location',
    contactSubtitle:
      'Visit our center for OPD consultations, diagnostic testing, or reach our desk directly on WhatsApp.',
    timingsTitle: 'Working Hours',
    morningOpd: 'Morning OPD',
    eveningOpd: 'Evening OPD',
    labHours: 'Lab Sample Collection',
    sundayNote: 'Sunday: Morning lab collection open (08:00 AM – 11:30 AM).',
    addressLabel: 'Address',
    phoneLabel: 'Phone / WhatsApp',
    emergencyLabel: 'Direct Booking Desk',
    chatWaBtn: 'WhatsApp Us',
    callNowBtn: 'Call Now',
    mapCardTag: 'Google Maps',
    openMapsBtn: 'Get Directions',
    footerCompliance:
      'Official 3-language service rate card published online in alignment with Maharashtra Clinical Establishments Bill (2026) transparency guidelines.',
    footerQuickLinks: 'Quick Links',
    footerContact: 'Contact',
    footerRights: 'All rights reserved.',
    footerPowered: 'Powered by Quantum Digital Solutions',
    floatingWaLabel: 'Book a Test',
    typeLabels: {
      clinic: 'Clinic',
      lab: 'Pathology Lab',
      hospital: 'Hospital',
    },
  },
  mr: {
    utilityHome: 'घरून रक्त संकलन सुविधा उपलब्ध',
    utilityHours: 'सोम–शनि · स. ०७:३० – रा. ०९:००',
    navRateCard: 'दरपत्रक',
    navWhyUs: 'वैशिष्ट्ये',
    navFacility: 'सुविधा',
    navReports: 'रिपोर्ट्स',
    navContact: 'संपर्क',
    navBookWa: 'टेस्ट बुक करा',
    heroKicker: {
      clinic: 'पारदर्शक दरांसह कुटुंबांची विश्वसनीय आरोग्यसेवा',
      lab: 'ऑटोमेटेड पॅथॉलॉजी व निदान केंद्र',
      hospital: 'मल्टीस्पेशालिटी ओपीडी व रुग्णालय सेवा',
    },
    heroSubtitle: {
      clinic:
        'अचूक निदान, अनुभवी डॉक्टर्स आणि मराठी, हिंदी व इंग्रजी भाषेत अधिकृत दरपत्रक. थेट व्हॉट्सॲपवरून अपॉइंटमेंट किंवा तपासणी बुक करा.',
      lab:
        'अत्याधुनिक ऑटोमेटेड रक्त तपासणी यंत्रणा, घरून सुरक्षित नमुना संकलन आणि त्याच दिवशी व्हॉट्सॲपवर डिजिटल PDF रिपोर्ट.',
      hospital:
        'प्रत्येक कुटुंबासाठी मराठी, हिंदी आणि इंग्रजीत स्पष्ट ओपीडी, उपचार व तपासणी दरांसह विश्वासार्ह वैद्यकीय सेवा.',
    },
    heroBtnWa: 'व्हॉट्सॲपवर बुक करा',
    heroBtnRateCard: 'दरपत्रक पहा',
    heroStats: [
      { value: '१८+', label: 'वर्षांचा अनुभव' },
      { value: '५०+', label: 'तपासण्या उपलब्ध' },
      { value: '१५,०००+', label: 'रुग्ण सेवा पूर्ण' },
      { value: '4.9 ★', label: 'रुग्ण रेटिंग' },
    ],
    heroSealTop: 'महाराष्ट्र विधेयक २०२६ सुसंगत',
    heroSealSub: '३-भाषिक डिजिटल दरपत्रक',
    heroCaptionTitle: '२–४ तासांत रिपोर्ट',
    heroCaptionSub: 'थेट व्हॉट्सॲपवर PDF रिपोर्ट',
    heroTrustStrip: [
      'NABL मानक कार्यपद्धती',
      '२–४ तासांत रिपोर्ट',
      'घरून रक्त संकलन',
      '३-भाषिक दरपत्रक',
      'डिजिटल PDF रिपोर्ट्स',
    ],
    rateKicker: 'आमच्या सेवा व अधिकृत दरपत्रक',
    rateTitle: 'तपासण्या व पारदर्शक दर',
    rateSubtitle:
      'सर्व डॉक्टर तपासणी शुल्क, रक्त चाचण्या, ईसीजी, एक्स-रे व हेल्थ पॅकेजेस मराठी, हिंदी आणि इंग्रजीत उपलब्ध.',
    viewCardsLabel: 'कार्ड्स',
    viewTableLabel: 'पूर्ण तक्ता',
    searchPlaceholder: 'तपासणी शोधा (CBC, थायरॉईड)...',
    clearSearch: 'साफ करा',
    printBtn: 'PDF प्रिंट',
    printHeaderNote:
      'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट विधेयक (२०२६) नुसार प्रसिद्ध केलेले अधिकृत ३-भाषिक सेवा दरपत्रक.',
    printDateLabel: 'प्रिंट दिनांक',
    printComplianceFooter:
      'टीप: दर्शविलेले दर क्लिनिकमधील नमुना संकलनासह प्रमाणित आहेत. अतिरिक्त साहित्याची गरज असल्यास पूर्वकल्पना दिली जाईल.',
    categories: {
      all: 'सर्व सेवा',
      consult: 'ओपीडी तपासणी',
      pathology: 'पॅथॉलॉजी व लॅब',
      imaging: 'इमेजिंग व ईसीजी',
      packages: 'हेल्थ पॅकेजेस',
    },
    colService: 'सेवा / तपासणीचे नाव',
    colCategory: 'विभाग',
    colTime: 'रिपोर्ट वेळ',
    colRate: 'प्रमाणित दर',
    colAction: 'निवडा / बुक',
    popularLabel: 'लोकप्रिय',
    bookBtn: 'बुक करा',
    addBtn: 'जोडा',
    addedBtn: 'जोडले',
    shortlistTitle: 'अंदाजे बिल',
    shortlistSelectedSuffix: 'निवडल्या',
    shortlistEstimateLabel: 'एकूण अंदाजित दर',
    shortlistBookWaBtn: 'व्हॉट्सॲपवर पाठवा',
    shortlistClearBtn: 'साफ करा',
    itemCountLabel: 'सेवा उपलब्ध',
    emptyTitle: 'जुळणारी तपासणी सापडली नाही',
    emptyDesc: 'कृपया CBC, थायरॉईड, OPD असा सोपा शब्द शोधा किंवा "सर्व सेवा" निवडा.',
    rateDisclaimer:
      'क्लिनिकमधील नमुना संकलन दरांत समाविष्ट आहे. घरून रक्त संकलनासाठी व्हॉट्सॲपवर संपर्क साधा.',
    moreTestsTitle: 'इतर उपलब्ध तपासण्या',
    moreTestsPrompt: 'तुमची तपासणी यादीत दिसत नाही का?',
    moreTestsCta: 'व्हॉट्सॲपवर विचारा →',
    moreTestsList: [
      'विडाल टेस्ट (टायफॉईड)',
      'CRP तपासणी',
      'ब्लड ग्रुप व Rh',
      'प्रोथ्रॉम्बिन टाईम (PT/INR)',
      'टोटल प्रोटीन',
      'बिलीरुबिन (Total / Direct)',
      'IgA / IgG / IgM',
      'सिमेन विश्लेषण',
      'हिमोग्लोबिन (Hb)',
      'ESR तपासणी',
      'प्लेटलेट काउंट',
      'DLC तपासणी',
      'AEC काउंट',
      'पेरिफेरल स्मीअर',
      'एस्ट्रॅडिओल (E2)',
      'VDRL चाचणी',
    ],
    whyUsKicker: 'रुग्णांचा आमच्यावर विश्वास का?',
    whyUsTitle: 'आमची खास वैशिष्ट्ये',
    whyUsSubtitle:
      'अचूक, परवडणारे आणि तणावमुक्त निदान देणारी सहा स्पष्ट तत्त्वे.',
    whyUsItems: [
      {
        number: '01',
        title: 'अचूक व विश्वसनीय रिपोर्ट्स',
        desc: 'दररोज कॅलिब्रेट केलेल्या ऑटोमेटेड विश्लेषक यंत्रणांमुळे अचूक आणि गुणवत्ता तपासणीकृत परिणाम.',
      },
      {
        number: '02',
        title: 'अनुभवी वैद्यकीय टीम',
        desc: 'प्रत्येक तपासणी आणि रिपोर्टवर पात्र एमडी डॉक्टर व प्रशिक्षित पॅथॉलॉजिस्टची देखरेख.',
      },
      {
        number: '03',
        title: 'जलद रिपोर्ट वितरण',
        desc: 'नियमित रक्त चाचणी रिपोर्ट्स २–४ तासांत तयार आणि थेट व्हॉट्सॲपवर PDF स्वरूपात उपलब्ध.',
      },
      {
        number: '04',
        title: 'परवडणारे पारदर्शक दर',
        desc: 'तपासणीपूर्वीच मराठी, हिंदी व इंग्रजीत निश्चित दर—काउंटरवर कोणतेही छुपे शुल्क नाही.',
      },
      {
        number: '05',
        title: 'घरून रक्त संकलन',
        desc: 'ज्येष्ठ नागरिक किंवा कामाच्या व्यस्ततेसाठी घरून सुरक्षित सिंगल-यूज किटद्वारे रक्त संकलन.',
      },
      {
        number: '06',
        title: 'डिजिटल रुग्ण नोंदी',
        desc: 'संपूर्ण संगणकीकृत अहवाल व सुरक्षित जतन—कागद हरवला तरी PDF पुन्हा मिळवा.',
      },
    ],
    galleryKicker: 'आमच्या सुविधा',
    galleryTitle: 'आमचे क्लिनिक व लॅब',
    gallerySubtitle:
      'प्रत्यक्ष तपासणी कक्ष, हॉस्पिटल वॉर्ड, ऑटोमेटेड लॅब आणि ईसीजी/सोनोग्राफी विभागाची झलक.',
    galleryItems: {
      clinicExam: {
        tag: 'ओपीडी कक्ष',
        title: 'रुग्ण तपासणी कक्ष',
        subtitle: 'डिजिटल बीपी व शांत, सविस्तर वैद्यकीय सल्लामसलत.',
      },
      hospitalWard: {
        tag: 'हॉस्पिटल वॉर्ड',
        title: 'क्लिनिकल कॉरिडॉर व केअर बे',
        subtitle: 'डॉक्टर आणि प्रशिक्षित नर्सिंग टीमची सतत काळजी.',
      },
      labAction: {
        tag: 'पॅथॉलॉजी लॅब',
        title: 'ऑटोमेटेड निदान यंत्रणा',
        subtitle: 'अचूक परिणामांसाठी बारकोडेड नमुना प्रक्रिया.',
      },
      ecgSuite: {
        tag: 'इमेजिंग व ईसीजी',
        title: 'ईसीजी व सोनोग्राफी कक्ष',
        subtitle: '१२-लीड डिजिटल ईसीजी आणि उच्च दर्जाची सोनोग्राफी.',
      },
    },
    doctorsKicker: 'वैद्यकीय नेतृत्व',
    doctorsTitle: 'आमचे तज्ज्ञ डॉक्टर्स',
    doctorsSubtitle:
      'स्पष्ट मार्गदर्शन आणि नैतिक उपचारांसाठी कटिबद्ध अनुभवी डॉक्टर्स.',
    doc1Role: 'प्रमुख फिजिशियन व वैद्यकीय संचालक',
    doc1Timing: 'सोम – शनि · स. ०९:०० – ०१:३०, सायं. ०५:०० – ०९:००',
    doc2Name: 'डॉ. सुनीता शर्मा',
    doc2Qual: 'MBBS, MD (पॅथॉलॉजी)',
    doc2Role: 'मुख्य पॅथॉलॉजिस्ट व लॅब संचालक',
    doc2Exp: '१४+ वर्षे',
    doc2Timing: 'सोम – शनि · स. ०८:०० – ०४:००',
    docBookBtn: 'व्हॉट्सॲपवर सल्ला घ्या',
    expLabel: 'अनुभव',
    opdLabel: 'ओपीडी वेळ',
    homeKicker: 'सोयीस्कर सेवा',
    homeTitle: 'तुमच्या दारात रक्त संकलन',
    homeSubtitle:
      'बाहेर येण्यास वेळ नाही किंवा घरी ज्येष्ठ नागरिक आहेत? आमचे प्रशिक्षित तंत्रज्ञ सुरक्षितपणे घरून नमुने संकलित करतात.',
    homePoints: [
      'सकाळी ०६:३० पासून उपाशीपोटी रक्त संकलन स्लॉट उपलब्ध',
      'निर्जंतुक सिंगल-यूज व्हॅक्यूम ट्यूब व बारकोडेड लेबलिंग',
      'काही तासांत थेट व्हॉट्सॲपवर PDF रिपोर्ट',
      'ज्येष्ठ नागरिक व आजारी रुग्णांसाठी प्राधान्य सेवा',
    ],
    homeCta: 'होम कलेक्शन बुक करा',
    homeCaptionTitle: 'घरपोच सेवा',
    homeCaptionSub: 'सुरक्षित व स्वच्छ नमुना संकलन',
    reportKicker: 'डिजिटल रिपोर्ट्स',
    reportTitle: 'तुमचा रिपोर्ट मिळवा',
    reportSubtitle:
      'रिपोर्ट प्रमाणित झाल्यावर तो आपोआप तुमच्या व्हॉट्सॲपवर पाठवला जातो. पुन्हा मिळवण्यासाठी तुमचा पेशंट आयडी टाका.',
    reportCardTitle: 'व्हॉट्सॲपवर रिपोर्ट मागवा',
    reportCardDesc: 'तुमच्या पावतीवरील पेशंट आयडी खाली प्रविष्ट करा.',
    reportInputPlaceholder: 'पेशंट आयडी टाका (उदा. SS-2026-042)',
    reportGetBtn: 'रिपोर्ट मिळवा',
    reportErrorEmpty: 'कृपया पावतीवरील वैध पेशंट आयडी प्रविष्ट करा.',
    reportReadyTitle: 'पेशंट आयडीसाठी विनंती तयार',
    reportReadyDesc: 'लॅबकडून तुमचा PDF रिपोर्ट पुन्हा पाठवून घेण्यासाठी खालील बटण दाबा.',
    reportSendWaBtn: 'व्हॉट्सॲपवर विनंती पाठवा',
    reportAltLabel: 'पेशंट आयडी जवळ नाही का?',
    reportAltBtn: 'थेट व्हॉट्सॲपवर मागवा',
    testimonialsKicker: 'रुग्णांचे अनुभव',
    testimonialsTitle: 'आमचे रुग्ण काय म्हणतात',
    testimonialsSubtitle:
      'स्पष्ट दर, जलद रिपोर्ट्स आणि विनम्र कर्मचाऱ्यांसाठी अनेक कुटुंबांचा विश्वास.',
    testimonialsShowAll: 'अधिक अनुभव',
    testimonials: [
      {
        name: 'रमेश शिंदे',
        area: 'स्थानिक रहिवासी',
        service: 'कौटुंबिक तपासणी',
        quote:
          'आधीच मराठीत नेमके दर दिसल्यामुळे पालकांना मोठा विश्वास वाटला. रिपोर्ट अचूक असतात आणि रांगेशिवाय व्हॉट्सॲपवर मिळतात.',
        rating: '5.0',
      },
      {
        name: 'प्रिया जोशी',
        area: 'स्थानिक रहिवासी',
        service: 'CBC व ब्लड शुगर',
        quote:
          'स्टाफ खूप नम्र आहे आणि प्रतीक्षा वेळ कमी आहे. माझा डिजिटल रिपोर्ट फक्त तीन तासांत व्हॉट्सॲपवर आला.',
        rating: '5.0',
      },
      {
        name: 'अस्लम खान',
        area: 'ज्येष्ठ नागरिकांचे कुटुंबीय',
        service: 'होम सॅम्पल कलेक्शन',
        quote:
          'आईला प्रवास करणे शक्य नव्हते म्हणून होम कलेक्शन बुक केले. तंत्रज्ञ वेळेवर आले व चार तासांत रिपोर्ट मिळाला.',
        rating: '5.0',
      },
      {
        name: 'अंजली कुलकर्णी',
        area: 'नोकरदार',
        service: 'फुल बॉडी चेकअप',
        quote:
          'स्वच्छ लॅब आणि पारदर्शक बिलिंग—ऑनलाइन आणि काउंटरवरील दर अगदी तंतोतंत सारखे आहेत.',
        rating: '4.9',
      },
    ],
    contactKicker: 'आमचे स्थान',
    contactTitle: 'संपर्क व पत्ता',
    contactSubtitle:
      'ओपीडी तपासणी, लॅब चाचणी किंवा थेट व्हॉट्सॲप बुकिंगसाठी आमच्याशी संपर्क साधा.',
    timingsTitle: 'कामाच्या वेळा',
    morningOpd: 'सकाळची ओपीडी',
    eveningOpd: 'संध्याकाळची ओपीडी',
    labHours: 'लॅब नमुना संकलन',
    sundayNote: 'रविवार: सकाळी रक्त संकलन सुरू (०८:०० – ११:३०).',
    addressLabel: 'पत्ता',
    phoneLabel: 'फोन / व्हॉट्सॲप',
    emergencyLabel: 'थेट बुकिंग डेस्क',
    chatWaBtn: 'व्हॉट्सॲप करा',
    callNowBtn: 'आता कॉल करा',
    mapCardTag: 'Google Maps',
    openMapsBtn: 'दिशा पहा',
    footerCompliance:
      'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट विधेयक (२०२६) च्या पारदर्शकता मार्गदर्शक तत्त्वांनुसार प्रसिद्ध अधिकृत ३-भाषिक दरपत्रक.',
    footerQuickLinks: 'महत्त्वाचे दुवे',
    footerContact: 'संपर्क',
    footerRights: 'सर्व हक्क राखीव.',
    footerPowered: 'Quantum Digital Solutions द्वारे निर्मित',
    floatingWaLabel: 'टेस्ट बुक करा',
    typeLabels: {
      clinic: 'क्लिनिक',
      lab: 'पॅथॉलॉजी लॅब',
      hospital: 'हॉस्पिटल',
    },
  },
  hi: {
    utilityHome: 'होम सैंपल कलेक्शन उपलब्ध',
    utilityHours: 'सोम–शनि · प्रा. 07:30 – रा. 09:00',
    navRateCard: 'रेट कार्ड',
    navWhyUs: 'विशेषताएं',
    navFacility: 'सुविधाएं',
    navReports: 'रिपोर्ट्स',
    navContact: 'संपर्क',
    navBookWa: 'टेस्ट बुक करें',
    heroKicker: {
      clinic: 'पारदर्शी शुल्क के साथ भरोसेमंद पारिवारिक देखभाल',
      lab: 'ऑटोमेटेड पैथोलॉजी व डायग्नोस्टिक सेंटर',
      hospital: 'मल्टीस्पेशलिटी ओपीडी व अस्पताल सेवा',
    },
    heroSubtitle: {
      clinic:
        'सटीक निदान, अनुभवी डॉक्टर और मराठी, हिंदी व अंग्रेजी में आधिकारिक रेट कार्ड। सीधे व्हाट्सएप पर अपॉइंटमेंट या टेस्ट बुक करें।',
      lab:
        'कैलिब्रेटेड ऑटोमेटेड ब्लड एनालाइज़र, घर से सुरक्षित सैंपल कलेक्शन और उसी दिन व्हाट्सएप पर डिजिटल PDF रिपोर्ट।',
      hospital:
        'हर परिवार के लिए मराठी, हिंदी और अंग्रेजी में स्पष्ट ओपीडी, उपचार और जांच दरों के साथ विश्वसनीय चिकित्सा सेवा।',
    },
    heroBtnWa: 'व्हाट्सएप पर बुक करें',
    heroBtnRateCard: 'रेट कार्ड देखें',
    heroStats: [
      { value: '18+', label: 'वर्षों का अनुभव' },
      { value: '50+', label: 'जांच उपलब्ध' },
      { value: '15,000+', label: 'मरीज़ों की सेवा' },
      { value: '4.9 ★', label: 'मरीज़ रेटिंग' },
    ],
    heroSealTop: 'महाराष्ट्र बिल 2026 अनुरूप',
    heroSealSub: '3-भाषा डिजिटल रेट कार्ड',
    heroCaptionTitle: '2–4 घंटे में रिपोर्ट',
    heroCaptionSub: 'सीधे व्हाट्सएप पर PDF रिपोर्ट',
    heroTrustStrip: [
      'NABL मानक प्रक्रिया',
      '2–4 घंटे में रिपोर्ट',
      'होम सैंपल कलेक्शन',
      '3-भाषा रेट कार्ड',
      'डिजिटल PDF रिपोर्ट्स',
    ],
    rateKicker: 'हमारी सेवाएं व आधिकारिक रेट कार्ड',
    rateTitle: 'टेस्ट और पारदर्शी दरें',
    rateSubtitle:
      'सभी डॉक्टर परामर्श शुल्क, ब्लड टेस्ट, ईसीजी, एक्स-रे और हेल्थ पैकेज मराठी, हिंदी और अंग्रेजी में उपलब्ध।',
    viewCardsLabel: 'कार्ड्स',
    viewTableLabel: 'पूर्ण टेबल',
    searchPlaceholder: 'टेस्ट खोजें (CBC, थायराइड)...',
    clearSearch: 'साफ़ करें',
    printBtn: 'PDF प्रिंट',
    printHeaderNote:
      'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट बिल (2026) के अंतर्गत प्रदर्शित मानक 3-भाषा सेवा रेट कार्ड।',
    printDateLabel: 'प्रिंट तिथि',
    printComplianceFooter:
      'नोट: दर्शाई गई दरें क्लिनिक सैंपल कलेक्शन सहित मानक शुल्क हैं। अतिरिक्त सामग्री की आवश्यकता होने पर पूर्व सूचना दी जाएगी।',
    categories: {
      all: 'सभी सेवाएं',
      consult: 'ओपीडी परामर्श',
      pathology: 'पैथोलॉजी और लैब',
      imaging: 'इमेजिंग और ईसीजी',
      packages: 'हेल्थ पैकेज',
    },
    colService: 'सेवा / जांच का नाम',
    colCategory: 'विभाग',
    colTime: 'रिपोर्ट समय',
    colRate: 'मानक दर',
    colAction: 'चुनें / बुक',
    popularLabel: 'लोकप्रिय',
    bookBtn: 'बुक करें',
    addBtn: 'जोड़ें',
    addedBtn: 'जोड़ा',
    shortlistTitle: 'अनुमानित बिल',
    shortlistSelectedSuffix: 'चयनित',
    shortlistEstimateLabel: 'कुल अनुमानित दर',
    shortlistBookWaBtn: 'व्हाट्सएप पर भेजें',
    shortlistClearBtn: 'साफ़ करें',
    itemCountLabel: 'सेवाएं उपलब्ध',
    emptyTitle: 'कोई मिलती-जुलती सेवा नहीं मिली',
    emptyDesc: 'कृपया CBC, थायराइड, OPD जैसा सरल शब्द खोजें या "सभी सेवाएं" चुनें।',
    rateDisclaimer:
      'क्लिनिक सैंपल कलेक्शन दरों में शामिल है। होम कलेक्शन के लिए व्हाट्सएप पर संपर्क करें।',
    moreTestsTitle: 'अन्य उपलब्ध जांचें',
    moreTestsPrompt: 'आपका टेस्ट सूची में नहीं है?',
    moreTestsCta: 'व्हाट्सएप पर पूछें →',
    moreTestsList: [
      'विडाल टेस्ट (टाइफाइड)',
      'CRP जांच',
      'ब्लड ग्रुप व Rh',
      'प्रोथ्रॉम्बिन टाइम (PT/INR)',
      'टोटल प्रोटीन',
      'बिलीरुबिन (Total / Direct)',
      'IgA / IgG / IgM',
      'सीमेन एनालिसिस',
      'हीमोग्लोबिन (Hb)',
      'ESR जांच',
      'प्लेटलेट काउंट',
      'DLC जांच',
      'AEC काउंट',
      'पेरिफेरल स्मीयर',
      'एस्ट्राडियोल (E2)',
      'VDRL जांच',
    ],
    whyUsKicker: 'मरीज़ हम पर भरोसा क्यों करते हैं',
    whyUsTitle: 'हमें क्या खास बनाता है',
    whyUsSubtitle:
      'सटीक, किफायती और आसान जांच अनुभव के लिए छह स्पष्ट मानक।',
    whyUsItems: [
      {
        number: '01',
        title: 'सटीक रिपोर्ट्स',
        desc: 'नियमित कैलिब्रेटेड ऑटोमेटेड एनालाइज़र और गुणवत्ता नियंत्रण से भरोसेमंद जांच परिणाम।',
      },
      {
        number: '02',
        title: 'अनुभवी मेडिकल टीम',
        desc: 'हर परामर्श और रिपोर्ट पर योग्य एमडी डॉक्टर व प्रशिक्षित पैथोलॉजिस्ट की निगरानी।',
      },
      {
        number: '03',
        title: 'तेज़ रिपोर्ट डिलीवरी',
        desc: 'नियमित ब्लड टेस्ट रिपोर्ट 2–4 घंटे में तैयार और सीधे व्हाट्सएप पर PDF में उपलब्ध।',
      },
      {
        number: '04',
        title: 'किफायती व पारदर्शी शुल्क',
        desc: 'जांच से पहले ही मराठी, हिंदी और अंग्रेजी में तय दरें—कोई छिपा शुल्क नहीं।',
      },
      {
        number: '05',
        title: 'होम सैंपल कलेक्शन',
        desc: 'बुजुर्गों या व्यस्त परिवारों के लिए घर पर सुरक्षित सिंगल-यूज़ किट से सैंपल संग्रह।',
      },
      {
        number: '06',
        title: 'डिजिटल रिकॉर्ड सिस्टम',
        desc: 'पूरी तरह कंप्यूटरीकृत रिपोर्ट और सुरक्षित डेटा—कभी भी दोबारा PDF प्राप्त करें।',
      },
    ],
    galleryKicker: 'हमारी सुविधा',
    galleryTitle: 'हमारे केंद्र की झलक',
    gallerySubtitle:
      'वास्तविक जांच कक्ष, अस्पताल वार्ड, ऑटोमेटेड लैब और ईसीजी/सोनोग्राफी सूट।',
    galleryItems: {
      clinicExam: {
        tag: 'ओपीडी कक्ष',
        title: 'मरीज़ जांच कक्ष',
        subtitle: 'डिजिटल बीपी जांच और शांत, विस्तृत डॉक्टर परामर्श।',
      },
      hospitalWard: {
        tag: 'अस्पताल विंग',
        title: 'क्लिनिकल कॉरिडोर व केयर बे',
        subtitle: 'डॉक्टरों व प्रशिक्षित नर्सिंग टीम की सतत देखभाल।',
      },
      labAction: {
        tag: 'पैथोलॉजी लैब',
        title: 'ऑटोमेटेड डायग्नोस्टिक मशीनें',
        subtitle: 'विश्वसनीय सटीकता के लिए बारकोडेड सैंपल प्रोसेसिंग।',
      },
      ecgSuite: {
        tag: 'इमेजिंग व ईसीजी',
        title: 'ईसीजी व सोनोग्राफी कक्ष',
        subtitle: '12-लीड डिजिटल ईसीजी और हाई-रेज़ोल्यूशन सोनोग्राफी।',
      },
    },
    doctorsKicker: 'चिकित्सा नेतृत्व',
    doctorsTitle: 'हमारे अनुभवी डॉक्टर्स',
    doctorsSubtitle:
      'स्पष्ट मार्गदर्शन और नैतिक उपचार के लिए प्रतिबद्ध विशेषज्ञ टीम।',
    doc1Role: 'मुख्य फिजिशियन व मेडिकल डायरेक्टर',
    doc1Timing: 'सोम – शनि · प्रा. 09:00 – 01:30, सायं 05:00 – 09:00',
    doc2Name: 'डॉ. सुनीता शर्मा',
    doc2Qual: 'MBBS, MD (पैथोलॉजी)',
    doc2Role: 'मुख्य पैथोलॉजिस्ट व लैब डायरेक्टर',
    doc2Exp: '14+ वर्ष',
    doc2Timing: 'सोम – शनि · प्रा. 08:00 – 04:00',
    docBookBtn: 'व्हाट्सएप पर परामर्श लें',
    expLabel: 'अनुभव',
    opdLabel: 'ओपीडी समय',
    homeKicker: 'सुविधा प्रथम',
    homeTitle: 'आपके घर से सैंपल कलेक्शन',
    homeSubtitle:
      'व्यस्त हैं या बुजुर्ग माता-पिता के लिए घर पर जांच चाहते हैं? हमारे प्रशिक्षित टेक्नीशियन सुरक्षित रूप से सैंपल लेते हैं।',
    homePoints: [
      'सुबह 06:30 बजे से खाली पेट सैंपल स्लॉट उपलब्ध',
      'स्टेराइल सिंगल-यूज़ वैक्यूम ट्यूब व बारकोड लेबलिंग',
      'कुछ ही घंटों में सीधे व्हाट्सएप पर PDF रिपोर्ट',
      'वरिष्ठ नागरिकों व बीमार मरीज़ों के लिए प्राथमिकता सेवा',
    ],
    homeCta: 'होम कलेक्शन बुक करें',
    homeCaptionTitle: 'होम विज़िट सेवा',
    homeCaptionSub: 'सुरक्षित व स्वच्छ सैंपल संग्रह',
    reportKicker: 'डिजिटल रिपोर्ट्स',
    reportTitle: 'अपनी रिपोर्ट प्राप्त करें',
    reportSubtitle:
      'सत्यापन के बाद डिजिटल PDF रिपोर्ट सीधे आपके व्हाट्सएप पर भेजी जाती है। दोबारा मंगाने के लिए पेशेंट आईडी डालें।',
    reportCardTitle: 'व्हाट्सएप पर रिपोर्ट मंगाएं',
    reportCardDesc: 'अपनी रसीद पर लिखा पेशेंट आईडी नीचे दर्ज करें।',
    reportInputPlaceholder: 'पेशेंट आईडी डालें (उदा. SS-2026-042)',
    reportGetBtn: 'रिपोर्ट पाएं',
    reportErrorEmpty: 'कृपया अपनी रसीद वाला सही पेशेंट आईडी दर्ज करें।',
    reportReadyTitle: 'पेशेंट आईडी के लिए अनुरोध तैयार',
    reportReadyDesc: 'लैब डेस्क से PDF रिपोर्ट दोबारा मंगाने के लिए नीचे बटन दबाएं।',
    reportSendWaBtn: 'व्हाट्सएप पर अनुरोध भेजें',
    reportAltLabel: 'क्या पेशेंट आईडी पास नहीं है?',
    reportAltBtn: 'सीधे व्हाट्सएप पर पूछें',
    testimonialsKicker: 'मरीज़ों की राय',
    testimonialsTitle: 'हमारे मरीज़ क्या कहते हैं',
    testimonialsSubtitle:
      'पारदर्शी शुल्क, तेज़ रिपोर्ट और विनम्र सेवा के लिए परिवारों का भरोसा।',
    testimonialsShowAll: 'और समीक्षाएं',
    testimonials: [
      {
        name: 'रमेश शिंदे',
        area: 'स्थानीय निवासी',
        service: 'पारिवारिक जांच',
        quote:
          'पहले ही स्पष्ट रेट दिखने से माता-पिता को पूरा भरोसा मिला। रिपोर्ट बिल्कुल सटीक होती हैं और व्हाट्सएप पर समय से मिलती हैं।',
        rating: '5.0',
      },
      {
        name: 'प्रिया जोशी',
        area: 'स्थानीय निवासी',
        service: 'CBC व ब्लड शुगर',
        quote:
          'स्टाफ बहुत विनम्र है और इंतज़ार बिल्कुल नहीं करना पड़ा। तीन घंटे के भीतर PDF रिपोर्ट व्हाट्सएप पर मिल गई।',
        rating: '5.0',
      },
      {
        name: 'अस्लम खान',
        area: 'वरिष्ठ नागरिक परिवार',
        service: 'होम सैंपल कलेक्शन',
        quote:
          'मेरी माँ बाहर नहीं जा सकती थीं इसलिए होम कलेक्शन बुक किया। टेक्नीशियन समय पर आए और 4 घंटे में रिपोर्ट मिल गई।',
        rating: '5.0',
      },
      {
        name: 'अंजलि कुलकर्णी',
        area: 'नौकरीपेशा',
        service: 'फुल बॉडी चेकअप',
        quote:
          'साफ-सुथरी लैब और पारदर्शी बिलिंग—ऑनलाइन रेट कार्ड और काउंटर का बिल बिल्कुल समान था।',
        rating: '4.9',
      },
    ],
    contactKicker: 'हमारा स्थान',
    contactTitle: 'संपर्क और पता',
    contactSubtitle:
      'ओपीडी परामर्श, लैब जांच या सीधे व्हाट्सएप बुकिंग के लिए हमसे संपर्क करें।',
    timingsTitle: 'समय सारिणी',
    morningOpd: 'सुबह की ओपीडी',
    eveningOpd: 'शाम की ओपीडी',
    labHours: 'लैब सैंपल कलेक्शन',
    sundayNote: 'रविवार: सुबह सैंपल कलेक्शन खुला (08:00 – 11:30)।',
    addressLabel: 'पता',
    phoneLabel: 'फोन / व्हाट्सएप',
    emergencyLabel: 'सीधा बुकिंग डेस्क',
    chatWaBtn: 'व्हाट्सएप करें',
    callNowBtn: 'कॉल करें',
    mapCardTag: 'Google Maps',
    openMapsBtn: 'दिशा देखें',
    footerCompliance:
      'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट बिल (2026) के पारदर्शिता दिशानिर्देशों के अनुरूप ऑनलाइन प्रकाशित आधिकारिक 3-भाषा रेट कार्ड।',
    footerQuickLinks: 'त्वरित लिंक',
    footerContact: 'संपर्क',
    footerRights: 'सर्वाधिकार सुरक्षित।',
    footerPowered: 'Quantum Digital Solutions द्वारा निर्मित',
    floatingWaLabel: 'टेस्ट बुक करें',
    typeLabels: {
      clinic: 'क्लिनिक',
      lab: 'पैथोलॉजी लैब',
      hospital: 'अस्पताल',
    },
  },
};
