import type { LocalizedText } from '@/types/hospital.types'

export const deptTranslations: Record<
  string,
  {
    name: LocalizedText
    shortDescription: LocalizedText
    priceLabel: LocalizedText
  }
> = {
  cardiology: {
    name: { en: 'Cardiology', mr: 'हृदयरोग विभाग (Cardiology)', hi: 'हृदय रोग विभाग (Cardiology)' },
    shortDescription: {
      en: 'Heart health checkups, ECG & echocardiography review, blood pressure, and preventive cardiac care.',
      mr: 'हृदय आरोग्य तपासणी, ईसीजी व इकोकार्डिओग्राफी मूल्यमापन आणि रक्तदाब नियंत्रण सेवा.',
      hi: 'हृदय स्वास्थ्य जांच, ईसीजी व इकोकार्डियोग्राफी समीक्षा, रक्तचाप और निवारक हृदय देखभाल।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  orthopedics: {
    name: { en: 'Orthopedics', mr: 'अस्थिरोग विभाग (Orthopedics)', hi: 'हड्डी व जोड़ रोग (Orthopedics)' },
    shortDescription: {
      en: 'Bone & joint evaluations, fracture stabilization, sports injuries, spine posture, and mobility care.',
      mr: 'हाडे व सांधे तपासणी, फ्रॅक्चर उपचार, क्रीडा दुखापत आणि मणक्याची काळजी.',
      hi: 'हड्डी व जोड़ मूल्यांकन, फ्रैक्चर देखभाल, खेल चोट और रीढ़ व गतिशीलता उपचार।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  neurology: {
    name: { en: 'Neurology', mr: 'मेंदू व चेतासंस्था (Neurology)', hi: 'न्यूरोलॉजी (Neurology)' },
    shortDescription: {
      en: 'Consultation for chronic migraines, nerve tingling, stroke recovery follow-ups, and balance care.',
      mr: 'मायग्रेन, नसांच्या समस्या, पक्षाघातानंतरची काळजी आणि चक्कर येणे यावरील तज्ज्ञ सल्ला.',
      hi: 'माइग्रेन, नसों की कमजोरी, स्ट्रोक के बाद फॉलो-अप और संतुलन विकारों का परामर्श।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  pediatrics: {
    name: { en: 'Pediatrics', mr: 'बालरोग विभाग (Pediatrics)', hi: 'बाल रोग विभाग (Pediatrics)' },
    shortDescription: {
      en: 'Newborn wellness, childhood immunizations, growth tracking, nutrition guidance, and pediatric care.',
      mr: 'नवजात शिशु तपासणी, लसीकरण वेळापत्रक, वाढ तपासणी आणि लहान मुलांचे उपचार.',
      hi: 'नवजात शिशु देखभाल, बाल टीकाकरण, विकास निगरानी और बच्चों की सामान्य चिकित्सा।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  dermatology: {
    name: { en: 'Dermatology', mr: 'त्वचारोग विभाग (Dermatology)', hi: 'त्वचा रोग विभाग (Dermatology)' },
    shortDescription: {
      en: 'Evidence-based clinical care for eczema, acne, skin allergies, scalp health, and skin screening.',
      mr: 'एक्झिमा, मुरुम, त्वचा अ‍ॅलर्जी, केस व टाळूच्या आरोग्यासाठी वैद्यकीय उपचार.',
      hi: 'एक्जिमा, मुंहासे, त्वचा एलर्जी, बालों और स्कैल्प के स्वास्थ्य का चिकित्सीय उपचार।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  'general-medicine': {
    name: { en: 'General Medicine', mr: 'सामान्य वैद्यकशास्त्र (General Medicine)', hi: 'सामान्य चिकित्सा (General Medicine)' },
    shortDescription: {
      en: 'Primary adult internal medicine for fever, infections, diabetes, thyroid care, and health checkups.',
      mr: 'ताप, संसर्ग, मधुमेह, थायरॉईड आणि नियमित आरोग्य तपासणीसाठी प्राथमिक वैद्यकीय सल्ला.',
      hi: 'बुखार, संक्रमण, मधुमेह, थायरॉइड और नियमित स्वास्थ्य जांच के लिए आंतरिक चिकित्सा।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  gynecology: {
    name: { en: 'Gynecology', mr: 'स्त्रीरोग व प्रसूतीशास्त्र (Gynecology)', hi: 'स्त्री रोग एवं प्रसूति (Gynecology)' },
    shortDescription: {
      en: 'Comprehensive women’s wellness, menstrual & PCOS care, prenatal checkups, and preventive screenings.',
      mr: 'महिलांचे आरोग्य, मासिक पाळी व पीसीओएस (PCOS) सल्ला, प्रसूतीपूर्व तपासणी व मार्गदर्शन.',
      hi: 'महिला स्वास्थ्य, पीसीओएस व मासिक धर्म परामर्श, प्रसवपूर्व जांच और निवारक देखभाल।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  ent: {
    name: { en: 'ENT', mr: 'कान, नाक व घसा (ENT)', hi: 'कान, नाक व गला (ENT)' },
    shortDescription: {
      en: 'Diagnosis and treatment for ear infections, sinus pressure, hearing care, tonsillitis, and voice issues.',
      mr: 'कान दुखणे, सायनस, ऐकण्याच्या समस्या, टॉन्सिल्स आणि घशाच्या तक्रारींवर उपचार.',
      hi: 'कान संक्रमण, साइनस, सुनने की जांच, टॉन्सिल और गले की समस्याओं का निदान व उपचार।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  dentistry: {
    name: { en: 'Dentistry', mr: 'दंतचिकित्सा (Dentistry)', hi: 'दंत चिकित्सा (Dentistry)' },
    shortDescription: {
      en: 'Routine dental checkups, preventive scaling, painless cavity restorations, and hospital oral hygiene.',
      mr: 'नियमित दात तपासणी, स्केलिंग, दात भरणे आणि स्वच्छ मौखिक आरोग्य सेवा.',
      hi: 'नियमित दंत परीक्षण, स्केलिंग, कैविटी उपचार और सुरक्षित ओरल हाइजीन सेवाएं।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  physiotherapy: {
    name: { en: 'Physiotherapy', mr: 'भौतिकोपचार (Physiotherapy)', hi: 'फिजियोथेरेपी (Physiotherapy)' },
    shortDescription: {
      en: 'Guided rehabilitation for post-surgical recovery, back & neck pain, sports mobility, and gait training.',
      mr: 'शस्त्रक्रियेनंतरचे पुनर्वसन, पाठ व मान दुखी, स्नायू बळकटी आणि हालचाल सुधारणा.',
      hi: 'सर्जरी के बाद रिकवरी, कमर व गर्दन दर्द, खेल चोट और गतिशीलता पुनर्वास सेवा।',
    },
    priceLabel: {
      en: 'Session Tariff: Hospital Desk',
      mr: 'सत्र शुल्क: रुग्णालय दरपत्रक',
      hi: 'सत्र शुल्क: अस्पताल दर सूची',
    },
  },
  gastroenterology: {
    name: { en: 'Gastroenterology', mr: 'पचनसंस्था विभाग (Gastroenterology)', hi: 'गैस्ट्रोएंटरोलॉजी (Gastroenterology)' },
    shortDescription: {
      en: 'Specialized evaluation for chronic acidity, reflux, abdominal discomfort, liver wellness, and nutrition.',
      mr: 'आम्लपित्त, पोटाचे विकार, यकृत आरोग्य आणि पचनसंस्थेशी संबंधित तपासणी व सल्ला.',
      hi: 'एसिडिटी, पेट दर्द, लिवर स्वास्थ्य और पाचन संबंधी विकारों का विशेषज्ञ मूल्यांकन।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  'emergency-medicine': {
    name: { en: 'Emergency Medicine', mr: 'आपत्कालीन सेवा (Emergency)', hi: 'आपातकालीन चिकित्सा (Emergency)' },
    shortDescription: {
      en: '24/7 clinical triage, urgent trauma assessment, rapid vitals stabilization, and emergency support.',
      mr: '२४ तास तातडीची वैद्यकीय तपासणी, अपघात प्राथमिक उपचार व जीवनरक्षक स्थिरता सेवा.',
      hi: '24/7 तत्काल क्लिनिकल ट्राइएज, ट्रॉमा मूल्यांकन और त्वरित स्थिरीकरण सहायता।',
    },
    priceLabel: {
      en: '24/7 Triage · Tariff Desk',
      mr: '२४ तास सेवा · रुग्णालय दरपत्रक',
      hi: '24/7 आपात सेवा · दर सूची',
    },
  },
  oncology: {
    name: { en: 'Oncology & Cancer Care', mr: 'कर्करोग उपचार (Oncology)', hi: 'कैंसर रोग विभाग (Oncology)' },
    shortDescription: {
      en: 'Structured cancer screening, biopsy guidance, multidisciplinary tumor review, and supportive day-care.',
      mr: 'कर्करोग तपासणी, बायोप्सी मार्गदर्शन, तज्ज्ञ वैद्यकीय सल्ला आणि डे-केअर सेवा.',
      hi: 'कैंसर स्क्रीनिंग, बायोप्सी परामर्श, बहु-विषयक समीक्षा और सहायक डे-केयर उपचार।',
    },
    priceLabel: {
      en: 'Consultation Tariff: Hospital Desk',
      mr: 'सल्ला शुल्क: रुग्णालय दरपत्रक',
      hi: 'परामर्श शुल्क: अस्पताल दर सूची',
    },
  },
  'nephrology-urology': {
    name: { en: 'Nephrology & Urology', mr: 'मूत्रपिंड व मूत्रमार्ग (Nephrology)', hi: 'नेफ्रोलॉजी व यूरोलॉजी (Kidney)' },
    shortDescription: {
      en: 'Renal health evaluation, kidney stone consultations, urinary tract care, and dialysis coordination.',
      mr: 'मूत्रपिंड आरोग्य, मूतखडा सल्ला, मूत्रमार्ग संसर्ग आणि डायलिसिस समन्वय सेवा.',
      hi: 'किडनी स्वास्थ्य जांच, पथरी परामर्श, मूत्र मार्ग उपचार और डायलिसिस समन्वय।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  pulmonology: {
    name: { en: 'Pulmonology & Chest Care', mr: 'श्वसनविकार विभाग (Pulmonology)', hi: 'श्वसन व छाती रोग (Pulmonology)' },
    shortDescription: {
      en: 'Asthma, COPD, chronic cough, sleep-breathing assessment, and lung function diagnostics.',
      mr: 'दमा, श्वसनाचे जुनाट विकार, दीर्घकालीन खोकला आणि फुफ्फुसांची कार्यक्षमता तपासणी.',
      hi: 'अस्थमा, सीओपीडी, पुरानी खांसी, नींद-श्वास आकलन और फेफड़ों की कार्यक्षमता जांच।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  ophthalmology: {
    name: { en: 'Ophthalmology (Eye Care)', mr: 'नेत्रचिकित्सा विभाग (Eye Care)', hi: 'नेत्र रोग विभाग (Ophthalmology)' },
    shortDescription: {
      en: 'Vision checkups, cataract evaluation, glaucoma screening, diabetic eye exams, and ocular care.',
      mr: 'दृष्टी तपासणी, मोतीबिंदू मूल्यांकन, काचबिंदू तपासणी आणि डोळ्यांची संपूर्ण निगा.',
      hi: 'दृष्टि जांच, मोतियाबिंद मूल्यांकन, ग्लूकोमा स्क्रीनिंग और मधुमेह नेत्र परीक्षण।',
    },
    priceLabel: {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
  },
  'critical-care-icu': {
    name: { en: 'Critical Care & ICU', mr: 'अतिदक्षता विभाग (Critical Care ICU)', hi: 'क्रिटिकल केयर व आईसीयू (ICU)' },
    shortDescription: {
      en: 'Continuous bedside monitoring, post-operative critical stabilization, and multi-organ intensive support.',
      mr: '२४ तास देखरेख, शस्त्रक्रियेनंतरची अतिदक्षता काळजी आणि आधुनिक जीवनरक्षक प्रणाली.',
      hi: 'निरंतर बेडसाइड मॉनिटरिंग, सर्जरी के बाद गहन देखभाल और आपातकालीन जीवन रक्षक सहायता।',
    },
    priceLabel: {
      en: 'ICU Charges: Hospital Rate Card',
      mr: 'आयसीयू शुल्क: रुग्णालय दरपत्रक',
      hi: 'आईसीयू शुल्क: अस्पताल दर सूची',
    },
  },
  'radiology-diagnostics': {
    name: { en: 'Radiology & Diagnostics', mr: 'रेडिओलॉजी व निदान (Diagnostics)', hi: 'रेडियोलॉजी व डायग्नोस्टिक्स' },
    shortDescription: {
      en: 'Wide-bore MRI, ultrasound coordination, digital X-ray, and pathology reporting for accurate care.',
      mr: 'एमआरआय (MRI), सोनोग्राफी, डिजिटल एक्स-रे आणि प्रयोगशाळा निदान अहवाल सेवा.',
      hi: 'एमआरआई (MRI), अल्ट्रासाउंड, डिजिटल एक्स-रे और पैथोलॉजी रिपोर्टिंग सेवाएं।',
    },
    priceLabel: {
      en: 'Test Tariff: Hospital Rate Card',
      mr: 'तपासणी शुल्क: रुग्णालय दरपत्रक',
      hi: 'जांच शुल्क: अस्पताल दर सूची',
    },
  },
}

export const commonUiCopy = {
  bookAppointment: { en: 'Book Appointment', mr: 'अपॉइंटमेंट बुक करा', hi: 'अपॉइंटमेंट बुक करें' },
  bookAnAppointment: { en: 'Book an Appointment', mr: 'अपॉइंटमेंट बुक करा', hi: 'अपॉइंटमेंट बुक करें' },
  viewDetails: { en: 'View Details', mr: 'सविस्तर पहा', hi: 'विस्तार से देखें' },
  viewProfile: { en: 'View Profile', mr: 'प्रोफाइल पहा', hi: 'प्रोफ़ाइल देखें' },
  bookShort: { en: 'Book', mr: 'बुक करा', hi: 'बुक करें' },
  contactUs: { en: 'Contact Us', mr: 'संपर्क साधा', hi: 'संपर्क करें' },
  contactHospital: { en: 'Contact Hospital', mr: 'रुग्णालयाशी संपर्क साधा', hi: 'अस्पताल से संपर्क करें' },
  home: { en: 'Home', mr: 'मुख्यपृष्ठ', hi: 'होम' },
  learnMore: { en: 'Learn More', mr: 'अधिक माहिती', hi: 'अधिक जानें' },
  allDepartments: { en: 'All Departments', mr: 'सर्व विभाग पहा', hi: 'सभी विभाग देखें' },
  searchPrompt: {
    en: 'Search doctors, services...',
    mr: 'डॉक्टर, विभाग शोधा...',
    hi: 'डॉक्टर, सेवाएं खोजें...',
  },
  announcementLabel: { en: 'Patient Info', mr: 'रुग्ण माहिती', hi: 'रोगी सूचना' },
  announcementMsg: {
    en: 'Online OPD appointment requests and hospital department guides are available 24/7.',
    mr: 'ऑनलाईन ओपीडी अपॉइंटमेंट विनंती आणि रुग्णालय विभाग मार्गदर्शिका २४ तास उपलब्ध आहे.',
    hi: 'ऑनलाइन ओपीडी अपॉइंटमेंट अनुरोध और अस्पताल विभाग गाइड 24 घंटे उपलब्ध हैं।',
  },
  announcementCta: { en: 'Patient Guide', mr: 'रुग्ण मार्गदर्शक', hi: 'रोगी गाइड' },
  tariffCtaLink: { en: 'See Rate Card', mr: 'दरपत्रक पहा', hi: 'दर सूची देखें' },
  megaAllDepts: {
    en: 'Explore All 18 Multispeciality Departments',
    mr: 'सर्व १८ मल्टीस्पेशालिटी विभाग पहा',
    hi: 'सभी 18 मल्टीस्पेशलिटी विभाग देखें',
  },
  megaRateCard: {
    en: 'Department Fee Schedules',
    mr: 'विभागानुसार शुल्क पत्रक',
    hi: 'विभाग-वार शुल्क सूची',
  },
  megaBook: {
    en: 'Book Specialist Consultation',
    mr: 'तज्ज्ञ सल्ला बुक करा',
    hi: 'विशेषज्ञ परामर्श बुक करें',
  },
} as const

export const footerUiCopy = {
  tagline: {
    en: 'Compassionate care, experienced doctors, and advanced medical facilities — all under one roof.',
    mr: 'संवेदनशील सेवा, अनुभवी डॉक्टर आणि आधुनिक वैद्यकीय सुविधा — एकाच छताखाली.',
    hi: 'संवेदनशील देखभाल, अनुभवी डॉक्टर और आधुनिक चिकित्सा सुविधाएं — एक ही छत के नीचे।',
  },
  quickLinksHeading: { en: 'Quick Links', mr: 'त्वरित दुवे', hi: 'त्वरित लिंक' },
  departmentsHeading: { en: 'Departments', mr: 'प्रमुख विभाग', hi: 'मुख्य विभाग' },
  contactHeading: { en: 'Contact', mr: 'संपर्क', hi: 'संपर्क करें' },
  hours: {
    en: 'Mon–Sat · 08:30 – 20:00',
    mr: 'सोम–शनि · सकाळी ८:३० – रात्री ८:००',
    hi: 'सोम–शनि · सुबह 08:30 – रात 20:00',
  },
}

export const homePageCopy = {
  heroTitleStart: {
    en: 'Your Health.',
    mr: 'तुमचे आरोग्य.',
    hi: 'आपका स्वास्थ्य।',
  },
  heroTitleMiddle: {
    en: 'Our Highest',
    mr: 'आमचे सर्वोच्च',
    hi: 'हमारी सर्वोच्च',
  },
  heroTitleEnd: {
    en: 'Priority.',
    mr: 'प्राधान्य.',
    hi: 'प्राथमिकता।',
  },
  heroDesc: {
    en: 'Experienced physicians, modern diagnostic technology, and patient-first clinical care — seamlessly united under one roof.',
    mr: 'अनुभवी डॉक्टर, आधुनिक निदान तंत्रज्ञान आणि रुग्ण-केंद्रित वैद्यकीय सेवा — सर्व काही एकाच छताखाली.',
    hi: 'अनुभवी चिकित्सक, आधुनिक निदान तकनीक और रोगी-प्रथम देखभाल — सब एक ही छत के नीचे।',
  },
  exploreServices: { en: 'Explore Our Services', mr: 'आमच्या सेवा पहा', hi: 'हमारी सेवाएं देखें' },
  pillSpecialties: { en: '18+ Specialties', mr: '१८+ वैद्यकीय विभाग', hi: '18+ चिकित्सा विभाग' },
  pillDiagnostics: { en: 'Modern Diagnostics', mr: 'आधुनिक निदान सुविधा', hi: 'आधुनिक डायग्नोस्टिक्स' },
  pillUrgent: { en: '24/7 Urgent Care', mr: '२४/७ आपत्कालीन सेवा', hi: '24/7 आपातकालीन सेवा' },
  scroll: { en: 'Scroll', mr: 'खाली पहा', hi: 'नीचे देखें' },
  stats: [
    {
      id: 'doctors',
      label: { en: 'Experienced Doctors', mr: 'अनुभवी डॉक्टर', hi: 'अनुभवी डॉक्टर' },
      note: { en: 'Specialist Consultants', mr: 'तज्ज्ञ सल्लागार', hi: 'विशेषज्ञ चिकित्सक' },
    },
    {
      id: 'departments',
      label: { en: 'Medical Departments', mr: 'वैद्यकीय विभाग', hi: 'चिकित्सा विभाग' },
      note: { en: 'Multispeciality Care', mr: 'मल्टीस्पेशालिटी सेवा', hi: 'मल्टीस्पेशलिटी देखभाल' },
    },
    {
      id: 'patients',
      label: { en: 'Happy Patients', mr: 'समाधानी रुग्ण', hi: 'संतुष्ट रोगी' },
      note: { en: 'Compassionate Support', mr: 'संवेदनशील काळजी', hi: 'संवेदनशील देखभाल' },
    },
    {
      id: 'years',
      label: { en: 'Years of Experience', mr: 'वर्षांचा अनुभव', hi: 'वर्षों का अनुभव' },
      note: { en: 'Trusted Healthcare', mr: 'विश्वासार्ह आरोग्यसेवा', hi: 'विश्वसनीय स्वास्थ्य सेवा' },
    },
  ],
  aboutHeadingStart: { en: 'About', mr: 'आमच्या', hi: 'हमारे' },
  aboutHeadingHighlight: { en: 'Our Hospital', mr: 'रुग्णालयाबद्दल', hi: 'अस्पताल के बारे में' },
  aboutPara1: {
    en: 'Designed around calm architecture and evidence-led clinical practice, our hospital brings multispecialty consultations, diagnostic imaging, and inpatient recovery together in one coordinated environment.',
    mr: 'शांत वातावरण आणि पुराव्यांवर आधारित वैद्यकीय उपचारांसाठी रचलेले आमचे रुग्णालय तज्ज्ञ सल्ला, आधुनिक निदान आणि आंतररुग्ण सेवा एकाच ठिकाणी देते.',
    hi: 'शांत वातावरण और प्रमाण-आधारित चिकित्सा के लिए निर्मित हमारा अस्पताल मल्टीस्पेशलिटी परामर्श, आधुनिक जांच और भर्ती देखभाल को एक साथ जोड़ता है।',
  },
  aboutPara2: {
    en: 'Every profile, registration record, tariff schedule, and facility detail is structured transparently so patients and families can make informed care decisions with confidence.',
    mr: 'प्रत्येक डॉक्टर प्रोफाइल, नोंदणी, दरपत्रक आणि सुविधा माहिती पारदर्शकपणे मांडलेली आहे जेणेकरून रुग्ण आणि कुटुंबीय योग्य निर्णय घेऊ शकतील.',
    hi: 'प्रत्येक डॉक्टर प्रोफ़ाइल, पंजीकरण, शुल्क विवरण और सुविधा जानकारी पारदर्शी रूप से व्यवस्थित है ताकि मरीज आत्मविश्वास के साथ सही निर्णय ले सकें।',
  },
  disclosuresBtn: { en: 'Disclosures & Rates', mr: 'दरपत्रक आणि माहिती', hi: 'दर सूची व दिशानिर्देश' },
  accreditations: [
    { en: 'NABH Readiness', mr: 'NABH मानके सज्ज', hi: 'NABH मानक तत्पर' },
    { en: 'MMC Verified Doctors', mr: 'नोंदणीकृत तज्ज्ञ डॉक्टर', hi: 'पंजीकृत विशेषज्ञ डॉक्टर' },
    { en: '24/7 Emergency', mr: '२४/७ आपत्कालीन सेवा', hi: '24/7 आपातकालीन सेवा' },
  ],
  deptSectionTitle: {
    en: 'Explore Our Departments',
    mr: 'आमचे प्रमुख वैद्यकीय विभाग',
    hi: 'हमारे प्रमुख चिकित्सा विभाग',
  },
  deptSectionDesc: {
    en: 'Multispeciality clinical departments staffed by experienced specialists and supported by integrated diagnostic workflows.',
    mr: 'अनुभवी तज्ज्ञ डॉक्टर आणि आधुनिक निदान सुविधांनी सुसज्ज असलेले विविध वैद्यकीय विभाग.',
    hi: 'अनुभवी विशेषज्ञों और एकीकृत निदान सुविधाओं से सुसज्जित मल्टीस्पेशलिटी चिकित्सा विभाग।',
  },
  doctorsSectionTitle: {
    en: 'Featured Doctors',
    mr: 'आमचे प्रमुख डॉक्टर',
    hi: 'हमारे प्रमुख डॉक्टर',
  },
  doctorsSectionDesc: {
    en: 'Meet our senior physicians and department heads committed to patient-centered hospital care.',
    mr: 'रुग्ण-केंद्रित उपचारांसाठी समर्पित आमच्या वरिष्ठ चिकित्सकांची आणि विभाग प्रमुखांची माहिती पहा.',
    hi: 'रोगी-केंद्रित अस्पताल देखभाल के लिए समर्पित हमारे वरिष्ठ चिकित्सकों और विभाग प्रमुखों से मिलें।',
  },
  viewAllDoctors: { en: 'View All Doctors', mr: 'सर्व डॉक्टर पहा', hi: 'सभी डॉक्टर देखें' },
  whyTitleStart: {
    en: 'Clinical excellence balanced with',
    mr: 'उत्कृष्ट वैद्यकीय सेवेसोबत',
    hi: 'उत्कृष्ट चिकित्सा सेवा के साथ',
  },
  whyTitleHighlight: {
    en: 'warmth & clarity',
    mr: 'संवेदनशीलता आणि स्पष्टता',
    hi: 'संवेदनशीलता और स्पष्टता',
  },
  whyDesc: {
    en: 'From diagnostic precision to clean healing spaces, every touchpoint is organized around patient safety, comfort, and respectful communication.',
    mr: 'अचूक निदानापासून स्वच्छ व शांत कक्षापर्यंत प्रत्येक सेवा रुग्णाची सुरक्षितता, सोय आणि स्पष्ट संवादावर आधारित आहे.',
    hi: 'सटीक निदान से लेकर स्वच्छ कक्षों तक, प्रत्येक सुविधा रोगी की सुरक्षा, आराम और स्पष्ट संवाद पर केंद्रित है।',
  },
  whyItems: [
    {
      title: { en: 'Experienced Medical Team', mr: 'अनुभवी वैद्यकीय पथक', hi: 'अनुभवी चिकित्सा टीम' },
      desc: {
        en: 'Qualified specialists collaborating across departments for accurate diagnoses and coordinated treatment.',
        mr: 'अचूक निदानासाठी आणि समन्वित उपचारांसाठी एकत्र काम करणारे तज्ज्ञ डॉक्टर.',
        hi: 'सटीक निदान और समन्वित उपचार के लिए विभागों में मिलकर काम करने वाले योग्य विशेषज्ञ।',
      },
    },
    {
      title: { en: 'Modern Medical Equipment', mr: 'आधुनिक वैद्यकीय उपकरणे', hi: 'आधुनिक चिकित्सा उपकरण' },
      desc: {
        en: 'Diagnostic imaging, digital monitoring, and accredited lab workflows supporting timely clinical decisions.',
        mr: 'वेळेवर वैद्यकीय निर्णयांसाठी इमेजिंग, डिजिटल मॉनिटरिंग आणि प्रयोगशाळा सुविधा.',
        hi: 'समय पर सटीक उपचार के लिए आधुनिक इमेजिंग, डिजिटल मॉनिटरिंग और लैब सुविधाएं।',
      },
    },
    {
      title: { en: 'Patient-Focused Care', mr: 'रुग्ण-केंद्रित सेवा', hi: 'रोगी-केंद्रित देखभाल' },
      desc: {
        en: 'Unhurried consultations, clear communication in English, Marathi, and Hindi, and transparent billing disclosures.',
        mr: 'मराठी, हिंदी आणि इंग्रजीमध्ये स्पष्ट संवाद, पुरेसा वेळ आणि पारदर्शक बिलिंग माहिती.',
        hi: 'हिंदी, मराठी और अंग्रेजी में स्पष्ट संवाद, पर्याप्त परामर्श समय और पारदर्शी बिलिंग।',
      },
    },
    {
      title: { en: 'Clean and Comfortable Facilities', mr: 'स्वच्छ आणि आरामदायी सुविधा', hi: 'स्वच्छ एवं आरामदायक सुविधाएं' },
      desc: {
        en: 'Calm, hygienic waiting lounges, well-ventilated consultation suites, and thoughtfully designed recovery rooms.',
        mr: 'स्वच्छ प्रतीक्षा कक्ष, हवेशीर तपासणी खोल्या आणि शांत रिकव्हरी वॉर्ड्स.',
        hi: 'शांत, स्वच्छ प्रतीक्षा क्षेत्र, हवादार परामर्श कक्ष और आरामदायक रिकवरी कमरे।',
      },
    },
  ],
  testimonialsTitle: {
    en: 'Patient Testimonials',
    mr: 'रुग्णांचे अनुभव',
    hi: 'रोगियों के अनुभव',
  },
  testimonialsDesc: {
    en: 'Stories and feedback highlighting compassionate consultations, nursing support, and hospital communication.',
    mr: 'सहकार्यात्मक सल्ला, परिचारिका सेवा आणि स्पष्ट संवादाबद्दल रुग्णांचे अनुभव.',
    hi: 'संवेदनशील परामर्श, नर्सिंग सहयोग और अस्पताल संवाद को दर्शाती प्रतिक्रियाएं।',
  },
  testimonialsList: [
    {
      quote: {
        en: 'Clear explanation from the cardiology team and calm coordination during ECG and follow-up consultation.',
        mr: 'हृदयरोग विभागाकडून तपासणी व ईसीजी प्रक्रियेबद्दल अतिशय स्पष्ट आणि शांतपणे माहिती मिळाली.',
        hi: 'कार्डियोलॉजी टीम से ईसीजी और फॉलो-अप परामर्श के दौरान बेहद स्पष्ट और शांत मार्गदर्शन मिला।',
      },
      context: { en: 'Cardiology Consultation', mr: 'हृदयरोग सल्लामसलत', hi: 'हृदय रोग परामर्श' },
    },
    {
      quote: {
        en: 'Smooth appointment scheduling, polite nursing staff, and clear follow-up communication across departments.',
        mr: 'सोपी अपॉइंटमेंट नोंदणी, नम्र परिचारिका कर्मचारी आणि विभागांमधील उत्तम समन्वय.',
        hi: 'आसान अपॉइंटमेंट बुकिंग, विनम्र नर्सिंग स्टाफ और विभागों के बीच स्पष्ट समन्वय।',
      },
      context: { en: 'Orthopedics Follow-up', mr: 'अस्थिरोग पाठपुरावा', hi: 'हड्डी रोग फॉलो-अप' },
    },
    {
      quote: {
        en: 'Reassuring pediatric care and clean, calm diagnostic suites for visiting families.',
        mr: 'लहान मुलांची काळजी घेणारे डॉक्टर आणि कुटुंबांसाठी स्वच्छ व शांत निदान विभाग.',
        hi: 'बच्चों की संवेदनशील देखभाल और परिवारों के लिए स्वच्छ व शांत डायग्नोस्टिक कक्ष।',
      },
      context: { en: 'Pediatrics Visit', mr: 'बालरोग भेट', hi: 'बाल रोग परामर्श' },
    },
  ],
  contactPreviewTitle: { en: 'Contact Preview', mr: 'संपर्क माहिती', hi: 'संपर्क झलक' },
  contactPreviewDesc: {
    en: 'Reach our hospital reception desk, 24/7 emergency triage line, or visit our campus.',
    mr: 'आमच्या स्वागत कक्षाशी किंवा २४ तास आपत्कालीन हेल्पलाईनशी थेट संपर्क साधा.',
    hi: 'हमारे रिसेप्शन डेस्क, 24/7 आपातकालीन हेल्पलाइन से संपर्क करें या अस्पताल पधारें।',
  },
  fullContactPage: { en: 'Full Contact Page', mr: 'संपूर्ण संपर्क पृष्ठ', hi: 'पूरा संपर्क पेज' },
  addressTitle: { en: 'Hospital Address', mr: 'रुग्णालयाचा पत्ता', hi: 'अस्पताल का पता' },
  phoneTitle: { en: 'Contact Number', mr: 'संपर्क क्रमांक', hi: 'संपर्क नंबर' },
  receptionLabel: { en: 'Reception', mr: 'स्वागत कक्ष', hi: 'रिसेप्शन' },
  emergencyLabel: { en: 'Emergency', mr: 'आपत्कालीन', hi: 'आपातकालीन' },
  emailTitle: { en: 'Email Address', mr: 'ईमेल पत्ता', hi: 'ईमेल पता' },
  hoursTitle: { en: 'Opening Hours', mr: 'रुग्णालय वेळ', hi: 'अस्पताल का समय' },
  directionsLabel: { en: 'Campus Directions', mr: 'रुग्णालय मार्ग', hi: 'अस्पताल दिशा-निर्देश' },
  mapTitle: { en: 'Find Us on Google Maps', mr: 'गूगल मॅप्सवर शोधा', hi: 'गूगल मैप्स पर खोजें' },
  mapDesc: {
    en: 'View directions to our hospital campus or contact the reception desk before your visit.',
    mr: 'भेटीपूर्वी रुग्णालयाचा मार्ग पहा किंवा स्वागत कक्षाशी संपर्क साधा.',
    hi: 'अपनी विजिट से पहले अस्पताल का रास्ता देखें या रिसेप्शन डेस्क से संपर्क करें।',
  },
  openMapsBtn: { en: 'Open in Google Maps', mr: 'गूगल मॅप्स उघडा', hi: 'गूगल मैप्स खोलें' },
  directionsBtn: { en: 'Directions', mr: 'दिशा पहा', hi: 'दिशा-निर्देश' },
}

export const pagesUiCopy = {
  about: {
    breadcrumb: { en: 'About Us', mr: 'आमच्याबद्दल', hi: 'हमारे बारे में' },
    heroTitle: { en: 'About Our Hospital', mr: 'आमच्या रुग्णालयाबद्दल', hi: 'हमारे अस्पताल के बारे में' },
    heroSubtitle: {
      en: 'Dedicated to Your Health and Wellbeing',
      mr: 'तुमच्या आरोग्यासाठी आणि कल्याणासाठी समर्पित',
      hi: 'आपके स्वास्थ्य और कल्याण के लिए समर्पित',
    },
    heroDesc: {
      en: 'Multispeciality outpatient consultations, diagnostic imaging, emergency readiness, and attentive patient care under one hospital roof.',
      mr: 'एकाच छताखाली मल्टीस्पेशालिटी तज्ज्ञ सल्ला, आधुनिक निदान आणि आपत्कालीन आरोग्यसेवा.',
      hi: 'एक ही छत के नीचे मल्टीस्पेशलिटी परामर्श, आधुनिक निदान और आपातकालीन चिकित्सा देखभाल।',
    },
    whoTitle: { en: 'Who We Are', mr: 'आम्ही कोण आहोत', hi: 'हम कौन हैं' },
    whoPara1: {
      en: 'Our hospital provides dependable, compassionate medical care for individuals and families through a unified clinical team.',
      mr: 'आमचे रुग्णालय सर्व कुटुंबीयांसाठी विश्वासार्ह आणि संवेदनशील वैद्यकीय सेवा पुरवते.',
      hi: 'हमारा अस्पताल व्यक्तियों और परिवारों को एक एकीकृत चिकित्सा टीम के माध्यम से भरोसेमंद देखभाल प्रदान करता है।',
    },
    whoPara2: {
      en: 'Our care model centers on attentive patient relationships, evidence-based protocols, experienced doctors, and hygienic modern facilities.',
      mr: 'अनुभवी डॉक्टर, आधुनिक स्वच्छ सुविधा आणि पुराव्यावर आधारित उपचार ही आमची प्रमुख वैशिष्ट्ये आहेत.',
      hi: 'हमारा देखभाल मॉडल अनुभवी डॉक्टरों, स्वच्छ आधुनिक सुविधाओं और प्रमाण-आधारित उपचारों पर केंद्रित है।',
    },
    meetDoctorsBtn: { en: 'Meet Our Doctors', mr: 'आमच्या डॉक्टरांना भेटा', hi: 'हमारे डॉक्टरों से मिलें' },
    mvvTitle: { en: 'Mission, Vision & Values', mr: 'ध्येय, दृष्टिकोन आणि मूल्ये', hi: 'लक्ष्य, दृष्टिकोण और मूल्य' },
    mvvDesc: {
      en: 'The core principles guiding clinical decisions, patient communication, and daily hospital operations.',
      mr: 'रुग्णसेवा, स्पष्ट संवाद आणि दैनंदिन कामकाजाला दिशा देणारी आमची मुख्य तत्त्वे.',
      hi: 'चिकित्सा निर्णयों, रोगी संवाद और अस्पताल संचालन का मार्गदर्शन करने वाले मुख्य सिद्धांत।',
    },
    facilitiesTitle: { en: 'Our Hospital Facilities', mr: 'आमच्या रुग्णालयातील सुविधा', hi: 'हमारी अस्पताल सुविधाएं' },
    facilitiesDesc: {
      en: 'Purpose-built clinical spaces supporting inpatient recovery, diagnostics, emergency readiness, and welcoming arrival.',
      mr: 'रुग्ण निदान, आपत्कालीन तयारी आणि आरामदायी पुनर्वसनासाठी विशेष तयार केलेले विभाग.',
      hi: 'रोगी रिकवरी, आधुनिक जांच और आपातकालीन तत्परता के लिए निर्मित स्वच्छ कक्ष।',
    },
    whyTitle: { en: 'Why Choose Our Hospital', mr: 'आमचे रुग्णालय का निवडावे', hi: 'हमारा अस्पताल क्यों चुनें' },
    galleryTitle: { en: 'Hospital Photo Gallery', mr: 'रुग्णालय छायाचित्र दालन', hi: 'अस्पताल फोटो गैलरी' },
    ctaTitle: { en: 'We Are Here for Your Health', mr: 'आम्ही तुमच्या आरोग्यासाठी सदैव तत्पर आहोत', hi: 'हम आपके स्वास्थ्य के लिए सदैव तत्पर हैं' },
    ctaDesc: {
      en: 'Connect with our healthcare team and take the next step towards better care.',
      mr: 'आमच्या वैद्यकीय पथकाशी संपर्क साधा आणि उत्तम आरोग्याकडे पाऊल टाका.',
      hi: 'हमारी स्वास्थ्य सेवा टीम से जुड़ें और बेहतर देखभाल की ओर कदम बढ़ाएं।',
    },
  },
  departments: {
    breadcrumb: { en: 'Departments & Services', mr: 'विभाग व सेवा', hi: 'विभाग और सेवाएं' },
    heroTitle: { en: 'Our Departments', mr: 'आमचे वैद्यकीय विभाग', hi: 'हमारे चिकित्सा विभाग' },
    heroSub: {
      en: 'Comprehensive Medical Care Under One Roof',
      mr: 'एकाच छताखाली सर्वसमावेशक वैद्यकीय उपचार',
      hi: 'एक ही छत के नीचे संपूर्ण चिकित्सा देखभाल',
    },
    heroDesc: {
      en: 'Eighteen coordinated multispeciality departments, core diagnostics, and transparent patient-first hospital facilities.',
      mr: '१८ समन्वित मल्टीस्पेशालिटी वैद्यकीय विभाग, आधुनिक निदान आणि रुग्ण-प्रथम सुविधा.',
      hi: '18 समन्वित मल्टीस्पेशलिटी विभाग, मुख्य निदान और रोगी-प्रथम अस्पताल सुविधाएं।',
    },
    overviewTitle: {
      en: 'Integrated Specialties & Patient-Focused Facilities',
      mr: 'समन्वित वैद्यकीय विभाग आणि रुग्ण-केंद्रित सुविधा',
      hi: 'एकीकृत विशेषज्ञता और रोगी-केंद्रित सुविधाएं',
    },
    overviewDesc: {
      en: 'Outpatient consultations, diagnostic imaging, preventive health screenings, and inpatient recovery coordinated seamlessly.',
      mr: 'बाह्यरुग्ण सल्ला, निदान, प्रतिबंधात्मक तपासण्या आणि आंतररुग्ण उपचार एकाच ठिकाणी समन्वित केले जातात.',
      hi: 'ओपीडी परामर्श, डायग्नोस्टिक इमेजिंग, निवारक जांच और भर्ती देखभाल एक साथ समन्वित हैं।',
    },
    gridTitle: { en: 'Medical Departments', mr: 'सर्व मल्टीस्पेशालिटी विभाग', hi: 'चिकित्सा विभाग (Multispeciality)' },
    gridDesc: {
      en: 'Select any department below to view treatments, facilities, pricing policy, related doctors, and FAQs, or book directly.',
      mr: 'उपचार, सुविधा, शुल्क माहिती, डॉक्टर आणि प्रश्नोत्तरे पाहण्यासाठी विभाग निवडा किंवा अपॉइंटमेंट बुक करा.',
      hi: 'उपचार, सुविधाएं, शुल्क जानकारी, डॉक्टर और प्रश्न देखने के लिए विभाग चुनें या अपॉइंटमेंट बुक करें।',
    },
    servicesTitle: {
      en: 'Core Medical & Support Services',
      mr: 'प्रमुख वैद्यकीय आणि सहाय्यक सेवा',
      hi: 'प्रमुख चिकित्सा और सहायक सेवाएं',
    },
    servicesDesc: {
      en: 'Essential inpatient, outpatient, diagnostic, and pharmacy workflows structured under one roof.',
      mr: 'एकाच छताखालील आंतररुग्ण, बाह्यरुग्ण, प्रयोगशाळा आणि औषधालय सेवा.',
      hi: 'एक ही छत के नीचे ओपीडी, आईपीडी, डायग्नोस्टिक और फार्मेसी सेवाएं।',
    },
    facilitiesTitle: {
      en: 'Advanced Hospital Facilities',
      mr: 'प्रगत रुग्णालय सुविधा',
      hi: 'उन्नत अस्पताल सुविधाएं',
    },
    facilitiesDesc: {
      en: 'Modern diagnostic suites, clean recovery spaces, and calm hygienic environments designed around patient safety.',
      mr: 'रुग्णांच्या सुरक्षिततेसाठी आणि आरामासाठी आधुनिक निदान कक्ष व स्वच्छ वातावरण.',
      hi: 'रोगियों की सुरक्षा और आराम के लिए आधुनिक डायग्नोस्टिक कक्ष और स्वच्छ वातावरण।',
    },
    emergencyHeading: { en: 'Need Medical Assistance?', mr: 'तातडीची वैद्यकीय मदत हवी आहे का?', hi: 'क्या आपको चिकित्सा सहायता की आवश्यकता है?' },
    callEmergency: { en: 'Call Emergency', mr: 'आपत्कालीन कॉल करा', hi: 'आपातकालीन कॉल करें' },
    findRightCare: { en: 'Find the Right Care for Your Needs', mr: 'तुमच्या गरजेनुसार योग्य उपचार निवडा', hi: 'अपनी आवश्यकता के अनुसार सही देखभाल चुनें' },
  },
  doctors: {
    breadcrumb: { en: 'Our Doctors', mr: 'आमचे डॉक्टर', hi: 'हमारे डॉक्टर' },
    heroTitle: { en: 'Meet Our Doctors', mr: 'आमच्या डॉक्टरांना भेटा', hi: 'हमारे डॉक्टरों से मिलें' },
    heroSub: {
      en: 'Experienced Professionals. Compassionate Care.',
      mr: 'अनुभवी तज्ज्ञ आणि संवेदनशील उपचार.',
      hi: 'अनुभवी विशेषज्ञ और संवेदनशील देखभाल।',
    },
    heroDesc: {
      en: 'Dedicated physicians and specialists working collaboratively under one hospital roof.',
      mr: 'एकाच रुग्णालयात एकत्रितपणे सेवा देणारे समर्पित तज्ज्ञ डॉक्टर.',
      hi: 'एक ही अस्पताल की छत के नीचे मिलकर काम करने वाले समर्पित चिकित्सक और विशेषज्ञ।',
    },
    philosophyTitle: {
      en: 'Collaborative Specialists Focused on Every Patient',
      mr: 'प्रत्येक रुग्णासाठी समर्पित तज्ज्ञ डॉक्टर पथक',
      hi: 'हर रोगी पर केंद्रित सहयोगी विशेषज्ञ टीम',
    },
    featuredTitle: { en: 'Senior Medical Leadership', mr: 'वरिष्ठ वैद्यकीय नेतृत्व', hi: 'वरिष्ठ चिकित्सा नेतृत्व' },
    featuredDesc: {
      en: 'Experienced senior consultation and coordinated multidisciplinary oversight.',
      mr: 'वरिष्ठ सल्लागार व बहु-विभागीय समन्वय मार्गदर्शन.',
      hi: 'अनुभवी वरिष्ठ परामर्श और समन्वित बहु-विषयक देखभाल।',
    },
    teamTitle: { en: 'Our Medical Team', mr: 'आमचे वैद्यकीय पथक', hi: 'हमारी चिकित्सा टीम' },
    teamDesc: {
      en: 'Browse doctors across hospital departments. Filter by specialty, search by name, or sort by experience.',
      mr: 'विभागानुसार डॉक्टर पहा, नावाने शोधा किंवा अनुभवानुसार क्रमवारी लावा.',
      hi: 'विभागों के अनुसार डॉक्टर देखें, नाम से खोजें या अनुभव के अनुसार क्रमबद्ध करें।',
    },
    searchLabel: { en: 'Search Doctor', mr: 'डॉक्टर शोधा', hi: 'डॉक्टर खोजें' },
    searchPlaceholder: { en: 'Search doctor by name...', mr: 'डॉक्टरांचे नाव टाका...', hi: 'डॉक्टर का नाम लिखें...' },
    specialtyLabel: { en: 'Medical Specialty', mr: 'वैद्यकीय तज्ज्ञता', hi: 'चिकित्सा विशेषज्ञता' },
    allSpecialties: { en: 'All Specialties', mr: 'सर्व तज्ज्ञता', hi: 'सभी विशेषज्ञताएं' },
    sortLabel: { en: 'Sort by Experience', mr: 'अनुभवानुसार क्रम', hi: 'अनुभव के अनुसार क्रम' },
    ctaTitle: { en: 'Your Health Is in Experienced Hands', mr: 'तुमचे आरोग्य अनुभवी हातांमध्ये सुरक्षित आहे', hi: 'आपका स्वास्थ्य अनुभवी हाथों में है' },
    qualifications: { en: 'Qualifications', mr: 'शैक्षणिक पात्रता', hi: 'शैक्षणिक योग्यता' },
    experience: { en: 'Experience', mr: 'अनुभव', hi: 'अनुभव' },
    opdSchedule: { en: 'OPD Consultation Timings', mr: 'ओपीडी तपासणी वेळ', hi: 'ओपीडी परामर्श समय' },
  },
  services: {
    breadcrumb: { en: 'Medical Services', mr: 'वैद्यकीय सेवा', hi: 'चिकित्सा सेवाएं' },
    heroTitle: { en: 'Medical Services & Facilities', mr: 'वैद्यकीय सेवा व सुविधा', hi: 'चिकित्सा सेवाएं और सुविधाएं' },
    heroSub: {
      en: 'Coordinated Diagnostics, Emergency Support & Inpatient Comfort',
      mr: 'समन्वित निदान, आपत्कालीन मदत आणि आरामदायी आंतररुग्ण सेवा',
      hi: 'समन्वित डायग्नोस्टिक्स, आपातकालीन सहायता और आरामदायक भर्ती सेवाएं',
    },
    heroDesc: {
      en: 'Explore core clinical, diagnostic, imaging, pharmacy, and patient support services.',
      mr: 'प्रयोगशाळा, इमेजिंग, औषधालय, आपत्कालीन आणि आंतररुग्ण सेवांची माहिती पहा.',
      hi: 'मुख्य क्लिनिकल, लैब, इमेजिंग, फार्मेसी और रोगी सहायता सेवाओं को देखें।',
    },
    quickGuides: { en: 'Quick Patient Guides:', mr: 'त्वरित रुग्ण मार्गदर्शक:', hi: 'त्वरित रोगी गाइड:' },
  },
  appointments: {
    breadcrumb: { en: 'Book Appointment', mr: 'अपॉइंटमेंट नोंदणी', hi: 'अपॉइंटमेंट बुकिंग' },
    heroTitle: { en: 'Book Your Appointment', mr: 'तुमची अपॉइंटमेंट बुक करा', hi: 'अपना अपॉइंटमेंट बुक करें' },
    heroSub: {
      en: 'Schedule Your Visit With Our Medical Team',
      mr: 'आमच्या वैद्यकीय पथकासोबत भेटीची वेळ निश्चित करा',
      hi: 'हमारी चिकित्सा टीम के साथ अपनी विजिट शेड्यूल करें',
    },
    heroDesc: {
      en: 'Request an in-person outpatient consultation across our departments in a few simple steps.',
      mr: 'सोप्या टप्प्यांत आमच्या विभागातील बाह्यरुग्ण तपासणीसाठी विनंती नोंदवा.',
      hi: 'कुछ सरल चरणों में हमारे विभागों के लिए ओपीडी परामर्श अनुरोध दर्ज करें।',
    },
    step1Label: { en: 'Step 1', mr: 'टप्पा १', hi: 'चरण 1' },
    step1Title: { en: 'Select Department & Doctor', mr: 'विभाग आणि डॉक्टर निवडा', hi: 'विभाग और डॉक्टर चुनें' },
    step2Label: { en: 'Step 2', mr: 'टप्पा २', hi: 'चरण 2' },
    step2Title: { en: 'Select Date & Available Time Slot', mr: 'तारीख आणि वेळ निवडा', hi: 'तारीख और उपलब्ध समय चुनें' },
    step3Label: { en: 'Step 3', mr: 'टप्पा ३', hi: 'चरण 3' },
    step3Title: { en: 'Patient Details', mr: 'रुग्णाची माहिती', hi: 'रोगी का विवरण' },
    submitBtn: { en: 'Submit Booking Request', mr: 'अपॉइंटमेंट विनंती पाठवा', hi: 'बुकिंग अनुरोध सबमिट करें' },
    printBtn: { en: 'Print Confirmation', mr: 'पावती प्रिंट करा', hi: 'पुष्टि प्रिंट करें' },
    backHomeBtn: { en: 'Back to Home', mr: 'मुख्यपृष्ठावर जा', hi: 'होम पेज पर जाएं' },
  },
  notFound: {
    title: { en: 'We couldn’t find that page.', mr: 'हे पृष्ठ सापडले नाही.', hi: 'यह पेज नहीं मिला।' },
    desc: {
      en: 'The page you requested may have moved or is not part of this website.',
      mr: 'तुम्ही शोधत असलेले पृष्ठ बदलले असावे किंवा उपलब्ध नाही.',
      hi: 'आप जिस पेज को खोज रहे हैं वह उपलब्ध नहीं है या स्थानांतरित हो गया है।',
    },
    returnHome: { en: 'Return Home', mr: 'मुख्यपृष्ठावर परत जा', hi: 'होम पर वापस जाएं' },
  },
}
