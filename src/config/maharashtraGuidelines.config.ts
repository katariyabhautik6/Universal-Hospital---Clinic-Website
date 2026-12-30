import type {
  HospitalCertificateItem,
  InternalComplianceRecord,
  LegalInstrumentItem,
  LocalizedText,
  PatientRightItem,
  TariffCategory,
  TariffScheduleItem,
} from '@/types/hospital.types'

/**
 * Verified Maharashtra Hospital Guidelines, Patient Rights Charter,
 * Statutory Licensing Schema, Price Transparency Categories, Records,
 * Privacy, Safety, Emergency, and Grievance Content (English / Marathi / Hindi).
 *
 * IMPORTANT: Replace all "Pending hospital verification" / placeholder fields
 * with verified documents, registration numbers, and approved rates prior to launch.
 */

export const maharashtraLegalInstruments: LegalInstrumentItem[] = [
  {
    id: 'mnhra-1949-2021',
    title: {
      en: 'Maharashtra Nursing Homes Registration Act, 1949 & Amendment Rules, 2021',
      mr: 'महाराष्ट्र नर्सिंग होम्स नोंदणी अधिनियम, १९४९ व सुधारित नियम, २०२१',
      hi: 'महाराष्ट्र नर्सिंग होम्स पंजीकरण अधिनियम, 1949 और संशोधन नियम, 2021',
    },
    authority: {
      en: 'Public Health Department, Government of Maharashtra',
      mr: 'सार्वजनिक आरोग्य विभाग, महाराष्ट्र शासन',
      hi: 'सार्वजनिक स्वास्थ्य विभाग, महाराष्ट्र सरकार',
    },
    notificationDate: {
      en: 'Notified 14 January 2021 (Extraordinary Gazette Part IV-B)',
      mr: 'अधिसूचना १४ जानेवारी २०२१ (राजपत्र भाग चार-ब)',
      hi: 'अधिसूचना 14 जनवरी 2021 (असाधारण राजपत्र भाग IV-B)',
    },
    status: 'active',
    statusLabel: {
      en: 'Active Law in Force',
      mr: 'लागू असलेला कायदा',
      hi: 'वर्तमान में लागू कानून',
    },
    applicability: {
      en: 'Applies to registered nursing homes and private hospitals in Maharashtra.',
      mr: 'महाराष्ट्रातील नोंदणीकृत नर्सिंग होम्स आणि खाजगी रुग्णालयांना लागू.',
      hi: 'महाराष्ट्र के पंजीकृत नर्सिंग होम्स और निजी अस्पतालों पर लागू।',
    },
    summary: {
      en: 'Requires valid local authority registration, prominent Schedule-III rate display in Marathi and English, display of the Charter of Patients’ Rights, a reception complaint register, and timely indoor medical record/discharge card access.',
      mr: 'वैध स्थानिक प्राधिकरण नोंदणी, मराठी व इंग्रजीत दरपत्रकाचे (Schedule-III) प्रदर्शन, रुग्ण हक्क सनदेचे प्रदर्शन, स्वागत कक्षात तक्रार नोंदवही आणि वैद्यकीय कागदपत्रे व डिस्चार्ज कार्ड देणे बंधनकारक करते.',
      hi: 'वैध स्थानीय प्राधिकरण पंजीकरण, मराठी और अंग्रेजी में दर सूची (Schedule-III) का प्रदर्शन, रोगी अधिकार चार्टर, रिसेप्शन पर शिकायत रजिस्टर और समय पर मेडिकल रिकॉर्ड व डिस्चार्ज कार्ड अनिवार्य करता है।',
    },
    sourceReference: 'Maharashtra Government Gazette (14 Jan 2021) · Public Health Department',
  },
  {
    id: 'mceb-2026',
    title: {
      en: 'Maharashtra Clinical Establishments (Registration and Regulation) Bill, 2026',
      mr: 'महाराष्ट्र क्लिनिकल एस्टॅब्लिशमेंट्स (नोंदणी व नियमन) विधेयक, २०२६',
      hi: 'महाराष्ट्र क्लिनिकल एस्टैब्लिशमेंट्स (पंजीकरण एवं विनियमन) विधेयक, 2026',
    },
    authority: {
      en: 'Maharashtra State Legislature & Public Health Department',
      mr: 'महाराष्ट्र राज्य विधानमंडळ आणि सार्वजनिक आरोग्य विभाग',
      hi: 'महाराष्ट्र राज्य विधानमंडल और सार्वजनिक स्वास्थ्य विभाग',
    },
    notificationDate: {
      en: 'Passed by Legislature 16–18 December 2026 · Gazette Commencement Awaited',
      mr: 'विधिमंडळात १६–१८ डिसेंबर २०२६ रोजी मंजूर · राजपत्र अंमलबजावणी अधिसूचना प्रलंबित',
      hi: 'विधानमंडल में 16–18 दिसंबर 2026 को पारित · राजपत्र अधिसूचना प्रतीक्षित',
    },
    status: 'passed-awaiting-notification',
    statusLabel: {
      en: 'Passed Bill — Awaiting Commencement Notification',
      mr: 'मंजूर विधेयक — अंमलबजावणी अधिसूचना प्रलंबित',
      hi: 'पारित विधेयक — लागू होने की अधिसूचना प्रतीक्षित',
    },
    applicability: {
      en: 'Not yet operational as an enforceable requirement until State Gazette commencement notification and subordinate rules are published.',
      mr: 'राज्य शासनाची अंमलबजावणी अधिसूचना व नियम प्रसिद्ध होईपर्यंत अद्याप कायदेशीररीत्या लागू झालेले नाही.',
      hi: 'जब तक राज्य सरकार द्वारा राजपत्र में प्रारंभ तिथि और नियम अधिसूचित नहीं होते, तब तक यह सक्रिय रूप से लागू नहीं है।',
    },
    summary: {
      en: 'Designed to replace the 1949 Act across recognized systems of medicine, mandating multilingual online/public tariff publication and itemized billing once notified into force.',
      mr: 'अंमलबजावणीनंतर सर्व मान्यताप्राप्त चिकित्सा पद्धतींसाठी लागू होऊन बहुभाषिक ऑनलाइन/प्रत्यक्ष दरपत्रक व तपशीलवार बिलिंग अनिवार्य करेल.',
      hi: 'लागू होने के बाद यह मान्यता प्राप्त चिकित्सा प्रणालियों पर लागू होगा और बहुभाषी दर प्रकाशन व विस्तृत बिलिंग को अनिवार्य करेगा।',
    },
    sourceReference: 'Maharashtra Legislature Winter Session (Dec 2026) · Awaiting Gazette Date',
  },
  {
    id: 'bmw-mpcb-2016',
    title: {
      en: 'Bio-Medical Waste Management Rules, 2016 & MPCB Combined Consent',
      mr: 'जैव-वैद्यकीय कचरा व्यवस्थापन नियम, २०१६ व MPCB संमती',
      hi: 'बायो-मेडिकल अपशिष्ट प्रबंधन नियम, 2016 और MPCB सहमति',
    },
    authority: {
      en: 'MoEFCC (Central) & Maharashtra Pollution Control Board (MPCB)',
      mr: 'केंद्रीय पर्यावरण मंत्रालय आणि महाराष्ट्र प्रदूषण नियंत्रण मंडळ (MPCB)',
      hi: 'केंद्रीय पर्यावरण मंत्रालय और महाराष्ट्र प्रदूषण नियंत्रण बोर्ड (MPCB)',
    },
    notificationDate: {
      en: 'Rules 2016 (as amended) · Water Act 1974 & Air Act 1981',
      mr: 'नियम २०१६ (सुधारित) · जल अधिनियम १९७४ व वायू अधिनियम १९८१',
      hi: 'नियम 2016 (संशोधित) · जल अधिनियम 1974 और वायु अधिनियम 1981',
    },
    status: 'active',
    statusLabel: {
      en: 'Active Statutory Mandate',
      mr: 'सक्रिय वैधानिक नियम',
      hi: 'सक्रिय वैधानिक नियम',
    },
    applicability: {
      en: 'Applies to all healthcare facilities generating, storing, or disposing of biomedical waste in Maharashtra.',
      mr: 'महाराष्ट्रातील जैव-वैद्यकीय कचरा निर्माण करणाऱ्या सर्व आरोग्य संस्थांना लागू.',
      hi: 'महाराष्ट्र में बायो-मेडिकल अपशिष्ट उत्पन्न करने वाले सभी अस्पतालों और क्लीनिकों पर लागू।',
    },
    summary: {
      en: 'Requires MPCB authorization, strict 4-color waste segregation (Yellow, Red, White, Blue), daily logs, and an active tie-up with an MPCB-authorized treatment facility (CBMWTDF).',
      mr: 'MPCB परवानगी, चार रंगांचे कचरा वर्गीकरण (पिवळा, लाल, पांढरा, निळा), दैनंदिन नोंदी आणि अधिकृत विल्हेवाट केंद्राशी करार आवश्यक आहे.',
      hi: 'MPCB प्राधिकरण, 4 रंगों में कचरा पृथक्करण (पीला, लाल, सफेद, नीला), दैनिक रिकॉर्ड और अधिकृत निपटान केंद्र (CBMWTDF) से अनुबंध आवश्यक है।',
    },
    sourceReference: 'mpcb.gov.in · Bio-Medical Waste Management Rules, 2016',
  },
  {
    id: 'fire-safety-2006',
    title: {
      en: 'Maharashtra Fire Prevention & Life Safety Measures Act, 2006',
      mr: 'महाराष्ट्र अग्निसुरक्षा व जीवित संरक्षण उपाय अधिनियम, २००६',
      hi: 'महाराष्ट्र अग्निशमन एवं जीवन सुरक्षा उपाय अधिनियम, 2006',
    },
    authority: {
      en: 'Local Municipal Corporation Fire Department / Urban Fire Authority',
      mr: 'स्थानिक महानगरपालिका अग्निशमन विभाग',
      hi: 'स्थानीय नगर निगम अग्निशमन विभाग',
    },
    notificationDate: {
      en: 'In Force · Half-Yearly Form A/B & Periodic NOC Renewal',
      mr: 'लागू · सहामाही फॉर्म अ/ब आणि नियमित अग्निसुरक्षा ना-हरकत प्रमाणपत्र',
      hi: 'लागू · अर्धवार्षिक फॉर्म A/B और आवधिक फायर NOC नवीनीकरण',
    },
    status: 'active',
    statusLabel: {
      en: 'Active Statutory Mandate',
      mr: 'सक्रिय वैधानिक नियम',
      hi: 'सक्रिय वैधानिक नियम',
    },
    applicability: {
      en: 'Mandatory across all inpatient hospitals and clinical buildings.',
      mr: 'सर्व आंतररुग्ण (IPD) रुग्णालये आणि वैद्यकीय इमारतींसाठी अनिवार्य.',
      hi: 'सभी इनपेशेंट अस्पतालों और क्लिनिकल भवनों के लिए अनिवार्य।',
    },
    summary: {
      en: 'Mandates valid Fire NOC, functional hydrants/detectors/extinguishers, unobstructed fire exits, evacuation signage, and licensed-agency safety audits.',
      mr: 'वैध फायर NOC, कार्यक्षम अग्निशमन यंत्रणा, मोकळे आपत्कालीन मार्ग, दिशादर्शक फलक आणि नियमित तपासणी प्रमाणपत्र आवश्यक आहे.',
      hi: 'वैध फायर NOC, कार्यशील अग्निशमन उपकरण, अबाधित आपातकालीन निकास मार्ग और नियमित सुरक्षा ऑडिट अनिवार्य है।',
    },
    sourceReference: 'Maharashtra Fire Prevention and Life Safety Measures Act, 2006',
  },
  {
    id: 'conditional-clinical-clearances',
    title: {
      en: 'PCPNDT (1994), AERB Radiation Safety, MTP (1971/2021) & MMC Doctor Registration',
      mr: 'PCPNDT (१९९४), AERB किरणोत्सर्ग सुरक्षा, MTP आणि MMC डॉक्टर नोंदणी',
      hi: 'PCPNDT (1994), AERB विकिरण सुरक्षा, MTP और MMC डॉक्टर पंजीकरण',
    },
    authority: {
      en: 'District Appropriate Authority, AERB (eLORA), Civil Surgeon & MMC/NMC',
      mr: 'जिल्हा समुचित प्राधिकारी, AERB, जिल्हा शल्यचिकित्सक व MMC/NMC',
      hi: 'जिला उपयुक्त प्राधिकारी, AERB, सिविल सर्जन और MMC/NMC',
    },
    notificationDate: {
      en: 'Active Service-Specific Statutes',
      mr: 'सेवेनुसार लागू असलेले सक्रिय कायदे',
      hi: 'सेवा-आधारित सक्रिय वैधानिक नियम',
    },
    status: 'conditional',
    statusLabel: {
      en: 'Conditional / Mandatory by Service',
      mr: 'सेवेनुसार लागू / अनिवार्य',
      hi: 'सेवा के अनुसार लागू / अनिवार्य',
    },
    applicability: {
      en: 'MMC/NMC registration applies to every practicing doctor; PCPNDT (ultrasound), AERB (X-ray/CT), and MTP apply only when those services are operated.',
      mr: 'सर्व डॉक्टरांसाठी MMC/NMC नोंदणी अनिवार्य; सोनोग्राफीसाठी PCPNDT, एक्स-रे/CT साठी AERB आणि गर्भपातासाठी MTP सेवा असल्यासच लागू.',
      hi: 'सभी डॉक्टरों के लिए MMC/NMC पंजीकरण अनिवार्य; सोनोग्राफी होने पर PCPNDT, एक्स-रे/CT पर AERB और गर्भपात सेवा पर MTP लागू।',
    },
    summary: {
      en: 'No hospital may operate sonography without PCPNDT approval, radiation units without AERB clearance, MTP procedures without authorization, or doctors without valid council registration.',
      mr: 'परवानगीशिवाय सोनोग्राफी, किरणोत्सर्ग उपकरणे किंवा MTP सेवा चालवता येत नाहीत आणि प्रत्येक डॉक्टरांची वैध कौन्सिल नोंदणी आवश्यक असते.',
      hi: 'बिना स्वीकृति के सोनोग्राफी, विकिरण मशीन या MTP सेवाएं संचालित नहीं की जा सकतीं, और प्रत्येक डॉक्टर का वैध पंजीकरण अनिवार्य है।',
    },
    sourceReference: 'MMC (mmcindia.in) · AERB (aerb.gov.in) · PCPNDT & MTP Acts',
  },
  {
    id: 'dpdp-emergency-framework',
    title: {
      en: 'DPDP Act, 2023 (Patient Data) & Emergency Care Stabilization Principle',
      mr: 'डिजिटल वैयक्तिक डेटा संरक्षण कायदा, २०२३ आणि आपत्कालीन उपचार तत्त्व',
      hi: 'डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023 और आपातकालीन उपचार सिद्धांत',
    },
    authority: {
      en: 'MeitY (Central) & Supreme Court / 108 Maharashtra EMS',
      mr: 'केंद्रीय माहिती व तंत्रज्ञान मंत्रालय आणि सर्वोच्च न्यायालय / १०८ रुग्णवाहिका सेवा',
      hi: 'केंद्रीय IT मंत्रालय और सर्वोच्च न्यायालय / 108 महाराष्ट्र एम्बुलेंस सेवा',
    },
    notificationDate: {
      en: 'DPDP Enacted Aug 2023 (Staged Rules) · Emergency Duty Active',
      mr: 'DPDP कायदा ऑगस्ट २०२३ (टप्प्याटप्प्याने नियम) · आपत्कालीन कर्तव्य सक्रिय',
      hi: 'DPDP अधिनियम अगस्त 2023 (चरणबद्ध नियम) · आपातकालीन कर्तव्य सक्रिय',
    },
    status: 'active',
    statusLabel: {
      en: 'Privacy Standard & Active Emergency Duty',
      mr: 'डेटा संरक्षण मानक व सक्रिय आपत्कालीन कर्तव्य',
      hi: 'डेटा सुरक्षा मानक व सक्रिय आपातकालीन कर्तव्य',
    },
    applicability: {
      en: 'Applies to patient data notice/consent hygiene and urgent stabilization duties.',
      mr: 'रुग्ण माहिती संमती, गोपनीयता आणि तातडीच्या आपत्कालीन उपचारांसाठी लागू.',
      hi: 'रोगी डेटा सहमति, गोपनीयता और त्वरित आपातकालीन स्थिरता कर्तव्यों पर लागू।',
    },
    summary: {
      en: 'Hospitals must protect personal medical records, avoid unnecessary data collection, and stabilize critical emergency patients without administrative delay before safe transfer if needed.',
      mr: 'रुग्णांच्या वैद्यकीय माहितीची गोपनीयता राखणे आणि गंभीर आपत्कालीन रुग्णांना प्रथम प्राथमिक स्थैर्य उपचार देणे आवश्यक आहे.',
      hi: 'अस्पतालों को रोगी की चिकित्सा जानकारी सुरक्षित रखनी चाहिए और गंभीर आपातकालीन रोगियों को बिना देरी प्राथमिक स्थिरता उपचार देना आवश्यक है।',
    },
    sourceReference: 'Digital Personal Data Protection Act, 2023 · MEMS 108',
  },
]

export const elevenPatientRights: PatientRightItem[] = [
  {
    number: 1,
    id: 'right-to-information',
    iconKey: 'info',
    title: {
      en: 'Right to Information',
      mr: 'माहितीचा अधिकार',
      hi: 'सूचना का अधिकार',
    },
    description: {
      en: 'Receive clear explanations in simple language about your diagnosis, proposed tests or procedures, risks, alternatives, and expected outcomes.',
      mr: 'तुमचा आजार, सुचवलेल्या तपासण्या, उपचार, संभाव्य धोके आणि पर्याय यांची माहिती सोप्या भाषेत मिळवण्याचा हक्क.',
      hi: 'अपनी बीमारी, प्रस्तावित जांच या इलाज, जोखिम, विकल्प और संभावित परिणामों की सरल भाषा में जानकारी पाने का अधिकार।',
    },
  },
  {
    number: 2,
    id: 'right-to-treatment-costs',
    iconKey: 'rupee',
    title: {
      en: 'Right to Know Treatment Costs',
      mr: 'उपचार खर्चाची माहिती मिळण्याचा अधिकार',
      hi: 'इलाज के खर्च को जानने का अधिकार',
    },
    description: {
      en: 'Review displayed hospital rate cards before admission or treatment, receive an estimate of expected charges, and obtain an itemized bill.',
      mr: 'उपचारापूर्वी किंवा भरती होण्यापूर्वी दरपत्रक पाहणे, अंदाजित खर्चाची माहिती घेणे आणि सर्व खर्चाचे तपशीलवार बिल मिळवण्याचा हक्क.',
      hi: 'भर्ती या इलाज से पहले प्रदर्शित दर सूची देखने, अनुमानित खर्च जानने और हर मद का विस्तृत बिल प्राप्त करने का अधिकार।',
    },
  },
  {
    number: 3,
    id: 'informed-consent',
    iconKey: 'consent',
    title: {
      en: 'Informed Consent',
      mr: 'माहितीपूर्ण संमतीचा अधिकार',
      hi: 'सूचित सहमति का अधिकार',
    },
    description: {
      en: 'Before any surgery, anesthesia, or invasive procedure, doctors must explain the procedure and obtain your voluntary written consent.',
      mr: 'कोणतीही शस्त्रक्रिया, भूल किंवा जोखमीची प्रक्रिया करण्यापूर्वी संपूर्ण माहिती देऊन रुग्णाची किंवा नातेवाईकांची लेखी संमती घेणे आवश्यक आहे.',
      hi: 'किसी भी सर्जरी, एनेस्थीसिया या आक्रामक प्रक्रिया से पहले डॉक्टर को पूरी जानकारी देकर आपकी स्वैच्छिक लिखित सहमति लेना आवश्यक है।',
    },
  },
  {
    number: 4,
    id: 'right-to-medical-records',
    iconKey: 'records',
    title: {
      en: 'Right to Medical Records',
      mr: 'वैद्यकीय नोंदी मिळण्याचा अधिकार',
      hi: 'मेडिकल रिकॉर्ड पाने का अधिकार',
    },
    description: {
      en: 'Access copies of your indoor case papers, prescriptions, nursing notes, and diagnostic investigation reports upon written request as per rules.',
      mr: 'लेखी विनंतीनुसार तुमच्या उपचारांच्या नोंदी, प्रिस्क्रिप्शन आणि तपासणी अहवालांच्या प्रती नियमानुसार मिळवण्याचा हक्क.',
      hi: 'लिखित अनुरोध पर नियमों के अनुसार अपने भर्ती रिकॉर्ड, पर्चियां, उपचार नोट्स और जांच रिपोर्ट की प्रतियां पाने का अधिकार।',
    },
  },
  {
    number: 5,
    id: 'right-to-second-opinion',
    iconKey: 'secondOpinion',
    title: {
      en: 'Right to Second Opinion',
      mr: 'दुसरे वैद्यकीय मत घेण्याचा अधिकार',
      hi: 'दूसरी चिकित्सकीय राय लेने का अधिकार',
    },
    description: {
      en: 'Seek an independent opinion from another qualified specialist using your investigation reports and treatment summary without hindrance.',
      mr: 'कोणत्याही अडथळ्याशिवाय तुमच्या तपासणी अहवालांसह अन्य तज्ज्ञ डॉक्टरांचा सल्ला किंवा दुसरे मत घेण्याचा हक्क.',
      hi: 'बिना किसी बाधा के अपनी जांच रिपोर्ट और सारांश के साथ किसी अन्य विशेषज्ञ से स्वतंत्र दूसरी राय लेने का अधिकार।',
    },
  },
  {
    number: 6,
    id: 'right-to-privacy',
    iconKey: 'privacy',
    title: {
      en: 'Right to Privacy',
      mr: 'खाजगीपणाचा अधिकार',
      hi: 'निजता का अधिकार',
    },
    description: {
      en: 'Physical examinations and consultations must respect personal privacy, including a female attendant present during examinations of female patients.',
      mr: 'तपासणी व सल्लामसलत दरम्यान वैयक्तिक गोपनीयतेचा आदर, तसेच महिला रुग्णांच्या तपासणीवेळी महिला कर्मचाऱ्याची उपस्थिती अनिवार्य आहे.',
      hi: 'जांच और परामर्श के दौरान शारीरिक निजता का सम्मान, और महिला रोगियों की जांच के समय महिला स्टाफ की उपस्थिति आवश्यक है।',
    },
  },
  {
    number: 7,
    id: 'confidentiality',
    iconKey: 'confidentiality',
    title: {
      en: 'Confidentiality of Medical Information',
      mr: 'वैद्यकीय माहितीची गोपनीयता',
      hi: 'चिकित्सा जानकारी की गोपनीयता',
    },
    description: {
      en: 'Your health condition, test results, and personal details are kept strictly confidential unless disclosure is consented or legally mandated.',
      mr: 'तुमचा आजार, अहवाल आणि वैयक्तिक माहिती तुमच्या संमतीशिवाय किंवा कायदेशीर बंधनाशिवाय इतरांशी शेअर केली जाणार नाही.',
      hi: 'आपकी स्वास्थ्य स्थिति, रिपोर्ट और व्यक्तिगत विवरण आपकी सहमति या कानूनी अनिवार्यता के बिना पूर्णतः गोपनीय रखे जाते हैं।',
    },
  },
  {
    number: 8,
    id: 'non-discrimination',
    iconKey: 'nonDiscrimination',
    title: {
      en: 'Non-discrimination',
      mr: 'भेदभाव न करण्याचा अधिकार',
      hi: 'गैर-भेदभाव का अधिकार',
    },
    description: {
      en: 'Equal, respectful medical attention regardless of gender, age, religion, caste, economic status, language, disability, or health condition.',
      mr: 'लिंग, वय, धर्म, जात, आर्थिक स्थिती, भाषा किंवा आजारावरून कोणताही भेदभाव न करता समान व सन्मानजनक उपचार मिळण्याचा हक्क.',
      hi: 'लिंग, आयु, धर्म, जाति, आर्थिक स्थिति, भाषा, दिव्यांगता या बीमारी के आधार पर बिना किसी भेदभाव के समान चिकित्सा सेवा पाने का अधिकार।',
    },
  },
  {
    number: 9,
    id: 'right-to-dignity',
    iconKey: 'dignity',
    title: {
      en: 'Right to Dignity',
      mr: 'सन्मानाने वागणुकीचा अधिकार',
      hi: 'गरिमा का अधिकार',
    },
    description: {
      en: 'Courteous care respecting human dignity at all stages; hospitals cannot unlawfully detain patients or mortal remains over billing disputes.',
      mr: 'प्रत्येक टप्प्यावर सन्मानपूर्वक वागणूक; बिल वादातून रुग्णाला किंवा मृतदेहाला बेकायदेशीरपणे अडवून ठेवता येत नाही.',
      hi: 'हर चरण में सम्मानजनक व्यवहार; बिल विवाद के कारण किसी रोगी या पार्थिव शरीर को अवैध रूप से रोका नहीं जा सकता।',
    },
  },
  {
    number: 10,
    id: 'discharge-summary',
    iconKey: 'discharge',
    title: {
      en: 'Discharge Summary',
      mr: 'डिस्चार्ज समरी मिळण्याचा अधिकार',
      hi: 'डिस्चार्ज सारांश पाने का अधिकार',
    },
    description: {
      en: 'Receive a complete written discharge card detailing diagnosis, key findings, treatment given, medicines, and follow-up warning signs.',
      mr: 'रुग्णालयातून सुट्टी होताना निदान, तपासणी निष्कर्ष, दिलेले उपचार, औषधे व पुढील काळजीची माहिती असलेले लिखित डिस्चार्ज कार्ड मिळण्याचा हक्क.',
      hi: 'अस्पताल से छुट्टी के समय निदान, जांच परिणाम, दिए गए इलाज, दवाइयों और फॉलो-अप निर्देशों वाला लिखित डिस्चार्ज कार्ड पाने का अधिकार।',
    },
  },
  {
    number: 11,
    id: 'right-to-complaints',
    iconKey: 'complaint',
    title: {
      en: 'Right to Lodge Complaints',
      mr: 'तक्रार नोंदवण्याचा अधिकार',
      hi: 'शिकायत दर्ज करने का अधिकार',
    },
    description: {
      en: 'Raise feedback or grievances cleanly via the reception complaint register or designated Grievance Officer without fear of compromised care.',
      mr: 'स्वागत कक्षातील तक्रार नोंदवही किंवा तक्रार निवारण अधिकाऱ्याकडे निःसंकोच तक्रार नोंदवण्याचा आणि वेळेत निवारण मिळवण्याचा हक्क.',
      hi: 'रिसेप्शन शिकायत रजिस्टर या नामित शिकायत निवारण अधिकारी के पास बिना किसी डर के शिकायत दर्ज करने और समाधान पाने का अधिकार।',
    },
  },
]

export const hospitalCertificatesList: HospitalCertificateItem[] = [
  {
    id: 'cert-hospital-reg',
    certificateName: {
      en: 'Hospital / Clinical Establishment Registration Certificate',
      mr: 'रुग्णालय / क्लिनिकल एस्टॅब्लिशमेंट नोंदणी प्रमाणपत्र',
      hi: 'अस्पताल / क्लिनिकल एस्टैब्लिशमेंट पंजीकरण प्रमाणपत्र',
    },
    certificateNumber: 'Pending verification (Update from hospital records)',
    issuingAuthority: {
      en: 'Local Municipal Corporation / Civil Surgeon Health Authority',
      mr: 'स्थानिक महानगरपालिका / जिल्हा शल्यचिकित्सक आरोग्य प्राधिकरण',
      hi: 'स्थानीय नगर निगम / जिला सिविल सर्जन स्वास्थ्य प्राधिकारी',
    },
    validityDate: 'Pending hospital entry',
    applicabilityNote: {
      en: 'Mandatory operational registration certificate for the hospital.',
      mr: 'रुग्णालय चालवण्यासाठी अनिवार्य नोंदणी प्रमाणपत्र.',
      hi: 'अस्पताल संचालन के लिए अनिवार्य पंजीकरण प्रमाणपत्र।',
    },
    verificationStatus: 'Pending Hospital Verification',
    publicDisplayApproved: false,
  },
  {
    id: 'cert-nursing-home',
    certificateName: {
      en: 'Nursing Home Registration (Act, 1949 / Rules, 2021)',
      mr: 'नर्सिंग होम नोंदणी प्रमाणपत्र (अधिनियम १९४९ / नियम २०२१)',
      hi: 'नर्सिंग होम पंजीकरण (अधिनियम 1949 / नियम 2021)',
    },
    certificateNumber: 'Pending verification (Form C / Local Authority Ref.)',
    issuingAuthority: {
      en: 'Local Supervising Authority under Maharashtra Nursing Homes Act',
      mr: 'महाराष्ट्र नर्सिंग होम्स अधिनियमांतर्गत स्थानिक पर्यवेक्षक प्राधिकरण',
      hi: 'महाराष्ट्र नर्सिंग होम्स अधिनियम के अंतर्गत स्थानीय पर्यवेक्षी प्राधिकारी',
    },
    validityDate: 'Pending hospital entry',
    applicabilityNote: {
      en: 'Must match sanctioned inpatient bed count and display copy on premises.',
      mr: 'मंजूर खाटांच्या संख्येनुसार वैध नूतनीकरण आवश्यक.',
      hi: 'स्वीकृत बिस्तर संख्या के अनुरूप वैध नवीनीकरण आवश्यक।',
    },
    verificationStatus: 'Pending Hospital Verification',
    publicDisplayApproved: false,
  },
  {
    id: 'cert-fire-noc',
    certificateName: {
      en: 'Fire Safety No Objection Certificate (Final Fire NOC)',
      mr: 'अग्निसुरक्षा ना-हरकत प्रमाणपत्र (फायनल फायर NOC)',
      hi: 'अग्निशमन सुरक्षा अनापत्ति प्रमाणपत्र (फायर NOC)',
    },
    certificateNumber: 'Pending verification (Fire Dept. Ref.)',
    issuingAuthority: {
      en: 'Municipal Corporation Fire Brigade / State Fire Department',
      mr: 'महानगरपालिका अग्निशमन विभाग / राज्य अग्निसुरक्षा प्राधिकरण',
      hi: 'नगर निगम अग्निशमन विभाग / राज्य अग्निशमन प्राधिकारी',
    },
    validityDate: 'Pending hospital entry',
    applicabilityNote: {
      en: 'Requires periodic Form A/B compliance inspection renewal.',
      mr: 'नियमित फॉर्म अ/ब अग्निसुरक्षा तपासणी नूतनीकरण आवश्यक.',
      hi: 'नियमित फॉर्म A/B अग्नि सुरक्षा निरीक्षण नवीनीकरण आवश्यक।',
    },
    verificationStatus: 'Pending Hospital Verification',
    publicDisplayApproved: false,
  },
  {
    id: 'cert-bmw-auth',
    certificateName: {
      en: 'Biomedical Waste Authorization & CBMWTDF Tie-Up',
      mr: 'जैव-वैद्यकीय कचरा परवाना व विल्हेवाट करार',
      hi: 'बायो-मेडिकल अपशिष्ट प्राधिकरण एवं निपटान अनुबंध',
    },
    certificateNumber: 'Pending verification (MPCB BMW Auth No.)',
    issuingAuthority: {
      en: 'Maharashtra Pollution Control Board (MPCB)',
      mr: 'महाराष्ट्र प्रदूषण नियंत्रण मंडळ (MPCB)',
      hi: 'महाराष्ट्र प्रदूषण नियंत्रण बोर्ड (MPCB)',
    },
    validityDate: 'Pending hospital entry',
    applicabilityNote: {
      en: 'Mandatory for waste segregation and authorized facility collection.',
      mr: 'जैव-वैद्यकीय कचरा वर्गीकरण व विल्हेवाटीसाठी अनिवार्य.',
      hi: 'बायो-मेडिकल कचरा पृथक्करण और सुरक्षित निपटान के लिए अनिवार्य।',
    },
    verificationStatus: 'Pending Hospital Verification',
    publicDisplayApproved: false,
  },
  {
    id: 'cert-mpcb-consent',
    certificateName: {
      en: 'MPCB Consent to Establish / Operate (CTE & CTO)',
      mr: 'MPCB स्थापना व कार्यरत संमती (CTE व CTO)',
      hi: 'MPCB स्थापना एवं संचालन सहमति (CTE और CTO)',
    },
    certificateNumber: 'Pending verification (MPCB CCA Ref.)',
    issuingAuthority: {
      en: 'Maharashtra Pollution Control Board (MPCB)',
      mr: 'महाराष्ट्र प्रदूषण नियंत्रण मंडळ (MPCB)',
      hi: 'महाराष्ट्र प्रदूषण नियंत्रण बोर्ड (MPCB)',
    },
    validityDate: 'Pending hospital entry',
    applicabilityNote: {
      en: 'Required under Water (1974) & Air (1981) Pollution Control Acts.',
      mr: 'जल (१९७४) आणि वायू (१९८१) प्रदूषण नियंत्रण कायद्यांतर्गत आवश्यक.',
      hi: 'जल (1974) और वायु (1981) प्रदूषण नियंत्रण अधिनियमों के तहत आवश्यक।',
    },
    verificationStatus: 'Pending Hospital Verification',
    publicDisplayApproved: false,
  },
  {
    id: 'cert-pcpndt',
    certificateName: {
      en: 'PCPNDT Registration (Ultrasound / Sonography)',
      mr: 'PCPNDT नोंदणी (सोनोग्राफी / अल्ट्रासाऊंड असल्यास)',
      hi: 'PCPNDT पंजीकरण (सोनोग्राफी / अल्ट्रासाउंड होने पर)',
    },
    certificateNumber: 'Pending verification (If ultrasound operated)',
    issuingAuthority: {
      en: 'District Appropriate Authority (PCPNDT Act, 1994)',
      mr: 'जिल्हा समुचित प्राधिकारी (PCPNDT कायदा, १९९४)',
      hi: 'जिला उपयुक्त प्राधिकारी (PCPNDT अधिनियम, 1994)',
    },
    validityDate: 'Pending hospital entry',
    applicabilityNote: {
      en: 'Applicable only if sonography or pre-natal ultrasound machines are installed.',
      mr: 'केवळ सोनोग्राफी किंवा अल्ट्रासाऊंड सुविधा असल्यास अनिवार्य.',
      hi: 'केवल सोनोग्राफी या अल्ट्रासाउंड मशीन होने पर लागू।',
    },
    verificationStatus: 'Conditional — If Service Offered',
    publicDisplayApproved: false,
  },
  {
    id: 'cert-aerb',
    certificateName: {
      en: 'AERB Radiation Safety Approval (X-ray / CT / C-Arm)',
      mr: 'AERB किरणोत्सर्ग सुरक्षा मान्यता (एक्स-रे / CT असल्यास)',
      hi: 'AERB विकिरण सुरक्षा स्वीकृति (एक्स-रे / CT होने पर)',
    },
    certificateNumber: 'Pending verification (eLORA Licence Ref.)',
    issuingAuthority: {
      en: 'Atomic Energy Regulatory Board (AERB), Govt. of India',
      mr: 'अणुऊर्जा नियामक मंडळ (AERB), भारत सरकार',
      hi: 'परमाणु ऊर्जा नियामक बोर्ड (AERB), भारत सरकार',
    },
    validityDate: 'Pending hospital entry',
    applicabilityNote: {
      en: 'Applicable only if ionizing radiation diagnostic equipment is operated.',
      mr: 'एक्स-रे, सीटी स्कॅन किंवा रेडिएशन उपकरणे असल्यास अनिवार्य.',
      hi: 'केवल एक्स-रे, सीटी स्कैन या रेडिएशन उपकरण संचालित होने पर लागू।',
    },
    verificationStatus: 'Conditional — If Service Offered',
    publicDisplayApproved: false,
  },
  {
    id: 'cert-mtp',
    certificateName: {
      en: 'MTP Centre Approval (Medical Termination of Pregnancy)',
      mr: 'MTP केंद्र मान्यता (गर्भपात सेवा उपलब्ध असल्यास)',
      hi: 'MTP केंद्र स्वीकृति (गर्भपात सेवा उपलब्ध होने पर)',
    },
    certificateNumber: 'Pending verification (If MTP services offered)',
    issuingAuthority: {
      en: 'District Civil Surgeon / Municipal Health Committee',
      mr: 'जिल्हा शल्यचिकित्सक / मनपा आरोग्य समिती',
      hi: 'जिला सिविल सर्जन / नगर निगम स्वास्थ्य समिति',
    },
    validityDate: 'Pending hospital entry',
    applicabilityNote: {
      en: 'Applicable only if approved MTP services are offered by certified doctors.',
      mr: 'केवळ वैध गर्भपात सेवा केंद्र म्हणून काम करत असल्यास लागू.',
      hi: 'केवल प्रमाणित डॉक्टरों द्वारा MTP सेवा प्रदान किए जाने पर लागू।',
    },
    verificationStatus: 'Conditional — If Service Offered',
    publicDisplayApproved: false,
  },
  {
    id: 'cert-other-licences',
    certificateName: {
      en: 'FDA Retail/Hospital Pharmacy License & Lift Safety Approval',
      mr: 'FDA फार्मसी परवाना व लिफ्ट सुरक्षा प्रमाणपत्र',
      hi: 'FDA फार्मेसी लाइसेंस और लिफ्ट सुरक्षा प्रमाणपत्र',
    },
    certificateNumber: 'Pending verification (Form 20/21 & PWD Lift Ref.)',
    issuingAuthority: {
      en: 'Maharashtra FDA & State Lift Inspectorate',
      mr: 'महाराष्ट्र अन्न व औषध प्रशासन (FDA) व लिफ्ट निरीक्षक',
      hi: 'महाराष्ट्र खाद्य एवं औषधि प्रशासन (FDA) व लिफ्ट निरीक्षक',
    },
    validityDate: 'Pending hospital entry',
    applicabilityNote: {
      en: 'Applies where an in-house pharmacy or multi-storey hospital lift operates.',
      mr: 'रुग्णालयांतर्गत औषधालय किंवा लिफ्ट असल्यास लागू.',
      hi: 'इन-हाउस फार्मेसी या लिफ्ट संचालित होने पर लागू।',
    },
    verificationStatus: 'Not Verified for Public Display',
    publicDisplayApproved: false,
  },
]

export const tariffCategories: {
  id: TariffCategory
  label: LocalizedText
}[] = [
  {
    id: 'OPD Consultation',
    label: { en: 'OPD Consultation', mr: 'बाह्यरुग्ण (OPD) तपासणी', hi: 'ओपीडी (OPD) परामर्श' },
  },
  {
    id: 'Specialist Consultation',
    label: { en: 'Specialist Consultation', mr: 'तज्ज्ञ डॉक्टर सल्ला', hi: 'विशेषज्ञ डॉक्टर परामर्श' },
  },
  {
    id: 'Room Charges',
    label: { en: 'Room Charges', mr: 'खोली / वॉर्ड दर', hi: 'कक्ष / वार्ड शुल्क' },
  },
  {
    id: 'ICU Charges',
    label: { en: 'ICU Charges', mr: 'आयसीयू (ICU) दर', hi: 'आईसीयू (ICU) शुल्क' },
  },
  {
    id: 'Laboratory Tests',
    label: { en: 'Laboratory Tests', mr: 'प्रयोगशाळा तपासण्या', hi: 'प्रयोगशाला जांच' },
  },
  {
    id: 'X-ray and Imaging',
    label: { en: 'X-ray and Imaging', mr: 'एक्स-रे व इमेजिंग', hi: 'एक्स-रे और इमेजिंग' },
  },
  {
    id: 'Surgery',
    label: { en: 'Surgery', mr: 'शस्त्रक्रिया (Surgery)', hi: 'सर्जरी / ऑपरेशन' },
  },
  {
    id: 'Emergency Services',
    label: { en: 'Emergency Services', mr: 'आपत्कालीन सेवा', hi: 'आपातकालीन सेवाएं' },
  },
  {
    id: 'Other Medical Services',
    label: { en: 'Other Medical Services', mr: 'इतर वैद्यकीय सेवा', hi: 'अन्य चिकित्सा सेवाएं' },
  },
]

const pendingTariffLabel: LocalizedText = {
  en: 'Pending hospital rate update',
  mr: 'रुग्णालय दर अद्यतन प्रलंबित',
  hi: 'अस्पताल दर अपडेट प्रतीक्षित',
}

export const expandedTariffSchedule: TariffScheduleItem[] = [
  {
    code: 'OPD-01',
    category: 'OPD Consultation',
    categoryMr: 'बाह्यरुग्ण (OPD) तपासणी',
    categoryHi: 'ओपीडी (OPD) परामर्श',
    service: 'General Physician First & Follow-up Consultation',
    serviceMr: 'सामान्य चिकित्सक प्रथम व फॉलो-अप तपासणी',
    serviceHi: 'सामान्य चिकित्सक प्रथम और फॉलो-अप परामर्श',
    feeDisplay: pendingTariffLabel,
  },
  {
    code: 'SPC-01',
    category: 'Specialist Consultation',
    categoryMr: 'तज्ज्ञ डॉक्टर सल्ला',
    categoryHi: 'विशेषज्ञ डॉक्टर परामर्श',
    service: 'Super-Specialist / Department Consultant OPD',
    serviceMr: 'तज्ज्ञ व विभाग सल्लागार बाह्यरुग्ण तपासणी',
    serviceHi: 'विशेषज्ञ और विभाग सलाहकार ओपीडी परामर्श',
    feeDisplay: pendingTariffLabel,
  },
  {
    code: 'ROOM-01',
    category: 'Room Charges',
    categoryMr: 'खोली / वॉर्ड दर',
    categoryHi: 'कक्ष / वार्ड शुल्क',
    service: 'General Ward / Semi-Private / Single Room (Per 24 Hrs)',
    serviceMr: 'सामान्य वॉर्ड / सेमी-प्रायव्हेट / स्वतंत्र खोली (प्रति २४ तास)',
    serviceHi: 'सामान्य वार्ड / सेमी-प्राइवेट / सिंगल रूम (प्रति 24 घंटे)',
    feeDisplay: pendingTariffLabel,
  },
  {
    code: 'ICU-01',
    category: 'ICU Charges',
    categoryMr: 'आयसीयू (ICU) दर',
    categoryHi: 'आईसीयू (ICU) शुल्क',
    service: 'Intensive Care Unit (ICU) Bed & Monitoring Charges (Per Day)',
    serviceMr: 'अतिदक्षता विभाग (ICU) बेड व देखरेख शुल्क (प्रति दिन)',
    serviceHi: 'गहन चिकित्सा कक्ष (ICU) बेड और निगरानी शुल्क (प्रतिदिन)',
    feeDisplay: pendingTariffLabel,
  },
  {
    code: 'LAB-01',
    category: 'Laboratory Tests',
    categoryMr: 'प्रयोगशाळा तपासण्या',
    categoryHi: 'प्रयोगशाला जांच',
    service: 'Routine Pathology & Biochemistry Panels (CBC, Blood Sugar, Lipid)',
    serviceMr: 'नियमित रक्त व प्रयोगशाळा तपासण्या (CBC, शुगर, लिपिड)',
    serviceHi: 'नियमित रक्त व पैथोलॉजी जांच (CBC, शुगर, लिपिड)',
    feeDisplay: pendingTariffLabel,
  },
  {
    code: 'IMG-01',
    category: 'X-ray and Imaging',
    categoryMr: 'एक्स-रे व इमेजिंग',
    categoryHi: 'एक्स-रे और इमेजिंग',
    service: 'Digital X-Ray, Ultrasound & Diagnostic Imaging Services',
    serviceMr: 'डिजिटल एक्स-रे, अल्ट्रासाऊंड व इमेजिंग तपासण्या',
    serviceHi: 'डिजिटल एक्स-रे, अल्ट्रासाउंड और डायग्नोस्टिक इमेजिंग',
    feeDisplay: pendingTariffLabel,
  },
  {
    code: 'SURG-01',
    category: 'Surgery',
    categoryMr: 'शस्त्रक्रिया (Surgery)',
    categoryHi: 'सर्जरी / ऑपरेशन',
    service: 'Operation Theatre, Anesthesia & Standard Procedure Packages',
    serviceMr: 'शस्त्रक्रिया कक्ष (OT), भूल व मानक शस्त्रक्रिया पॅकेज',
    serviceHi: 'ऑपरेशन थिएटर, एनेस्थीसिया और मानक सर्जरी पैकेज',
    feeDisplay: pendingTariffLabel,
  },
  {
    code: 'EMG-01',
    category: 'Emergency Services',
    categoryMr: 'आपत्कालीन सेवा',
    categoryHi: 'आपातकालीन सेवाएं',
    service: '24/7 Emergency Casualty Assessment & Stabilization Care',
    serviceMr: '२४ तास आपत्कालीन तपासणी व प्राथमिक स्थैर्य उपचार',
    serviceHi: '24/7 आपातकालीन आकलन और प्राथमिक स्थिरता उपचार',
    feeDisplay: pendingTariffLabel,
  },
  {
    code: 'OTH-01',
    category: 'Other Medical Services',
    categoryMr: 'इतर वैद्यकीय सेवा',
    categoryHi: 'अन्य चिकित्सा सेवाएं',
    service: 'Nursing Care, Physiotherapy Sessions & 12-Lead ECG',
    serviceMr: 'नर्सिंग सेवा, फिजिओथेरपी व ईसीजी (ECG) तपासणी',
    serviceHi: 'नर्सिंग सेवा, फिजियोथेरेपी और ईसीजी (ECG) जांच',
    feeDisplay: pendingTariffLabel,
  },
]

export const medicalRecordsGuideSections: {
  id: string
  title: LocalizedText
  description: LocalizedText
  steps: LocalizedText[]
}[] = [
  {
    id: 'medical-records-request',
    title: {
      en: 'How to Request Medical Records & Case Papers',
      mr: 'वैद्यकीय नोंदी व इनडोअर कागदपत्रे कशी मिळवावीत',
      hi: 'मेडिकल रिकॉर्ड और केस पेपर कैसे प्राप्त करें',
    },
    description: {
      en: 'Submit a written application with valid photo ID at the Medical Records Department (MRD). Authorized family representatives must carry a signed patient consent letter and relationship ID.',
      mr: 'वैद्यकीय नोंदी विभागात (MRD) वैध ओळखपत्रासह लेखी अर्ज सादर करा. नातेवाईकांसाठी रुग्णाचे संमतीपत्र आणि ओळखपत्र आवश्यक राहील.',
      hi: 'मेडिकल रिकॉर्ड विभाग (MRD) में वैध फोटो पहचान पत्र के साथ लिखित आवेदन दें। अधिकृत प्रतिनिधि को रोगी का सहमति पत्र साथ लाना होगा।',
    },
    steps: [
      {
        en: 'Visit MRD reception or call during administrative hours before arrival.',
        mr: 'प्रशासकीय वेळेत MRD काउंटरवर संपर्क साधा किंवा भेट द्या.',
        hi: 'प्रशासनिक समय के दौरान MRD काउंटर पर संपर्क करें या मिलें।',
      },
      {
        en: 'Note: Online public portal downloads are disabled to protect patient privacy without secure authentication.',
        mr: 'नोंद: सुरक्षित लॉगिनशिवाय रुग्णांची गोपनीय माहिती ऑनलाइन दाखवली जात नाही.',
        hi: 'नोट: सुरक्षित प्रमाणीकरण के बिना रोगी गोपनीयता की सुरक्षा हेतु ऑनलाइन डाउनलोड उपलब्ध नहीं है।',
      },
    ],
  },
  {
    id: 'investigation-reports',
    title: {
      en: 'Obtaining Investigation & Diagnostic Reports',
      mr: 'तपासणी व निदान अहवाल कसे मिळवावेत',
      hi: 'जांच और डायग्नोस्टिक रिपोर्ट कैसे प्राप्त करें',
    },
    description: {
      en: 'Pathology reports, X-rays, scans, and ECG traces are collected from the Diagnostic Dispatch Desk upon presenting the original receipt or patient registration number.',
      mr: 'रक्त तपासणी, एक्स-रे, स्कॅन व ईसीजी अहवाल मूळ पावती किंवा रुग्ण नोंदणी क्रमांक दाखवून निदान केंद्रातून घेता येतात.',
      hi: 'पैथोलॉजी, एक्स-रे, स्कैन और ईसीजी रिपोर्ट मूल रसीद या रोगी पंजीकरण संख्या दिखाकर डायग्नोस्टिक डेस्क से प्राप्त किए जा सकते हैं।',
    },
    steps: [
      {
        en: 'Carry the diagnostic billing receipt and patient UHID / file reference.',
        mr: 'तपासणी बिल पावती व रुग्ण नोंदणी क्रमांक सोबत ठेवा.',
        hi: 'जांच की रसीद और रोगी पंजीकरण संख्या साथ रखें।',
      },
    ],
  },
  {
    id: 'discharge-bills-opinion',
    title: {
      en: 'Discharge Summaries, Itemized Bills & Second Opinions',
      mr: 'डिस्चार्ज समरी, तपशीलवार बिल व दुसरे वैद्यकीय मत',
      hi: 'डिस्चार्ज सारांश, विस्तृत बिल और दूसरी राय',
    },
    description: {
      en: 'Discharged patients receive a signed Discharge Summary and an itemized final bill. Copies of clinical summaries and test reports are provided for seeking an independent second opinion.',
      mr: 'सुट्टीच्या वेळी स्वाक्षरीकृत डिस्चार्ज समरी व सविस्तर बिल दिले जाते. दुसऱ्या तज्ज्ञांचे मत घेण्यासाठी सर्व अहवालांच्या प्रती उपलब्ध करून दिल्या जातात.',
      hi: 'छुट्टी के समय हस्ताक्षरित डिस्चार्ज सारांश और विस्तृत बिल दिया जाता है। दूसरी राय लेने के लिए सभी रिपोर्ट की प्रतियां प्रदान की जाती हैं।',
    },
    steps: [
      {
        en: 'Verify your discharge medication schedule and next review date before leaving the ward.',
        mr: 'वॉर्ड सोडण्यापूर्वी औषधांची यादी व पुढील तपासणीची तारीख तपासून घ्या.',
        hi: 'वार्ड छोड़ने से पहले दवाइयों की सूची और अगली जांच की तारीख जांच लें।',
      },
    ],
  },
]

export const privacyPolicySections: {
  id: string
  title: LocalizedText
  body: LocalizedText
}[] = [
  {
    id: 'collection',
    title: {
      en: '1. Patient Information Collection & Data Usage',
      mr: '१. रुग्ण माहिती संकलन व वापर',
      hi: '1. रोगी जानकारी संग्रह और उपयोग',
    },
    body: {
      en: 'We collect only necessary details such as name, age, contact number, and appointment preference to schedule consultations and coordinate clinical care. This demo website stores form entries solely in your browser and never uploads medical history.',
      mr: 'उपचार समन्वय व अपॉइंटमेंटसाठी केवळ नाव, वय, संपर्क क्रमांक यांसारखी आवश्यक माहिती घेतली जाते. ही डेमो वेबसाइट कोणतीही वैद्यकीय माहिती सर्व्हरवर पाठवत नाही.',
      hi: 'परामर्श निर्धारित करने हेतु केवल नाम, आयु और संपर्क नंबर जैसी आवश्यक जानकारी ली जाती है। यह डेमो वेबसाइट कोई भी मेडिकल रिकॉर्ड सर्वर पर अपलोड नहीं करती।',
    },
  },
  {
    id: 'confidentiality',
    title: {
      en: '2. Medical Confidentiality & Patient Consent',
      mr: '२. वैद्यकीय गोपनीयता व रुग्णाची संमती',
      hi: '2. चिकित्सा गोपनीयता और रोगी सहमति',
    },
    body: {
      en: 'Clinical records, test reports, and diagnoses are strictly confidential and used solely for patient care, billing clarity, or legally required public health reporting with appropriate patient consent.',
      mr: 'वैद्यकीय नोंदी व तपासणी अहवाल पूर्णपणे गोपनीय ठेवले जातात आणि रुग्णांच्या उपचारांसाठी किंवा कायदेशीर आवश्यकतेनुसारच वापरले जातात.',
      hi: 'चिकित्सा रिकॉर्ड और जांच रिपोर्ट पूर्णतः गोपनीय रखी जाती हैं और केवल रोगी के उपचार, बिलिंग या कानूनी आवश्यकताओं के लिए उपयोग की जाती हैं।',
    },
  },
  {
    id: 'protection-sharing',
    title: {
      en: '3. Data Protection, Information Sharing & Access Rights',
      mr: '३. डेटा सुरक्षा, माहिती शेअरिंग व प्रवेश हक्क',
      hi: '3. डेटा सुरक्षा, जानकारी साझाकरण और पहुंच अधिकार',
    },
    body: {
      en: 'Patient records are not sold or shared with unauthorized third parties. In line with Indian data protection principles (DPDP Act, 2023), patients may request access to or correction of their personal records through the Medical Records Desk once an authorized hospital backend is connected.',
      mr: 'रुग्णांची माहिती कोणत्याही अनधिकृत तृतीय पक्षाशी शेअर केली जात नाही. भारतीय डेटा संरक्षण नियमांनुसार रुग्ण त्यांच्या वैयक्तिक नोंदी तपासू किंवा दुरुस्त करून घेऊ शकतात.',
      hi: 'रोगी का डेटा किसी अनधिकृत तीसरे पक्ष को नहीं बेचा जाता। भारतीय डेटा सुरक्षा सिद्धांतों (DPDP अधिनियम, 2023) के अनुसार रोगी अपने रिकॉर्ड देखने या सुधार का अनुरोध कर सकते हैं।',
    },
  },
]

export const hospitalSafetyChecklist: {
  id: string
  iconKey: 'fire' | 'exit' | 'infection' | 'bmw' | 'clean' | 'safety' | 'access' | 'ambulance'
  title: LocalizedText
  description: LocalizedText
}[] = [
  {
    id: 'fire-safety',
    iconKey: 'fire',
    title: { en: 'Fire Safety Readiness', mr: 'अग्निसुरक्षा सज्जता', hi: 'अग्नि सुरक्षा तैयारी' },
    description: {
      en: 'Structured fire alarm panels, extinguishers, and periodic inspection protocols subject to valid local Fire NOC.',
      mr: 'वैध फायर NOC नियमांनुसार अग्निसुरक्षा उपकरणे व नियमित तपासणी व्यवस्था (रुग्णालयाकडून पडताळणी अधीन).',
      hi: 'वैध फायर NOC मानकों के अनुसार अग्निशमन यंत्र, अलार्म और आवधिक निरीक्षण व्यवस्था (अस्पताल सत्यापन के अधीन)।',
    },
  },
  {
    id: 'emergency-exits',
    iconKey: 'exit',
    title: { en: 'Clear Emergency Exits', mr: 'स्पष्ट आपत्कालीन निर्गमन मार्ग', hi: 'स्पष्ट आपातकालीन निकास' },
    description: {
      en: 'Unobstructed staircases, illuminated exit signage, and evacuation route maps planned across clinical floors.',
      mr: 'मोकळे जिने, प्रकाशित एक्झिट फलक आणि प्रत्येक मजल्यावर आपत्कालीन बाहेर पडण्याचे मार्ग.',
      hi: 'प्रत्येक मंजिल पर अबाधित सीढ़ियां, प्रकाशित निकास संकेत और आपातकालीन निकासी मार्ग।',
    },
  },
  {
    id: 'infection-control',
    iconKey: 'infection',
    title: { en: 'Infection Prevention', mr: 'संसर्ग प्रतिबंधक काळजी', hi: 'संक्रमण रोकथाम' },
    description: {
      en: 'Hand-hygiene stations, sterile instrument workflows, and isolation precautions for clinical safety.',
      mr: 'हात स्वच्छता केंद्रे, निर्जंतुकीकरण प्रणाली आणि रुग्णालयीन संसर्ग नियंत्रण नियम.',
      hi: 'हैंड-हाइजीन स्टेशन, उपकरण कीटाणुशोधन और क्लिनिकल संक्रमण नियंत्रण प्रोटोकॉल।',
    },
  },
  {
    id: 'bmw-management',
    iconKey: 'bmw',
    title: { en: 'Biomedical Waste Management', mr: 'जैव-वैद्यकीय कचरा व्यवस्थापन', hi: 'बायो-मेडिकल कचरा प्रबंधन' },
    description: {
      en: '4-color segregation (Yellow, Red, White, Blue) aligned with BMW Rules 2016 and authorized MPCB disposal.',
      mr: 'जैव-वैद्यकीय कचरा नियम २०१६ नुसार पिवळा, लाल, पांढरा व निळा डबे वापरून सुरक्षित विल्हेवाट.',
      hi: 'बायो-मेडिकल नियम 2016 के अनुसार पीला, लाल, सफेद और नीला रंग पृथक्करण व MPCB अधिकृत निपटान।',
    },
  },
  {
    id: 'cleanliness',
    iconKey: 'clean',
    title: { en: 'Hospital Cleanliness', mr: 'रुग्णालय स्वच्छता', hi: 'अस्पताल स्वच्छता' },
    description: {
      en: 'Scheduled sanitization of OPDs, inpatient wards, washrooms, and high-touch waiting surfaces.',
      mr: 'बाह्यरुग्ण विभाग, वॉर्ड व प्रतीक्षा कक्षांची नियमित स्वच्छता व निर्जंतुकीकरण.',
      hi: 'ओपीडी, वार्ड, शौचालय और प्रतीक्षा क्षेत्रों की नियमित स्वच्छता एवं सैनिटाइजेशन।',
    },
  },
  {
    id: 'patient-safety',
    iconKey: 'safety',
    title: { en: 'Patient Safety Practices', mr: 'रुग्ण सुरक्षा कार्यपद्धती', hi: 'रोगी सुरक्षा प्रक्रियाएं' },
    description: {
      en: 'Double-check patient identification, allergy alerts, fall-prevention rails, and medication verification.',
      mr: 'रुग्णाची अचूक ओळख, ॲलर्जी तपासणी, बेड सुरक्षा व अचूक औषध वितरण.',
      hi: 'रोगी की सही पहचान, एलर्जी जांच, बेड सुरक्षा और सटीक दवा सत्यापन।',
    },
  },
  {
    id: 'accessibility',
    iconKey: 'access',
    title: { en: 'Accessibility & Mobility', mr: 'सुलभ प्रवेश व व्हीलचेअर सुविधा', hi: 'सुगम्यता और व्हीलचेयर सुविधा' },
    description: {
      en: 'Step-free entrance ramps, wheelchair availability, wide corridors, and accessible patient washrooms.',
      mr: 'रॅम्प प्रवेश, व्हीलचेअर उपलब्धता, प्रशस्त कॉरिडॉर आणि दिव्यांग-स्नेही स्वच्छतागृहे.',
      hi: 'रैंप प्रवेश, व्हीलचेयर सुविधा, चौड़े गलियारे और दिव्यांग-अनुकूल शौचालय।',
    },
  },
  {
    id: 'ambulance-facility',
    iconKey: 'ambulance',
    title: { en: 'Ambulance & 108 Integration', mr: 'रुग्णवाहिका व १०८ आपत्कालीन सेवा', hi: 'एम्बुलेंस व 108 आपातकालीन सेवा' },
    description: {
      en: 'Direct drop-off portico coordinated with hospital emergency triage and Maharashtra 108 EMS ambulance helpline.',
      mr: 'आपत्कालीन विभागाजवळ रुग्णवाहिका मार्ग व महाराष्ट्र १०८ रुग्णवाहिका सेवेशी समन्वय.',
      hi: 'आपातकालीन विभाग के पास एम्बुलेंस प्रवेश और महाराष्ट्र 108 आपातकालीन सेवा से समन्वय।',
    },
  },
]

export const complaintCategoriesList: {
  id: string
  label: LocalizedText
}[] = [
  { id: 'billing', label: { en: 'Billing & Rate Transparency', mr: 'बिलिंग व दर पारदर्शकता', hi: 'बिलिंग और दर पारदर्शिता' } },
  { id: 'clinical', label: { en: 'Clinical Care & Nursing Support', mr: 'वैद्यकीय सेवा व नर्सिंग देखभाल', hi: 'चिकित्सा और नर्सिंग देखभाल' } },
  { id: 'communication', label: { en: 'Staff Conduct & Communication', mr: 'कर्मचारी संवाद व वर्तणूक', hi: 'स्टाफ व्यवहार और संवाद' } },
  { id: 'cleanliness', label: { en: 'Cleanliness, Hygiene & Facilities', mr: 'स्वच्छता व रुग्णालय सुविधा', hi: 'स्वच्छता और अस्पताल सुविधाएं' } },
  { id: 'records', label: { en: 'Medical Records & Discharge Summary', mr: 'वैद्यकीय नोंदी व डिस्चार्ज समरी', hi: 'मेडिकल रिकॉर्ड और डिस्चार्ज सारांश' } },
  { id: 'other', label: { en: 'Other Patient Feedback / Grievance', mr: 'इतर तक्रार किंवा सूचना', hi: 'अन्य शिकायत या सुझाव' } },
]

/**
 * Schema prepared strictly for a future authenticated internal compliance module (Part 12).
 * Never displayed publicly on unauthenticated routes.
 */
export const internalComplianceSchemaTemplate: InternalComplianceRecord[] = [
  {
    id: 'ic-hospital-reg',
    requirement: 'Hospital Registration',
    documentStatus: 'Awaiting hospital document upload',
    verificationStatus: 'Pending',
    expiryDate: null,
    lastUpdatedDate: null,
  },
  {
    id: 'ic-fire-noc',
    requirement: 'Fire NOC',
    documentStatus: 'Awaiting hospital document upload',
    verificationStatus: 'Pending',
    expiryDate: null,
    lastUpdatedDate: null,
  },
  {
    id: 'ic-bmw-auth',
    requirement: 'Biomedical Waste Authorization',
    documentStatus: 'Awaiting hospital document upload',
    verificationStatus: 'Pending',
    expiryDate: null,
    lastUpdatedDate: null,
  },
  {
    id: 'ic-mpcb',
    requirement: 'Applicable MPCB Compliance',
    documentStatus: 'Awaiting hospital document upload',
    verificationStatus: 'Pending',
    expiryDate: null,
    lastUpdatedDate: null,
  },
  {
    id: 'ic-doctor-reg',
    requirement: 'Doctor Registration Verification',
    documentStatus: 'Sample placeholders active',
    verificationStatus: 'Pending',
    expiryDate: null,
    lastUpdatedDate: null,
  },
  {
    id: 'ic-pcpndt',
    requirement: 'Applicable PCPNDT Documentation',
    documentStatus: 'Verify service applicability',
    verificationStatus: 'Not Applicable',
    expiryDate: null,
    lastUpdatedDate: null,
  },
  {
    id: 'ic-aerb',
    requirement: 'Applicable AERB Documentation',
    documentStatus: 'Verify imaging unit applicability',
    verificationStatus: 'Not Applicable',
    expiryDate: null,
    lastUpdatedDate: null,
  },
  {
    id: 'ic-tariff',
    requirement: 'Treatment Price List Updates',
    documentStatus: 'Pending hospital fee table',
    verificationStatus: 'Pending',
    expiryDate: null,
    lastUpdatedDate: null,
  },
  {
    id: 'ic-rights',
    requirement: 'Patient Rights Display',
    documentStatus: 'Multilingual charter configured',
    verificationStatus: 'Verified',
    expiryDate: null,
    lastUpdatedDate: null,
  },
  {
    id: 'ic-grievance',
    requirement: 'Complaint Management',
    documentStatus: 'Pending grievance desk backend hookup',
    verificationStatus: 'Pending',
    expiryDate: null,
    lastUpdatedDate: null,
  },
]
