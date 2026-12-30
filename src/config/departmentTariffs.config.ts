import type { LocalizedText } from '@/types/hospital.types'

export interface DepartmentFeeHead {
  id: string
  serviceName: LocalizedText
  unitLabel: LocalizedText
  whatsIncluded: LocalizedText
  /** Editable sample/indicative fee in INR; replace with hospital-approved rate before launch. */
  approvedPriceInr: number | null
}

export const departmentTariffUiCopy: Record<
  | 'boxHeading'
  | 'detailHeading'
  | 'detailSub'
  | 'treatmentsPriceNote'
  | 'colService'
  | 'colFee'
  | 'colBasis'
  | 'colIncluded'
  | 'askDesk'
  | 'fullAskDesk'
  | 'doctorFeeLabel'
  | 'serviceFeeLabel'
  | 'bookServiceBtn'
  | 'sampleIndicativeBadge',
  LocalizedText
> = {
  boxHeading: {
    en: 'Department Fees & Consultant',
    mr: 'विभागानुसार शुल्क व डॉक्टर',
    hi: 'विभाग-वार शुल्क और डॉक्टर',
  },
  detailHeading: {
    en: 'Department Schedule of Charges',
    mr: 'विभागाचे अधिकृत शुल्क पत्रक',
    hi: 'विभाग की शुल्क अनुसूची',
  },
  detailSub: {
    en: 'Indicative sample tariffs shown below for transparency. Confirm final charges with the hospital billing desk before procedures.',
    mr: 'पारदर्शकतेसाठी खाली अंदाजित नमुना दर दाखवले आहेत. प्रक्रियेपूर्वी बिलिंग कक्षाकडे अंतिम दरांची खात्री करा.',
    hi: 'पारदर्शिता के लिए नीचे अनुमानित सैंपल दरें दिखाई गई हैं। प्रक्रिया से पहले बिलिंग डेस्क से अंतिम शुल्क की पुष्टि करें।',
  },
  treatmentsPriceNote: {
    en: 'Each treatment card below displays its indicative service price, assigned consulting doctor, OPD fee, and a direct appointment link.',
    mr: 'खालील प्रत्येक उपचार बॉक्समध्ये अंदाजित सेवा शुल्क, संबंधित डॉक्टर, तपासणी शुल्क आणि थेट अपॉइंटमेंट लिंक दिली आहे.',
    hi: 'नीचे प्रत्येक उपचार बॉक्स में अनुमानित सेवा शुल्क, संबंधित डॉक्टर, ओपीडी शुल्क और सीधा अपॉइंटमेंट बटन दिया गया है।',
  },
  colService: { en: 'Service / Fee Head', mr: 'सेवा / शुल्क घटक', hi: 'सेवा / शुल्क मद' },
  colFee: { en: 'Indicative Fee', mr: 'अंदाजित शुल्क', hi: 'अनुमानित शुल्क' },
  colBasis: { en: 'Unit / Basis', mr: 'एकक / प्रमाण', hi: 'इकाई / आधार' },
  colIncluded: { en: 'Notes / Inclusions', mr: 'समाविष्ट तपशील', hi: 'शामिल विवरण' },
  askDesk: { en: 'Hospital Desk', mr: 'दरपत्रक कक्ष', hi: 'अस्पताल डेस्क' },
  fullAskDesk: {
    en: 'Please contact the hospital billing desk for approved pricing.',
    mr: 'मंजूर दरांसाठी कृपया रुग्णालय बिलिंग कक्षाशी संपर्क साधा.',
    hi: 'अनुमोदित शुल्क के लिए कृपया अस्पताल बिलिंग डेस्क से संपर्क करें।',
  },
  doctorFeeLabel: { en: 'Doctor OPD Fee', mr: 'डॉक्टर तपासणी शुल्क', hi: 'डॉक्टर ओपीडी शुल्क' },
  serviceFeeLabel: { en: 'Service Price', mr: 'सेवा शुल्क', hi: 'सेवा शुल्क' },
  bookServiceBtn: { en: 'Book Appointment', mr: 'अपॉइंटमेंट बुक करा', hi: 'अपॉइंटमेंट बुक करें' },
  sampleIndicativeBadge: { en: 'Sample Indicative Fee', mr: 'नमुना अंदाजित दर', hi: 'सैंपल अनुमानित शुल्क' },
}

export const departmentConsultationFeesMap: Record<string, number> = {
  cardiology: 900,
  orthopedics: 800,
  neurology: 950,
  pediatrics: 650,
  dermatology: 700,
  'general-medicine': 550,
  gynecology: 800,
  ent: 700,
  dentistry: 500,
  physiotherapy: 600,
  gastroenterology: 850,
  'emergency-medicine': 750,
  oncology: 1000,
  'nephrology-urology': 900,
  pulmonology: 800,
  ophthalmology: 700,
  'critical-care-icu': 1200,
  'radiology-diagnostics': 650,
}

export function getDepartmentConsultationFee(slug: string): number {
  return departmentConsultationFeesMap[slug] ?? 700
}

/**
 * Tailored fee structure for each of the 18 hospital departments.
 * Each department box renders its own specialty-relevant charge heads.
 */
export const departmentTariffsMap: Record<string, DepartmentFeeHead[]> = {
  cardiology: [
    {
      id: 'card-opd',
      serviceName: { en: 'Cardiology OPD Consultation', mr: 'हृदयरोग तज्ज्ञ तपासणी', hi: 'कार्डियोलॉजी ओपीडी परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Physician history & cardiac risk check', mr: 'वैद्यकीय इतिहास व हृदय तपासणी', hi: 'चिकित्सा इतिहास व हृदय जांच' },
      approvedPriceInr: 900,
    },
    {
      id: 'card-ecg',
      serviceName: { en: '12-Lead ECG Screening', mr: '१२-लीड ईसीजी (ECG)', hi: '12-लीड ईसीजी जांच' },
      unitLabel: { en: 'Per Test', mr: 'प्रति चाचणी', hi: 'प्रति जांच' },
      whatsIncluded: { en: 'Surface ECG trace & printout', mr: 'ईसीजी नोंद व अहवाल प्रिंट', hi: 'ईसीजी रिकॉर्डिंग और रिपोर्ट प्रिंट' },
      approvedPriceInr: 450,
    },
    {
      id: 'card-echo',
      serviceName: { en: '2D Echocardiography Review', mr: '२D इकोकार्डिओग्राफी (Echo)', hi: '2D इकोकार्डियोग्राफी समीक्षा' },
      unitLabel: { en: 'Per Scan', mr: 'प्रति स्कॅन', hi: 'प्रति स्कैन' },
      whatsIncluded: { en: '2D Echo imaging & cardiologist note', mr: '२D इको तपासणी व अहवाल', hi: '2D इको इमेजिंग और रिपोर्ट' },
      approvedPriceInr: 2200,
    },
    {
      id: 'card-chest',
      serviceName: { en: 'Chest Pain & Referral Evaluation', mr: 'छाती दुखणे व विशेष तपासणी', hi: 'सीने में दर्द एवं विशेषज्ञ जांच' },
      unitLabel: { en: 'Per Evaluation', mr: 'प्रति मूल्यांकन', hi: 'प्रति मूल्यांकन' },
      whatsIncluded: { en: 'Immediate clinical exam + ECG triage', mr: 'तातडीची तपासणी व ईसीजी', hi: 'त्वरित क्लिनिकल जांच + ईसीजी' },
      approvedPriceInr: 1200,
    },
    {
      id: 'card-post',
      serviceName: { en: 'Post-Discharge Cardiac Follow-up', mr: 'रुग्णालयातून सुट्टीनंतर फॉलो-अप', hi: 'डिस्चार्ज के बाद हृदय फॉलो-अप' },
      unitLabel: { en: 'Per Follow-up', mr: 'प्रति फॉलो-अप', hi: 'प्रति फॉलो-अप' },
      whatsIncluded: { en: 'Medication review & BP check', mr: 'औषध योजना व रक्तदाब तपासणी', hi: 'दवा समीक्षा व रक्तचाप जांच' },
      approvedPriceInr: 750,
    },
    {
      id: 'card-counsel',
      serviceName: { en: 'Preventive Cardiac Risk Package', mr: 'प्रतिबंधात्मक हृदय आरोग्य तपासणी', hi: 'निवारक हृदय जोखिम जांच पैकेज' },
      unitLabel: { en: 'Per Package', mr: 'प्रति पॅकेज', hi: 'प्रति पैकेज' },
      whatsIncluded: { en: 'Lipid guidance, ECG & consultation', mr: 'लिपिड मार्गदर्शन, ईसीजी व सल्ला', hi: 'लिपिड परामर्श, ईसीजी व जांच' },
      approvedPriceInr: 1650,
    },
  ],
  orthopedics: [
    {
      id: 'ortho-opd',
      serviceName: { en: 'Orthopedic Specialist OPD', mr: 'अस्थिरोग तज्ज्ञ तपासणी', hi: 'ऑर्थोपेडिक विशेषज्ञ ओपीडी' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Joint, bone & mobility evaluation', mr: 'हाडे व सांध्यांची तपासणी', hi: 'हड्डी और जोड़ मूल्यांकन' },
      approvedPriceInr: 800,
    },
    {
      id: 'ortho-cast',
      serviceName: { en: 'Fracture Stabilization & Plaster Cast', mr: 'फ्रॅक्चर प्लास्टर कास्ट व स्प्लिंट', hi: 'फ्रैक्चर प्लास्टर कास्ट व स्प्लिंट' },
      unitLabel: { en: 'Per Procedure', mr: 'प्रति प्रक्रिया', hi: 'प्रति प्रक्रिया' },
      whatsIncluded: { en: 'Procedure fee (materials extra)', mr: 'प्रक्रिया शुल्क (साहित्य स्वतंत्र)', hi: 'प्रक्रिया शुल्क (सामग्री अतिरिक्त)' },
      approvedPriceInr: 1800,
    },
    {
      id: 'ortho-sports',
      serviceName: { en: 'Sports Ligament & Tendon Exam', mr: 'क्रीडा लिगामेंट व सांधे दुखापत', hi: 'खेल लिगामेंट व टेंडन परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Clinical stability & rehab grading', mr: 'सांध्याची स्थिरता व व्यायाम सल्ला', hi: 'जोड़ स्थिरता व रिहैब योजना' },
      approvedPriceInr: 950,
    },
    {
      id: 'ortho-spine',
      serviceName: { en: 'Spine, Neck & Posture Check', mr: 'मणका, मान व कंबर तपासणी', hi: 'रीढ़, गर्दन व पोस्चर जांच' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Postural exam & ergonomic plan', mr: 'मणक्याची तपासणी व मार्गदर्शन', hi: 'रीढ़ परीक्षण व एर्गोनोमिक सलाह' },
      approvedPriceInr: 850,
    },
    {
      id: 'ortho-xray',
      serviceName: { en: 'Digital Joint X-Ray + Review', mr: 'डिजिटल सांधे एक्स-रे व सल्ला', hi: 'डिजिटल जोड़ एक्स-रे व समीक्षा' },
      unitLabel: { en: 'Per View + Exam', mr: 'प्रति व्ह्यू', hi: 'प्रति व्यू' },
      whatsIncluded: { en: 'Single-view digital X-ray review', mr: 'डिजिटल एक्स-रे अहवाल तपासणी', hi: 'डिजिटल एक्स-रे व डॉक्टर समीक्षा' },
      approvedPriceInr: 600,
    },
    {
      id: 'ortho-rehab',
      serviceName: { en: 'Ortho + Physiotherapy Care Plan', mr: 'अस्थिरोग व फिजिओथेरपी समन्वय', hi: 'ऑर्थो + फिजियोथेरेपी देखभाल योजना' },
      unitLabel: { en: 'Per Plan', mr: 'प्रति योजना', hi: 'प्रति योजना' },
      whatsIncluded: { en: 'Joint recovery roadmap + initial session', mr: 'प्राथमिक व्यायाम सत्र व वेळापत्रक', hi: 'जोड़ रिकवरी रोडमैप व प्रारंभिक सत्र' },
      approvedPriceInr: 1250,
    },
  ],
  neurology: [
    {
      id: 'neuro-opd',
      serviceName: { en: 'Migraine & Headache Clinic Visit', mr: 'मायग्रेन व डोकेदुखी तपासणी', hi: 'माइग्रेन व सिरदर्द क्लिनिक' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Neurologist history & trigger plan', mr: 'न्यूरोलॉजिस्ट तपासणी व उपचार', hi: 'न्यूरोलॉजिस्ट जांच व ट्रिगर योजना' },
      approvedPriceInr: 950,
    },
    {
      id: 'neuro-nerve',
      serviceName: { en: 'Peripheral Neuropathy Evaluation', mr: 'मज्जातंतू व मुंग्या येणे तपासणी', hi: 'पेरिफेरल न्यूरोपैथी मूल्यांकन' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Sensory reflex & nerve check', mr: 'संवेदना व रिफ्लेक्स तपासणी', hi: 'रिफ्लेक्स व नस संवेदनशीलता जांच' },
      approvedPriceInr: 1100,
    },
    {
      id: 'neuro-stroke',
      serviceName: { en: 'Post-Stroke Preventive Review', mr: 'पक्षाघातानंतर प्रतिबंधात्मक सल्ला', hi: 'पोस्ट-स्ट्रोक निवारक समीक्षा' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Risk factor & neuro-rehab review', mr: 'जोखीम व पुनर्वसन समीक्षा', hi: 'जोखिम व न्यूरो-रिहैब समीक्षा' },
      approvedPriceInr: 1050,
    },
    {
      id: 'neuro-vertigo',
      serviceName: { en: 'Vertigo & Balance Assessment', mr: 'चक्कर येणे व तोल तपासणी', hi: 'चक्कर एवं संतुलन मूल्यांकन' },
      unitLabel: { en: 'Per Evaluation', mr: 'प्रति तपासणी', hi: 'प्रति जांच' },
      whatsIncluded: { en: 'Positional balance & cranial exam', mr: 'तोल व मज्जातंतू तपासणी', hi: 'बैलेंस एवं क्रेनियल जांच' },
      approvedPriceInr: 950,
    },
    {
      id: 'neuro-memory',
      serviceName: { en: 'Memory & Cognitive Screening', mr: 'स्मरणशक्ती व आकलन तपासणी', hi: 'स्मृति एवं संज्ञानात्मक जांच' },
      unitLabel: { en: 'Per Session', mr: 'प्रति सत्र', hi: 'प्रति सत्र' },
      whatsIncluded: { en: 'Structured cognitive score assessment', mr: 'वैद्यकीय स्मरणशक्ती चाचणी', hi: 'संरचित संज्ञानात्मक आकलन' },
      approvedPriceInr: 1200,
    },
    {
      id: 'neuro-seizure',
      serviceName: { en: 'Seizure Monitoring & Dose Review', mr: 'फिट्स नियंत्रण व औषध सल्ला', hi: 'सीज़र निगरानी व दवा समीक्षा' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Medication titration & EEG planning', mr: 'औषध मात्रा व ईईजी नियोजन', hi: 'दवा खुराक व ईईजी परामर्श' },
      approvedPriceInr: 950,
    },
  ],
  pediatrics: [
    {
      id: 'ped-growth',
      serviceName: { en: 'Well-Baby & Growth Checkup', mr: 'बाल विकास व वाढ तपासणी', hi: 'वेल-बेबी व ग्रोथ चेकअप' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Height, weight & milestone plotting', mr: 'उंची, वजन व वाढीचा आलेख', hi: 'लंबाई, वजन व विकास आकलन' },
      approvedPriceInr: 650,
    },
    {
      id: 'ped-vax',
      serviceName: { en: 'Vaccination Schedule & Admin', mr: 'बाल लसीकरण व नोंदणी', hi: 'बच्चों का टीकाकरण व प्रशासन' },
      unitLabel: { en: 'Admin Fee (Vaccine Extra)', mr: 'लसीकरण सेवा (लस स्वतंत्र)', hi: 'सेवा शुल्क (वैक्सीन अलग)' },
      whatsIncluded: { en: 'Cold-chain check & pediatric vitals', mr: 'तपासणी व लसीकरण नोंद', hi: 'जांच व टीकाकरण प्रशासन' },
      approvedPriceInr: 400,
    },
    {
      id: 'ped-fever',
      serviceName: { en: 'Acute Fever & Respiratory Visit', mr: 'तात्काळ ताप व सर्दी-खोकला तपासणी', hi: 'तीव्र बुखार व श्वसन जांच' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Pediatric consultation & vitals check', mr: 'बालरोगतज्ज्ञ तपासणी व सल्ला', hi: 'बाल रोग विशेषज्ञ परामर्श' },
      approvedPriceInr: 700,
    },
    {
      id: 'ped-nutri',
      serviceName: { en: 'Child Nutrition & Feeding Advice', mr: 'बाल पोषण व आहार मार्गदर्शन', hi: 'बाल पोषण व आहार परामर्श' },
      unitLabel: { en: 'Per Session', mr: 'प्रति सत्र', hi: 'प्रति सत्र' },
      whatsIncluded: { en: 'Age-based diet & iron/vitamin plan', mr: 'वयानुसार संतुलित आहार सल्ला', hi: 'आयु-अनुसार पोषण चार्ट' },
      approvedPriceInr: 600,
    },
    {
      id: 'ped-allergy',
      serviceName: { en: 'Pediatric Allergy & Skin Review', mr: 'मुलांची ॲलर्जी व त्वचा तपासणी', hi: 'बाल एलर्जी व त्वचा समीक्षा' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Trigger assessment & relief plan', mr: 'ॲलर्जी निदान व सुरक्षित उपचार', hi: 'एलर्जी कारक व सुरक्षित उपचार' },
      approvedPriceInr: 700,
    },
    {
      id: 'ped-school',
      serviceName: { en: 'Annual School Health Fitness', mr: 'शालेय आरोग्य फिटनेस तपासणी', hi: 'वार्षिक स्कूल हेल्थ फिटनेस जांच' },
      unitLabel: { en: 'Per Certificate Visit', mr: 'प्रति तपासणी', hi: 'प्रति जांच' },
      whatsIncluded: { en: 'Physical exam, vision & dental note', mr: 'शारीरिक, दृष्टी व आरोग्य अहवाल', hi: 'शारीरिक, दृष्टि व फिटनेस रिपोर्ट' },
      approvedPriceInr: 550,
    },
  ],
  dermatology: [
    {
      id: 'derm-eczema',
      serviceName: { en: 'Eczema, Psoriasis & Rash Clinic', mr: 'एक्झिमा व सोरायसिस तपासणी', hi: 'एक्जिमा, सोरायसिस व रैश जांच' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Dermatologist exam & topical regimen', mr: 'त्वचारोगतज्ज्ञ तपासणी व मलम सल्ला', hi: 'त्वचा जांच व उपचार योजना' },
      approvedPriceInr: 700,
    },
    {
      id: 'derm-acne',
      serviceName: { en: 'Acne & Scar Prevention Review', mr: 'मुरुम व डाग प्रतिबंध सल्ला', hi: 'मुंहासे व निशान रोकथाम परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Medical skin plan & prescription', mr: 'वैद्यकीय त्वचा निदान व औषधे', hi: 'चिकित्सीय त्वचा देखभाल योजना' },
      approvedPriceInr: 750,
    },
    {
      id: 'derm-inf',
      serviceName: { en: 'Fungal & Bacterial Infection Care', mr: 'बुरशीजन्य व त्वचेचा संसर्ग उपचार', hi: 'फंगल व बैक्टीरियल त्वचा संक्रमण' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Clinical microscopy guidance + therapy', mr: 'संसर्ग निदान व औषधोपचार', hi: 'संक्रमण निदान व दवा सलाह' },
      approvedPriceInr: 650,
    },
    {
      id: 'derm-hair',
      serviceName: { en: 'Hair Fall & Scalp Consultation', mr: 'केस गळती व टाळू तपासणी', hi: 'बाल झड़ना व स्कैल्प परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Trichoscopy check & nutrient advice', mr: 'टाळू तपासणी व पोषण सल्ला', hi: 'स्कैल्प जांच व पोषण सलाह' },
      approvedPriceInr: 800,
    },
    {
      id: 'derm-patch',
      serviceName: { en: 'Skin Allergy & Patch Evaluation', mr: 'त्वचा ॲलर्जी व पॅच तपासणी', hi: 'त्वचा एलर्जी व पैच परीक्षण' },
      unitLabel: { en: 'Per Sitting', mr: 'प्रति तपासणी', hi: 'प्रति जांच' },
      whatsIncluded: { en: 'Contact allergen trigger identification', mr: 'संपर्क ॲलर्जी कारक तपासणी', hi: 'एलर्जी कारक पहचान' },
      approvedPriceInr: 1200,
    },
    {
      id: 'derm-mole',
      serviceName: { en: 'Preventive Mole & Skin Screening', mr: 'तीळ व त्वचा प्रतिबंधात्मक तपासणी', hi: 'निवारक मोल व त्वचा स्क्रीनिंग' },
      unitLabel: { en: 'Per Screening', mr: 'प्रति तपासणी', hi: 'प्रति स्क्रीनिंग' },
      whatsIncluded: { en: 'Magnified clinical dermatology check', mr: 'सूक्ष्मदर्शक त्वचा तपासणी', hi: 'मैग्निफाइड डर्मेटोलॉजी जांच' },
      approvedPriceInr: 700,
    },
  ],
  'general-medicine': [
    {
      id: 'gm-fever',
      serviceName: { en: 'Acute Fever & Infection OPD', mr: 'ताप व हंगामी संसर्ग तपासणी', hi: 'बुखार व संक्रमण ओपीडी परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Physician exam, vitals & prescription', mr: 'तपासणी, रक्तदाब व औषध सल्ला', hi: 'चिकित्सक जांच, वाइटल्स व दवा' },
      approvedPriceInr: 550,
    },
    {
      id: 'gm-diab',
      serviceName: { en: 'Type 2 Diabetes Management', mr: 'मधुमेह नियंत्रण व फॉलो-अप', hi: 'टाइप 2 मधुमेह प्रबंधन' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Glucose/HbA1c review & dose advice', mr: 'शुगर अहवाल समीक्षा व आहार सल्ला', hi: 'शुगर/HbA1c समीक्षा व दवा सल्ला' },
      approvedPriceInr: 600,
    },
    {
      id: 'gm-thyroid',
      serviceName: { en: 'Thyroid & Blood Pressure Care', mr: 'थायरॉईड व रक्तदाब सल्ला', hi: 'थायराइड व रक्तचाप परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'TSH profile review & vitals log', mr: 'TSH अहवाल व बीपी नियंत्रण सल्ला', hi: 'TSH रिपोर्ट समीक्षा व बीपी नियंत्रण' },
      approvedPriceInr: 550,
    },
    {
      id: 'gm-checkup',
      serviceName: { en: 'Adult Preventive Health Review', mr: 'वार्षिक प्रौढ आरोग्य तपासणी सल्ला', hi: 'वार्षिक वयस्क स्वास्थ्य समीक्षा' },
      unitLabel: { en: 'Consultation', mr: 'सल्ला शुल्क', hi: 'परामर्श शुल्क' },
      whatsIncluded: { en: 'Full lab panel review & fitness note', mr: 'सर्व रक्त अहवाल तपासणी व सल्ला', hi: 'लैब पैनल समीक्षा व फिटनेस सलाह' },
      approvedPriceInr: 700,
    },
    {
      id: 'gm-preop',
      serviceName: { en: 'Pre-Operative Medical Fitness', mr: 'शस्त्रक्रिया-पूर्व वैद्यकीय फिटनेस', hi: 'सर्जरी-पूर्व मेडिकल फिटनेस जांच' },
      unitLabel: { en: 'Per Assessment', mr: 'प्रति तपासणी', hi: 'प्रति मूल्यांकन' },
      whatsIncluded: { en: 'Cardiac/systemic clearance exam', mr: 'शस्त्रक्रियेपूर्वी पूर्ण शारीरिक तपासणी', hi: 'सर्जरी-पूर्व फिटनेस क्लियरेंस' },
      approvedPriceInr: 800,
    },
    {
      id: 'gm-ref',
      serviceName: { en: 'Multi-Symptom Physician Review', mr: 'समन्वित तज्ज्ञ सल्ला मार्गदर्शन', hi: 'बहु-लक्षण चिकित्सक परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Diagnostic plan & specialist triage', mr: 'अचूक तपासणी व पुढील विभाग सल्ला', hi: 'निदान योजना व विशेषज्ञ रेफरल' },
      approvedPriceInr: 550,
    },
  ],
  gynecology: [
    {
      id: 'gyn-opd',
      serviceName: { en: 'Routine Gynecological Checkup', mr: 'नियमित स्त्रीरोग आरोग्य तपासणी', hi: 'नियमित स्त्री रोग स्वास्थ्य जांच' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Private specialist consultation', mr: 'गोपनीय तज्ज्ञ सल्लामसलत', hi: 'गोपनीय विशेषज्ञ परामर्श' },
      approvedPriceInr: 800,
    },
    {
      id: 'gyn-anc',
      serviceName: { en: 'Antenatal / Pregnancy Follow-up', mr: 'प्रसूतीपूर्व (ANC) गर्भ तपासणी', hi: 'प्रसवपूर्व (ANC) गर्भावस्था जांच' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Maternal wellness, weight & BP check', mr: 'मातेचे आरोग्य व पोषण सल्ला', hi: 'मातृ स्वास्थ्य व भ्रूण निगरानी' },
      approvedPriceInr: 850,
    },
    {
      id: 'gyn-pcos',
      serviceName: { en: 'PCOS & Menstrual Health Care', mr: 'PCOS व मासिक पाळी तक्रार सल्ला', hi: 'पीसीओएस व मासिक धर्म देखभाल' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Hormonal review & lifestyle guidance', mr: 'हार्मोनल तपासणी व उपचार योजना', hi: 'हार्मोनल समीक्षा व जीवनशैली सलाह' },
      approvedPriceInr: 800,
    },
    {
      id: 'gyn-meno',
      serviceName: { en: 'Menopause & Bone Health Advice', mr: 'रजोनिवृत्ती व हाडे आरोग्य सल्ला', hi: 'मेनोपॉज़ व हड्डी स्वास्थ्य परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Calcium/bone guidance & symptom care', mr: 'कॅल्शियम व हार्मोन संतुलन सल्ला', hi: 'हड्डी व लक्षण प्रबंधन सलाह' },
      approvedPriceInr: 750,
    },
    {
      id: 'gyn-screen',
      serviceName: { en: 'Preventive Cervical & Breast Check', mr: 'गर्भाशय व स्तन प्रतिबंधात्मक तपासणी', hi: 'निवारक सर्वाइकल व ब्रेस्ट जांच' },
      unitLabel: { en: 'Per Screening', mr: 'प्रति तपासणी', hi: 'प्रति स्क्रीनिंग' },
      whatsIncluded: { en: 'Clinical wellness exam & test advice', mr: 'तज्ज्ञ तपासणी व चाचणी मार्गदर्शन', hi: 'निवारक क्लिनिकल स्क्रीनिंग' },
      approvedPriceInr: 950,
    },
    {
      id: 'gyn-iron',
      serviceName: { en: 'Women’s Nutrition & Anemia Review', mr: 'महिला पोषण व रक्तक्षय (Anemia) सल्ला', hi: 'महिला पोषण व एनीमिया परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Hemoglobin review & iron supplementation', mr: 'हिमोग्लोबिन व आहार मार्गदर्शन', hi: 'हीमोग्लोबिन समीक्षा व आयरन सलाह' },
      approvedPriceInr: 650,
    },
  ],
  ent: [
    {
      id: 'ent-ear',
      serviceName: { en: 'Ear Infection & Pain Consultation', mr: 'कान दुखणे व संसर्ग तपासणी', hi: 'कान दर्द व संक्रमण परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Otoscope ear canal & eardrum check', mr: 'ओटोस्कोपद्वारे कानाची तपासणी', hi: 'ओटोस्कोप द्वारा कान परीक्षण' },
      approvedPriceInr: 700,
    },
    {
      id: 'ent-wax',
      serviceName: { en: 'Clinical Earwax Micro-Cleaning', mr: 'कानातील मळ सुरक्षित काढणे', hi: 'कान की सुरक्षित सफाई / वैक्स रिमूवल' },
      unitLabel: { en: 'Per Ear / Sitting', mr: 'प्रति प्रक्रिया', hi: 'प्रति प्रक्रिया' },
      whatsIncluded: { en: 'Gentle specialist wax clearing', mr: 'तज्ज्ञ डॉक्टरांकडून स्वच्छता', hi: 'विशेषज्ञ द्वारा सौम्य सफाई' },
      approvedPriceInr: 650,
    },
    {
      id: 'ent-sinus',
      serviceName: { en: 'Sinusitis & Nasal Allergy Care', mr: 'सायनस व नाकाची ॲलर्जी उपचार', hi: 'साइनस व नाक एलर्जी परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Anterior rhinoscopy & allergy plan', mr: 'नाकाची तपासणी व औषध सल्ला', hi: 'नाक परीक्षण व एलर्जी योजना' },
      approvedPriceInr: 700,
    },
    {
      id: 'ent-throat',
      serviceName: { en: 'Tonsillitis, Throat & Voice Check', mr: 'घसा, टॉन्सिल्स व आवाज तपासणी', hi: 'टॉन्सिल, गला व आवाज मूल्यांकन' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Oral/throat clinical exam + advice', mr: 'घशाची तपासणी व उपचार सल्ला', hi: 'गला परीक्षण व उपचार सलाह' },
      approvedPriceInr: 700,
    },
    {
      id: 'ent-vertigo',
      serviceName: { en: 'Inner-Ear Balance & Vertigo Check', mr: 'कानामुळे येणारी चक्कर तपासणी', hi: 'इनर-ईयर बैलेंस व चक्कर जांच' },
      unitLabel: { en: 'Per Evaluation', mr: 'प्रति तपासणी', hi: 'प्रति जांच' },
      whatsIncluded: { en: 'Positional testing & ear exam', mr: 'संतुलन व कान तपासणी', hi: 'संतुलन व कान परीक्षण' },
      approvedPriceInr: 850,
    },
    {
      id: 'ent-endo',
      serviceName: { en: 'Diagnostic Nasal Endoscopy (Day-Care)', mr: 'नाकाची एंडोस्कोपी (Day-Care)', hi: 'डायग्नोस्टिक नेज़ल एंडोस्कोपी' },
      unitLabel: { en: 'Per Procedure', mr: 'प्रति प्रक्रिया', hi: 'प्रति प्रक्रिया' },
      whatsIncluded: { en: 'Topical spray + endoscopic visualization', mr: 'एंडोस्कोपिक तपासणी व अहवाल', hi: 'एंडोस्कोपिक जांच व रिपोर्ट' },
      approvedPriceInr: 1800,
    },
  ],
  dentistry: [
    {
      id: 'dent-exam',
      serviceName: { en: 'Comprehensive Dental Checkup', mr: 'संपूर्ण दंत व मौखिक तपासणी', hi: 'पूर्ण दंत एवं मौखिक परीक्षण' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Tooth, gum & bite evaluation', mr: 'दात व हिरड्यांची तज्ज्ञ तपासणी', hi: 'दांत, मसूड़ों व ओरल जांच' },
      approvedPriceInr: 500,
    },
    {
      id: 'dent-scale',
      serviceName: { en: 'Ultrasonic Scaling & Hygiene', mr: 'अल्ट्रासोनिक दात स्वच्छता (Scaling)', hi: 'अल्ट्रासोनिक स्केलिंग व सफाई' },
      unitLabel: { en: 'Per Sitting', mr: 'प्रति सत्र', hi: 'प्रति सिटिंग' },
      whatsIncluded: { en: 'Plaque/tartar cleaning & polishing', mr: 'दात स्वच्छ करणे व पॉलिशिंग', hi: 'प्लाक सफाई व पॉलिशिंग' },
      approvedPriceInr: 1200,
    },
    {
      id: 'dent-fill',
      serviceName: { en: 'Toothache & Cavity Restoration', mr: 'दात भरणे (Cavity Filling)', hi: 'दांत दर्द व कैविटी फिलिंग' },
      unitLabel: { en: 'Per Tooth (Composite)', mr: 'प्रति दात', hi: 'प्रति दांत' },
      whatsIncluded: { en: 'Tooth-colored restorative filling', mr: 'दातांच्या रंगाचे पक्के फिलिंग', hi: 'टूथ-कलर्ड कम्पोझिट फिलिंग' },
      approvedPriceInr: 1500,
    },
    {
      id: 'dent-gum',
      serviceName: { en: 'Gum Care & Periodontal Review', mr: 'हिरड्यांची सूज व रक्त येणे उपचार', hi: 'मसूड़ों की सूजन व पेरियोडोंटल देखभाल' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Pocket check & oral care plan', mr: 'हिरड्या तपासणी व काळजी सल्ला', hi: 'मसूड़ों की जांच व उपचार योजना' },
      approvedPriceInr: 650,
    },
    {
      id: 'dent-ext',
      serviceName: { en: 'Simple Tooth Extraction Guidance', mr: 'साधा दात काढणे (Simple Extraction)', hi: 'सरल दांत निष्कर्षण (Extraction)' },
      unitLabel: { en: 'Per Tooth', mr: 'प्रति दात', hi: 'प्रति दांत' },
      whatsIncluded: { en: 'Local anaesthesia & sterile extraction', mr: 'स्थानिक भूल व सुरक्षित प्रक्रिया', hi: 'लोकल एनेस्थीसिया व सुरक्षित प्रक्रिया' },
      approvedPriceInr: 1400,
    },
    {
      id: 'dent-ped',
      serviceName: { en: 'Pediatric Preventive Dental Check', mr: 'लहान मुलांची दात तपासणी', hi: 'बच्चों की निवारक दंत जांच' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Fluoride/hygiene guidance & exam', mr: 'दात स्वच्छता व प्रतिबंधात्मक सल्ला', hi: 'बच्चों के दांत व हाइजीन सलाह' },
      approvedPriceInr: 500,
    },
  ],
  physiotherapy: [
    {
      id: 'phys-postop',
      serviceName: { en: 'Post-Surgery Joint Mobilization', mr: 'शस्त्रक्रियेनंतर सांधे हालचाल सत्र', hi: 'सर्जरी-उपरांत जॉइंट मोबिलाइजेशन' },
      unitLabel: { en: 'Per Session', mr: 'प्रति सत्र', hi: 'प्रति सत्र' },
      whatsIncluded: { en: 'Guided ROM recovery session', mr: 'निरीक्षणाखाली सांधे व्यायाम', hi: 'मार्गदर्शित गतिशीलता अभ्यास' },
      approvedPriceInr: 650,
    },
    {
      id: 'phys-back',
      serviceName: { en: 'Back, Neck & Sciatica Therapy', mr: 'पाठ, मान व सायटिका थेरपी', hi: 'कमर, गर्दन व साइटिका थेरेपी' },
      unitLabel: { en: 'Per Session', mr: 'प्रति सत्र', hi: 'प्रति सत्र' },
      whatsIncluded: { en: 'Manual release & targeted modalities', mr: 'थेरपी व वेदना कमी करणारे उपचार', hi: 'मैनुअल थेरेपी व दर्द राहत सत्र' },
      approvedPriceInr: 600,
    },
    {
      id: 'phys-sports',
      serviceName: { en: 'Sports Muscle & Strength Rehab', mr: 'स्नायू बळकटी व क्रीडा पुनर्वसन', hi: 'खेल रिकवरी व मसल स्ट्रेंथ रिहैब' },
      unitLabel: { en: 'Per Session', mr: 'प्रति सत्र', hi: 'प्रति सत्र' },
      whatsIncluded: { en: 'Resistance training & recovery plan', mr: 'स्ट्रेंथ प्रशिक्षण व व्यायाम योजना', hi: 'रेजिस्टेंस ट्रेनिंग व रिहैब योजना' },
      approvedPriceInr: 700,
    },
    {
      id: 'phys-gait',
      serviceName: { en: 'Senior Balance & Gait Training', mr: 'ज्येष्ठ नागरिक चाल व तोल प्रशिक्षण', hi: 'वरिष्ठ संतुलन व चाल प्रशिक्षण' },
      unitLabel: { en: 'Per Session', mr: 'प्रति सत्र', hi: 'प्रति सत्र' },
      whatsIncluded: { en: 'Parallel bar walking & fall safety', mr: 'पॅरेलल बार चालण्याचा सराव', hi: 'पैरेलल बार व फॉल प्रिवेंशन अभ्यास' },
      approvedPriceInr: 600,
    },
    {
      id: 'phys-neuro',
      serviceName: { en: 'Stroke & Neuro Mobility Support', mr: 'पक्षाघात व न्यूरो पुनर्वसन सत्र', hi: 'स्ट्रोक व न्यूरो मोबिलिटी सहायता' },
      unitLabel: { en: 'Per Session', mr: 'प्रति सत्र', hi: 'प्रति सत्र' },
      whatsIncluded: { en: 'Specialized neuro-rehab session', mr: 'विशेष न्यूरो-फिजिओथेरपी सराव', hi: 'विशेष न्यूरो-रिहैब फिजियोथेरेपी' },
      approvedPriceInr: 800,
    },
    {
      id: 'phys-home',
      serviceName: { en: 'Ergonomic & Home Exercise Plan', mr: 'घरगुती व्यायाम व एर्गोनोमिक सल्ला', hi: 'होम एक्सरसाइज व पोस्चर प्लान' },
      unitLabel: { en: 'Per Assessment', mr: 'प्रति मूल्यांकन', hi: 'प्रति मूल्यांकन' },
      whatsIncluded: { en: 'Posture evaluation & written chart', mr: 'मुद्रा तपासणी व घरचा व्यायाम चार्ट', hi: 'पोस्चर मूल्यांकन व एक्सरसाइज चार्ट' },
      approvedPriceInr: 550,
    },
  ],
  gastroenterology: [
    {
      id: 'gastro-gerd',
      serviceName: { en: 'Acid Reflux, GERD & Ulcer Care', mr: 'आम्लपित्त (GERD) व जठर तक्रार सल्ला', hi: 'एसिड रिफ्लक्स, GERD व अल्सर जांच' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Specialist consultation & diet plan', mr: 'पचनतज्ज्ञ तपासणी व आहार सल्ला', hi: 'विशेषज्ञ परामर्श व आहार सलाह' },
      approvedPriceInr: 850,
    },
    {
      id: 'gastro-ibs',
      serviceName: { en: 'IBS & Chronic Bloating Assessment', mr: 'पोट फुगणे व IBS निदान सल्ला', hi: 'आईबीएस व पुरानी सूजन परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Bowel symptom evaluation + therapy', mr: 'पचनलक्षणे तपासणी व उपचार', hi: 'पाचन लक्षण आकलन व चिकित्सा' },
      approvedPriceInr: 850,
    },
    {
      id: 'gastro-liver',
      serviceName: { en: 'Fatty Liver & Hepatitis Follow-up', mr: 'फॅटी लिव्हर व यकृत तपासणी', hi: 'फैटी लिवर व हेपेटाइटिस फॉलो-अप' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'LFT, Fibro/USG report review', mr: 'LFT व सोनोग्राफी अहवाल समीक्षा', hi: 'LFT व अल्ट्रासाउंड रिपोर्ट समीक्षा' },
      approvedPriceInr: 900,
    },
    {
      id: 'gastro-endo',
      serviceName: { en: 'Diagnostic Upper GI Endoscopy', mr: 'डायग्नोस्टिक एंडोस्कोपी तपासणी', hi: 'डायग्नोस्टिक अपर जीआई एंडोस्कोपी' },
      unitLabel: { en: 'Per Procedure', mr: 'प्रति प्रक्रिया', hi: 'प्रति प्रक्रिया' },
      whatsIncluded: { en: 'Endoscopic suite & clinician report', mr: 'एंडोस्कोपी प्रक्रिया व अहवाल', hi: 'एंडोस्कोपी प्रक्रिया व रिपोर्ट' },
      approvedPriceInr: 3200,
    },
    {
      id: 'gastro-pain',
      serviceName: { en: 'Abdominal Pain Clinical Review', mr: 'पोटदुखी व भूक मंदावणे तपासणी', hi: 'पेट दर्द व भूख कमी मूल्यांकन' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Targeted diagnostic workup plan', mr: 'लक्षणे तपासून योग्य तपासण्या', hi: 'लक्षण जांच व डायग्नोस्टिक सलाह' },
      approvedPriceInr: 850,
    },
    {
      id: 'gastro-diet',
      serviceName: { en: 'Digestive Nutrition Counseling', mr: 'पचन पोषण व आहार मार्गदर्शन', hi: 'पाचन पोषण व हाइड्रेशन परामर्श' },
      unitLabel: { en: 'Per Session', mr: 'प्रति सत्र', hi: 'प्रति सत्र' },
      whatsIncluded: { en: 'Personalized gut-health meal guide', mr: 'पचनास पूरक आहार वेळापत्रक', hi: 'व्यक्तिगत पाचन आहार चार्ट' },
      approvedPriceInr: 650,
    },
  ],
  'emergency-medicine': [
    {
      id: 'er-triage',
      serviceName: { en: '24/7 Emergency Triage & Stabilization', mr: '२४ तास आपत्कालीन तपासणी व स्थिरता', hi: '24/7 आपातकालीन ट्राइएज व स्थिरीकरण' },
      unitLabel: { en: 'Per Emergency Visit', mr: 'प्रति आपत्कालीन भेट', hi: 'प्रति आपात विजिट' },
      whatsIncluded: { en: 'Immediate physician exam & vitals', mr: 'तात्काळ डॉक्टर व जीवनरक्षक तपासणी', hi: 'तत्काल डॉक्टर जांच व वाइटल्स' },
      approvedPriceInr: 750,
    },
    {
      id: 'er-cardiac',
      serviceName: { en: 'Acute Chest / Breathing Triage + ECG', mr: 'छाती दुखणे / श्वास अडकणे तातडीची सेवा', hi: 'तीव्र सीने/सांस आपात जांच + ECG' },
      unitLabel: { en: 'Per Triage Case', mr: 'प्रति केस', hi: 'प्रति केस' },
      whatsIncluded: { en: 'Rapid bedside ECG + O2 monitoring', mr: 'तातडीचे ईसीजी व ऑक्सिजन देखरेख', hi: 'त्वरित बेडसाइड ईसीजी व ऑक्सीजन' },
      approvedPriceInr: 1200,
    },
    {
      id: 'er-wound',
      serviceName: { en: 'Trauma Wound Dressing & Suturing', mr: 'जखम स्वच्छता, ड्रेसिंग व टाके', hi: 'ट्रॉमा घाव ड्रेसिंग व टांके प्रक्रिया' },
      unitLabel: { en: 'Per Procedure', mr: 'प्रति प्रक्रिया', hi: 'प्रति प्रक्रिया' },
      whatsIncluded: { en: 'Sterile suturing/dressing (kits extra)', mr: 'जखम प्रक्रिया (साहित्य स्वतंत्र)', hi: 'स्टराइल ड्रेसिंग/टांके (सामग्री अलग)' },
      approvedPriceInr: 1500,
    },
    {
      id: 'er-iv',
      serviceName: { en: 'Acute Dehydration / High-Fever Day Bay', mr: 'अति ताप व सलाईन आपत्कालीन बेड', hi: 'तेज बुखार व IV फ्लूइड आपात बेड' },
      unitLabel: { en: 'Up to 4 Hrs Observation', mr: '४ तास निरीक्षण', hi: '4 घंटे तक निगरानी' },
      whatsIncluded: { en: 'Emergency bay bed + nursing monitoring', mr: 'बेड, नर्सिंग व सतत तपासणी', hi: 'आपात बेड व नर्सिंग निगरानी' },
      approvedPriceInr: 1600,
    },
    {
      id: 'er-splint',
      serviceName: { en: 'Urgent Fracture Splint & Immobilization', mr: 'तातडीची हाड स्थिरता व स्प्लिंट', hi: 'आपात फ्रैक्चर स्प्लिंट व स्थिरीकरण' },
      unitLabel: { en: 'Per Splint', mr: 'प्रति प्रक्रिया', hi: 'प्रति प्रक्रिया' },
      whatsIncluded: { en: 'Urgent splint + ortho/X-ray coordination', mr: 'स्प्लिंट व एक्स-रे समन्वय', hi: 'स्प्लिंट व ऑर्थो/एक्स-रे समन्वय' },
      approvedPriceInr: 1400,
    },
    {
      id: 'er-admit',
      serviceName: { en: 'Emergency Escalation & Ambulance Support', mr: 'तातडीची भरती व रुग्णवाहिका समन्वय', hi: 'आपात भर्ती व एम्बुलेंस समन्वय' },
      unitLabel: { en: 'Per Call / Transfer', mr: 'प्रति सेवा', hi: 'प्रति सेवा' },
      whatsIncluded: { en: 'Priority ICU/ward or local transfer prep', mr: 'तातडीची ICU किंवा वॉर्ड व्यवस्था', hi: 'प्राथमिक ICU/वार्ड स्थानांतरण तैयारी' },
      approvedPriceInr: 1500,
    },
  ],
  oncology: [
    {
      id: 'onc-screen',
      serviceName: { en: 'Preventive Cancer Screening Check', mr: 'प्रतिबंधात्मक कर्करोग तपासणी', hi: 'निवारक कैंसर स्क्रीनिंग परामर्श' },
      unitLabel: { en: 'Per Consultation', mr: 'प्रति तपासणी', hi: 'प्रति परामर्श' },
      whatsIncluded: { en: 'Clinical breast/oral/cervical risk check', mr: 'जोखीम व प्रारंभिक लक्षण तपासणी', hi: 'जोखिम आकलन व स्क्रीनिंग जांच' },
      approvedPriceInr: 1000,
    },
    {
      id: 'onc-biopsy',
      serviceName: { en: 'Biopsy & Staging Coordination Review', mr: 'बायोप्सी व स्टेजिंग अहवाल सल्ला', hi: 'बायोप्सी व स्टेजिंग समन्वय समीक्षा' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Pathology & PET/CT staging discussion', mr: 'पॅथॉलॉजी व स्कॅन अहवाल चर्चा', hi: 'पैथोलॉजी व स्कैन स्टेजिंग चर्चा' },
      approvedPriceInr: 1200,
    },
    {
      id: 'onc-second',
      serviceName: { en: 'Multidisciplinary Second Opinion', mr: 'दुसरा तज्ज्ञ सल्ला (Second Opinion)', hi: 'मल्टी-डिसिप्लिनरी द्वितीय राय' },
      unitLabel: { en: 'Per Case Review', mr: 'प्रति केस समीक्षा', hi: 'प्रति केस समीक्षा' },
      whatsIncluded: { en: 'Detailed medical file & treatment review', mr: 'संपूर्ण जुने अहवाल व उपचार चर्चा', hi: 'पिछली रिपोर्ट व उपचार विकल्प समीक्षा' },
      approvedPriceInr: 1500,
    },
    {
      id: 'onc-daycare',
      serviceName: { en: 'Day-Care Oncology Bay Session', mr: 'डे-केअर कर्करोग कक्ष सेवा', hi: 'डे-केयर ऑन्कोलॉजी बे सत्र' },
      unitLabel: { en: 'Per Sitting (Drugs Extra)', mr: 'प्रति सत्र (औषधे स्वतंत्र)', hi: 'प्रति सिटिंग (दवा अलग)' },
      whatsIncluded: { en: 'Monitored day-care chair & nurse support', mr: 'नर्सिंग देखरेखीसह डे-केअर सुविधा', hi: 'निगरानी में डे-केयर बे व नर्सिंग' },
      approvedPriceInr: 2500,
    },
    {
      id: 'onc-palliative',
      serviceName: { en: 'Supportive Pain & Nutrition Counseling', mr: 'सहाय्यक वेदना व पोषण सल्ला', hi: 'सहायक दर्द व पोषण परामर्श' },
      unitLabel: { en: 'Per Session', mr: 'प्रति सत्र', hi: 'प्रति सत्र' },
      whatsIncluded: { en: 'Symptom relief & oncology diet support', mr: 'आरामदायक काळजी व आहार मार्गदर्शन', hi: 'लक्षण नियंत्रण व पोषण सलाह' },
      approvedPriceInr: 900,
    },
  ],
  'nephrology-urology': [
    {
      id: 'neph-ckd',
      serviceName: { en: 'Chronic Kidney Health OPD Review', mr: 'मूत्रपिंड आजार व काळजी तपासणी', hi: 'क्रोनिक किडनी स्वास्थ्य ओपीडी' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Renal panel review & kidney-safe diet', mr: 'किडनी अहवाल समीक्षा व आहार सल्ला', hi: 'रिनल रिपोर्ट समीक्षा व आहार सल्ला' },
      approvedPriceInr: 900,
    },
    {
      id: 'neph-htn',
      serviceName: { en: 'Electrolyte & Renal Hypertension Care', mr: 'रक्तदाब व क्षार संतुलन तपासणी', hi: 'इलेक्ट्रोलाइट व रिनल उच्च रक्तचाप' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Sodium/potassium & medication plan', mr: 'सोडियम-पोटॅशियम व औषध सल्ला', hi: 'इलेक्ट्रोलाइट समीक्षा व दवा योजना' },
      approvedPriceInr: 900,
    },
    {
      id: 'neph-stone',
      serviceName: { en: 'Kidney Stone Assessment & Planning', mr: 'मूतखडा (Kidney Stone) तपासणी', hi: 'किडनी स्टोन मूल्यांकन व परामर्श' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'USG/KUB film evaluation + options', mr: 'सोनोग्राफी/KUB अहवाल तपासणी', hi: 'अल्ट्रासाउंड समीक्षा व उपचार विकल्प' },
      approvedPriceInr: 950,
    },
    {
      id: 'neph-uti',
      serviceName: { en: 'Prostate & Urinary Tract Consultation', mr: 'प्रोस्टेट व मूत्रमार्ग संसर्ग सल्ला', hi: 'प्रोस्टेट व मूत्र मार्ग संक्रमण जांच' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Urologist evaluation & urine review', mr: 'तज्ज्ञ तपासणी व उपचार योजना', hi: 'यूरोलॉजिस्ट जांच व दवा सलाह' },
      approvedPriceInr: 900,
    },
    {
      id: 'neph-dialysis',
      serviceName: { en: 'Dialysis Unit Support Session', mr: 'डायलिसिस कक्ष सेवा सत्र', hi: 'डायलिसिस यूनिट सपोर्ट सत्र' },
      unitLabel: { en: 'Per Session (Kit Extra)', mr: 'प्रति सत्र (साहित्य स्वतंत्र)', hi: 'प्रति सत्र (किट अलग)' },
      whatsIncluded: { en: 'Supervised hemodialysis bed monitoring', mr: 'तज्ज्ञ नर्सिंगसह डायलिसिस सेवा', hi: 'निगरानी में डायलिसिस बेड व देखभाल' },
      approvedPriceInr: 2200,
    },
  ],
  pulmonology: [
    {
      id: 'pulm-asthma',
      serviceName: { en: 'Asthma & Inhaler Management OPD', mr: 'दमा तपासणी व इनहेलर मार्गदर्शन', hi: 'अस्थमा प्रबंधन व इन्हेलर सलाह' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Chest auscultation & inhaler technique check', mr: 'फुफ्फुस तपासणी व इनहेलर प्रशिक्षण', hi: 'चेस्ट जांच व इन्हेलर तकनीक सीख' },
      approvedPriceInr: 800,
    },
    {
      id: 'pulm-copd',
      serviceName: { en: 'COPD & Chronic Bronchitis Care', mr: 'COPD व जुनाट श्वसनविकार उपचार', hi: 'सीओपीडी व क्रोनिक ब्रोंकाइटिस देखभाल' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Oxygen saturation & exacerbation plan', mr: 'ऑक्सिजन तपासणी व दीर्घकालीन सल्ला', hi: 'ऑक्सीजन स्तर व दीर्घकालिक योजना' },
      approvedPriceInr: 850,
    },
    {
      id: 'pulm-pft',
      serviceName: { en: 'Spirometry / Lung Function Testing', mr: 'स्पायरोमेट्री (फुफ्फुस क्षमता चाचणी)', hi: 'स्पाइरोमेट्री / फेफड़े की कार्यक्षमता जांच' },
      unitLabel: { en: 'Per Test', mr: 'प्रति चाचणी', hi: 'प्रति जांच' },
      whatsIncluded: { en: 'Pre/post bronchodilator spirometry graph', mr: 'श्वास क्षमता मोजमाप व ग्राफ अहवाल', hi: 'श्वसन प्रवाह ग्राफ व विशेषज्ञ रिपोर्ट' },
      approvedPriceInr: 1100,
    },
    {
      id: 'pulm-cough',
      serviceName: { en: 'Persistent Cough & Allergy Workup', mr: 'दीर्घकालीन खोकला व ॲलर्जी तपासणी', hi: 'पुरानी खांसी व एलर्जी मूल्यांकन' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Chest clinical review & trigger check', mr: 'छाती तपासणी व ॲलर्जी सल्ला', hi: 'छाती जांच व एलर्जी निदान' },
      approvedPriceInr: 800,
    },
    {
      id: 'pulm-post',
      serviceName: { en: 'Post-Infection Lung Recovery', mr: 'संसर्गानंतर फुफ्फुस सुधारणा फॉलो-अप', hi: 'संक्रमण के बाद फेफड़े रिकवरी फॉलो-अप' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'SpO2, breathing recovery & rehab', mr: 'ऑक्सिजन व श्वसन व्यायाम मार्गदर्शन', hi: 'SpO2 जांच व ब्रीदिंग एक्सरसाइज' },
      approvedPriceInr: 750,
    },
  ],
  ophthalmology: [
    {
      id: 'oph-slit',
      serviceName: { en: 'Slit-Lamp & Retina Eye Exam', mr: 'स्लिट-लॅम्प व नेत्रपडदा तपासणी', hi: 'स्लिट-लैंप व रेटिना नेत्र परीक्षण' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Anterior segment & fundus vision exam', mr: 'डोळ्यांच्या पुढील व मागील भागाची तपासणी', hi: 'आंख और रेटिना की संपूर्ण जांच' },
      approvedPriceInr: 700,
    },
    {
      id: 'oph-cat',
      serviceName: { en: 'Cataract Assessment & Counseling', mr: 'मोतीबिंदू मूल्यांकन व सल्ला', hi: 'मोतियाबिंद आकलन व परामर्श' },
      unitLabel: { en: 'Per Consultation', mr: 'प्रति सल्ला', hi: 'प्रति परामर्श' },
      whatsIncluded: { en: 'Lens grading & lens-option discussion', mr: 'मोतीबिंदू तपासणी व शस्त्रक्रिया सल्ला', hi: 'लेंस जांच व सर्जरी विकल्प चर्चा' },
      approvedPriceInr: 750,
    },
    {
      id: 'oph-glauc',
      serviceName: { en: 'Eye Pressure & Glaucoma Check', mr: 'डोळ्यांचा दाब व काचबिंदू तपासणी', hi: 'आंख का दबाव व ग्लूकोमा स्क्रीनिंग' },
      unitLabel: { en: 'Per Screening', mr: 'प्रति तपासणी', hi: 'प्रति जांच' },
      whatsIncluded: { en: 'Tonometry pressure & optic disc check', mr: 'डोळ्यांचा दाब व ऑप्टिक नर्व्ह तपासणी', hi: 'टोनोमेट्री दबाव व ऑप्टिक डिस्क जांच' },
      approvedPriceInr: 850,
    },
    {
      id: 'oph-diab',
      serviceName: { en: 'Diabetic & BP Retinal Checkup', mr: 'मधुमेह व बीपी नेत्रपडदा तपासणी', hi: 'मधुमेह व बीपी रेटिना जांच' },
      unitLabel: { en: 'Per Exam (With Drops)', mr: 'प्रति तपासणी', hi: 'प्रति जांच' },
      whatsIncluded: { en: 'Dilated retinal screening for diabetes', mr: 'मधुमेहामुळे होणारा डोळ्यांचा तपासणी सल्ला', hi: 'डायबिटिक रेटिनोपैथी स्क्रीनिंग' },
      approvedPriceInr: 900,
    },
    {
      id: 'oph-dry',
      serviceName: { en: 'Vision Refraction & Dry-Eye Care', mr: 'चष्म्याचा नंबर व कोरड्या डोळ्यांचा उपचार', hi: 'चश्मा नंबर व ड्राई-आई देखभाल' },
      unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' },
      whatsIncluded: { en: 'Computerized refraction + tear check', mr: 'संगणकीकृत नंबर व अश्रू तपासणी', hi: 'कंप्यूटराइज्ड विज़न व ड्राई-आई जांच' },
      approvedPriceInr: 600,
    },
  ],
  'critical-care-icu': [
    {
      id: 'icu-tele',
      serviceName: { en: '24/7 ICU Bed & Multipara Telemetry', mr: '२४ तास ICU बेड व मॉनिटर देखरेख', hi: '24/7 आईसीयू बेड व टेलीमेट्री निगरानी' },
      unitLabel: { en: 'Per 24 Hours', mr: 'प्रति २४ तास', hi: 'प्रति 24 घंटे' },
      whatsIncluded: { en: 'ICU bed, ECG/SpO2 telemetry & nurse ratio', mr: 'ICU बेड, सतत मॉनिटर व विशेष नर्सिंग', hi: 'आईसीयू बेड, मॉनिटर व 1:1/1:2 नर्सिंग' },
      approvedPriceInr: 6500,
    },
    {
      id: 'icu-post',
      serviceName: { en: 'Post-Surgical HDU Stabilization', mr: 'शस्त्रक्रियेनंतरचे अतिदक्षता कक्ष (HDU)', hi: 'सर्जरी-उपरांत HDU स्थिरीकरण देखभाल' },
      unitLabel: { en: 'Per 24 Hours', mr: 'प्रति २४ तास', hi: 'प्रति 24 घंटे' },
      whatsIncluded: { en: 'High-dependency recovery bed + monitoring', mr: 'शस्त्रक्रियेनंतरची २४ तास देखरेख', hi: 'हाई-डिपेंडेंसी रिकवरी व निगरानी' },
      approvedPriceInr: 4800,
    },
    {
      id: 'icu-sepsis',
      serviceName: { en: 'Critical Infection & Support Round', mr: 'तीव्र संसर्ग व अतिदक्षता तज्ज्ञ राऊंड', hi: 'गंभीर संक्रमण व विशेषज्ञ ICU राउंड' },
      unitLabel: { en: 'Per Specialist Day', mr: 'प्रति दिन', hi: 'प्रतिदिन' },
      whatsIncluded: { en: 'Daily intensivist assessment (drugs extra)', mr: 'अतिदक्षता तज्ज्ञ दैनिक तपासणी', hi: 'दैनिक इंटेंसिविस्ट समीक्षा (दवा अलग)' },
      approvedPriceInr: 1200,
    },
    {
      id: 'icu-family',
      serviceName: { en: 'Daily Critical Care Briefing & Plan', mr: 'कुटुंब समुपदेशन व दैनंदिन अद्यतन', hi: 'दैनिक परिवार परामर्श व अपडेट' },
      unitLabel: { en: 'Included With ICU Stay', mr: 'ICU निवासात समाविष्ट', hi: 'ICU भर्ती में शामिल' },
      whatsIncluded: { en: 'Scheduled 11 AM & 5:30 PM doctor update', mr: 'सकाळी व संध्याकाळी डॉक्टरांशी संवाद', hi: 'निर्धारित सुबह/शाम डॉक्टर ब्रीफिंग' },
      approvedPriceInr: 0,
    },
  ],
  'radiology-diagnostics': [
    {
      id: 'rad-mri',
      serviceName: { en: 'Wide-Bore MRI Scan Coordination', mr: 'वाइड-बोर एमआरआय (MRI) स्कॅन', hi: 'वाइड-बोर एमआरआई (MRI) स्कैन' },
      unitLabel: { en: 'Per Single-Region Scan', mr: 'प्रति स्कॅन', hi: 'प्रति स्कैन' },
      whatsIncluded: { en: 'Plain MRI scan & radiologist report', mr: 'MRI स्कॅन व रेडिओलॉजिस्ट अहवाल', hi: 'प्लेन एमआरआई व रेडियोलॉजिस्ट रिपोर्ट' },
      approvedPriceInr: 5500,
    },
    {
      id: 'rad-usg',
      serviceName: { en: 'Abdominal, Pelvic & Doppler USG', mr: 'सोनोग्राफी (USG) व कलर डॉप्लर', hi: 'अल्ट्रासाउंड (USG) व कलर डॉप्लर' },
      unitLabel: { en: 'Per Scan', mr: 'प्रति स्कॅन', hi: 'प्रति स्कैन' },
      whatsIncluded: { en: 'High-resolution ultrasound + report', mr: 'सोनोग्राफी तपासणी व अहवाल', hi: 'अल्ट्रासाउंड जांच व रिपोर्ट' },
      approvedPriceInr: 1400,
    },
    {
      id: 'rad-xray',
      serviceName: { en: 'Digital Chest & Orthopedic X-Ray', mr: 'डिजिटल छाती व हाडांचा एक्स-रे', hi: 'डिजिटल चेस्ट व ऑर्थो एक्स-रे' },
      unitLabel: { en: 'Per View', mr: 'प्रति व्ह्यू', hi: 'प्रति व्यू' },
      whatsIncluded: { en: 'Digital exposure + radiologist film', mr: 'डिजिटल एक्स-रे फिल्म व अहवाल', hi: 'डिजिटल फिल्म व रिपोर्ट' },
      approvedPriceInr: 500,
    },
    {
      id: 'rad-blood',
      serviceName: { en: 'Blood, Thyroid, Lipid & LFT Panel', mr: 'रक्त, थायरॉईड, लिपिड व LFT पॅनेल', hi: 'रक्त, थायराइड, लिपिड व लिवर पैनल' },
      unitLabel: { en: 'Per Combined Panel', mr: 'प्रति पॅनेल', hi: 'प्रति पैनल' },
      whatsIncluded: { en: 'Sample collection + pathology report', mr: 'रक्त संकलन व प्रयोगशाळा अहवाल', hi: 'सैंपल कलेक्शन व पैथोलॉजी रिपोर्ट' },
      approvedPriceInr: 1200,
    },
  ],
}

export function getDepartmentTariffs(slug: string): DepartmentFeeHead[] {
  return departmentTariffsMap[slug] ?? []
}
