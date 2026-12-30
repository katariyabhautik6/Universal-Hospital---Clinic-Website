import type {
  DemoBillComponentTemplate,
  DetailedPriceItem,
  EstimatorAddonOption,
  LocalizedText,
  MultilingualFaqItem,
  RoomCategoryOption,
  SurgeryCategory,
  SurgeryGuideItem,
  TreatmentGuideItem,
  WorkflowStageItem,
} from '@/types/hospital.types'

/**
 * Editable sample Treatment, Surgery, Billing Transparency, OT, Admission/Discharge,
 * and Insurance guidance strictly aligned with confirmed hospital departments.
 *
 * IMPORTANT:
 * - No real medical prices are invented: all `approvedCostInr` / `approvedPriceInr`
 *   default to `null`, rendering "Please contact the hospital for current pricing."
 * - `demoEstimateInr` / `demoUnitPrice` are ONLY used when explicitly inside
 *   clearly labelled DEMO calculators or when the user toggles Demo Preview.
 * - Replace every template with hospital-approved medical and tariff data before launch.
 */

export const contactForPriceText: LocalizedText = {
  en: 'Please contact the hospital for current pricing.',
  mr: 'सध्याच्या दरांसाठी कृपया रुग्णालयाशी संपर्क साधा.',
  hi: 'वर्तमान शुल्क के लिए कृपया अस्पताल से संपर्क करें।',
}

export const finalEstimateDisclaimerText: LocalizedText = {
  en: "Your final treatment cost may vary depending on your medical condition, investigations, treatment plan and doctor's assessment. Please confirm the final estimate with the hospital.",
  mr: 'तुमचा अंतिम उपचार खर्च रुग्णाची वैद्यकीय स्थिती, तपासण्या, उपचार योजना आणि डॉक्टरांच्या मूल्यांकनानुसार बदलू शकतो. कृपया रुग्णालयाकडून अंतिम अंदाज निश्चित करून घ्या.',
  hi: 'आपकी अंतिम उपचार लागत आपकी चिकित्सीय स्थिति, जांचों, उपचार योजना और डॉक्टर के आकलन के अनुसार बदल सकती है। कृपया अस्पताल से अंतिम अनुमान की पुष्टि करें।',
}

export const surgeryCategoryLabels: Record<SurgeryCategory, LocalizedText> = {
  'Minor Surgery': { en: 'Minor Surgery', mr: 'लघु शस्त्रक्रिया (Minor)', hi: 'लघु सर्जरी (Minor)' },
  'Major Surgery': { en: 'Major Surgery', mr: 'मोठी शस्त्रक्रिया (Major)', hi: 'बड़ी सर्जरी (Major)' },
  'Day-care Surgery': { en: 'Day-care Surgery', mr: 'डे-केअर शस्त्रक्रिया', hi: 'डे-केयर सर्जरी' },
  'Emergency Surgery': { en: 'Emergency Surgery', mr: 'आपत्कालीन शस्त्रक्रिया', hi: 'आपातकालीन सर्जरी' },
  'Elective Surgery': { en: 'Elective Surgery', mr: 'नियोजित (Elective) शस्त्रक्रिया', hi: 'नियोजित (Elective) सर्जरी' },
}

/** Treatments organized strictly by departments configured in `hospitalDepartments`. */
export const hospitalTreatments: TreatmentGuideItem[] = [
  {
    slug: 'cardiac-risk-ecg-evaluation',
    departmentSlug: 'cardiology',
    departmentName: { en: 'Cardiology', mr: 'हृदयरोग विभाग', hi: 'हृदय रोग विभाग' },
    name: {
      en: 'Cardiac Screening & Hypertension Management',
      mr: 'हृदय तपासणी व रक्तदाब व्यवस्थापन (नमुना)',
      hi: 'हृदय जांच और रक्तचाप प्रबंधन (सैंपल)',
    },
    whatIsIt: {
      en: 'A structured outpatient clinical evaluation using medical history, blood pressure assessment, 12-lead ECG, and physician review.',
      mr: 'वैद्यकीय इतिहास, रक्तदाब तपासणी, ईसीजी (ECG) आणि तज्ज्ञ डॉक्टरांच्या सल्ल्याने केलेली हृदय आरोग्य तपासणी.',
      hi: 'चिकित्सा इतिहास, रक्तचाप जांच, 12-लीड ईसीजी (ECG) और विशेषज्ञ डॉक्टर समीक्षा द्वारा हृदय मूल्यांकन।',
    },
    whyRequired: {
      en: 'Helps evaluate chest discomfort, high blood pressure, palpitations, cholesterol risks, or routine preventive heart health.',
      mr: 'छातीत अस्वस्थता, उच्च रक्तदाब, धडधडणे किंवा प्रतिबंधात्मक हृदय तपासणीसाठी आवश्यक असते.',
      hi: 'सीने में बेचैनी, उच्च रक्तचाप, धड़कन अनियमितता या नियमित हृदय जांच के आकलन के लिए उपयोगी है।',
    },
    commonSymptoms: [
      { en: 'Persistent high blood pressure or dizziness', mr: 'सतत उच्च रक्तदाब किंवा चक्कर येणे', hi: 'लगातार उच्च रक्तचाप या चक्कर आना' },
      { en: 'Shortness of breath during routine exertion', mr: 'थोडे चालल्यावरही दम लागणे', hi: 'सामान्य गतिविधि में सांस फूलना' },
      { en: 'Palpitations or chest heaviness (seek urgent ER if acute)', mr: 'छातीत धडधडणे किंवा जडपणा', hi: 'धड़कन तेज होना या सीने में भारीपन' },
    ],
    howPerformed: {
      en: 'Includes resting vitals check, 12-lead surface ECG electrodes placement (painless 5-minute test), and cardiologist consultation.',
      mr: 'विश्रांतीच्या स्थितीत ईसीजी (५ मिनिटांची वेदनारहित चाचणी) आणि हृदयरोगतज्ज्ञांशी सल्लामसलत.',
      hi: 'आराम की स्थिति में दर्दरहित 12-लीड ईसीजी जांच और कार्डियोलॉजिस्ट परामर्श।',
    },
    preparation: {
      en: 'Bring past ECG traces, blood test reports, and daily medication list. Avoid heavy caffeine immediately before ECG.',
      mr: 'मागील ईसीजी, रक्त तपासणी अहवाल व सध्याच्या औषधांची यादी सोबत ठेवा.',
      hi: 'पिछले ईसीजी, रक्त रिपोर्ट और दैनिक दवाइयों की सूची साथ लाएं।',
    },
    expectedRecovery: {
      en: 'Outpatient evaluation with no downtime; patients resume normal routine immediately unless advised further testing.',
      mr: 'बाह्यरुग्ण तपासणी असल्याने विश्रांतीची गरज नसते; तपासणीनंतर दैनंदिन कामकाज सुरू ठेवता येते.',
      hi: 'यह ओपीडी मूल्यांकन है; अतिरिक्त जांच की सलाह न होने पर मरीज तुरंत सामान्य दिनचर्या जारी रख सकते हैं।',
    },
    risksAndComplications: {
      en: 'Non-invasive surface ECG has minimal risk (rare mild skin sensitivity to electrode adhesive). Clinical plans depend on doctor review.',
      mr: 'बाह्य ईसीजी तपासणी सुरक्षित असते; पुढील उपचार डॉक्टरांच्या तपासणीवर अवलंबून असतात.',
      hi: 'बाह्य ईसीजी जांच सुरक्षित है; आगे का उपचार डॉक्टर के आकलन पर निर्भर करता है।',
    },
    consultationOptions: {
      en: 'In-person Cardiology OPD consultation (scheduled or referral).',
      mr: 'प्रत्यक्ष हृदयरोग बाह्यरुग्ण (OPD) तपासणी.',
      hi: 'प्रत्यक्ष कार्डियोलॉजी ओपीडी (OPD) परामर्श।',
    },
    approvedCostInr: null,
    demoEstimateInr: 1800,
    relatedDoctorId: 'dr-arjun-nair',
    isSample: true,
  },
  {
    slug: 'joint-arthritis-rehab-care',
    departmentSlug: 'orthopedics',
    departmentName: { en: 'Orthopedics', mr: 'अस्थिरोग विभाग', hi: 'हड्डी एवं जोड़ विभाग' },
    name: {
      en: 'Joint Pain & Arthritis Evaluation',
      mr: 'सांधेदुखी व संधिवात मूल्यांकन (नमुना)',
      hi: 'जोड़ों के दर्द और गठिया का मूल्यांकन (सैंपल)',
    },
    whatIsIt: {
      en: 'Comprehensive musculoskeletal examination assessing joint mobility, alignment, X-ray findings, and conservative or physiotherapy options.',
      mr: 'सांध्यांची हालचाल, एक्स-रे अहवाल आणि फिजिओथेरपी किंवा उपचारांच्या पर्यायांची अस्थिरोगतज्ज्ञ तपासणी.',
      hi: 'जोड़ों की गतिशीलता, एक्स-रे निष्कर्ष और फिजियोथेरेपी या उपचार विकल्पों की आर्थोपेडिक जांच।',
    },
    whyRequired: {
      en: 'Helps diagnose knee, shoulder, hip, or back pain, stiffness, or ligament strain before advising therapy or procedures.',
      mr: 'गुडघे, खांदे, कंबर दुखणे किंवा सांधे आखडणे यामागील कारण समजून योग्य उपचार ठरवण्यासाठी.',
      hi: 'घुटने, कंधे, कमर दर्द या अकड़न का कारण जानकर सही उपचार योजना तय करने के लिए।',
    },
    commonSymptoms: [
      { en: 'Joint swelling or morning stiffness', mr: 'सांध्यांवर सूज किंवा सकाळी आखडलेपणा', hi: 'जोड़ों में सूजन या सुबह की जकड़न' },
      { en: 'Pain while climbing stairs or standing', mr: 'जिना चढताना किंवा उभे राहताना वेदना', hi: 'सीढ़ियां चढ़ने या खड़े होने में दर्द' },
      { en: 'Post-injury joint instability', mr: 'दुखापतीनंतर सांध्यामध्ये कमकुवतपणा', hi: 'चोट के बाद जोड़ में अस्थिरता' },
    ],
    howPerformed: {
      en: 'Physical joint range-of-motion testing, gait check, digital X-ray review if advised, and structured mobility plan.',
      mr: 'सांध्यांच्या हालचालीची तपासणी, गरजेनुसार एक्स-रे समीक्षा आणि हालचाल सुधारण्याची योजना.',
      hi: 'शारीरिक गति परीक्षण, आवश्यकतानुसार एक्स-रे समीक्षा और गतिशीलता सुधार योजना।',
    },
    preparation: {
      en: 'Wear comfortable clothing allowing easy joint examination and carry any earlier X-ray or MRI films.',
      mr: 'तपासणीस सोपे कपडे घाला आणि मागील एक्स-रे किंवा एमआरआय अहवाल सोबत आणा.',
      hi: 'आरामदायक कपड़े पहनें और पुराने एक्स-रे या एमआरआय फिल्म साथ लाएं।',
    },
    expectedRecovery: {
      en: 'Varies by condition severity; physiotherapy and guided home exercises typically progress over several weeks.',
      mr: 'रुग्णाच्या स्थितीनुसार फिजिओथेरपी व व्यायामातून काही आठवड्यांत सुधारणा दिसू शकते.',
      hi: 'स्थिति की गंभीरता के अनुसार फिजियोथेरेपी और व्यायाम से सुधार में कुछ सप्ताह लग सकते हैं।',
    },
    risksAndComplications: {
      en: 'Physical examination carries no procedural risk; medication or targeted therapies are prescribed after allergy and kidney review.',
      mr: 'तपासणी सुरक्षित आहे; औषधे रुग्णाच्या संपूर्ण वैद्यकीय तपासणीनंतरच दिली जातात.',
      hi: 'शारीरिक जांच सुरक्षित है; दवाइयाँ मरीज की पूरी चिकित्सा समीक्षा के बाद ही दी जाती हैं।',
    },
    consultationOptions: {
      en: 'Orthopedic OPD consultation coordinated with Physiotherapy.',
      mr: 'अस्थिरोग OPD व फिजिओथेरपी विभाग समन्वय.',
      hi: 'आर्थोपेडिक ओपीडी और फिजियोथेरेपी समन्वित परामर्श।',
    },
    approvedCostInr: null,
    demoEstimateInr: 2200,
    relatedDoctorId: 'dr-rohan-malhotra',
    isSample: true,
  },
  {
    slug: 'migraine-neurological-assessment',
    departmentSlug: 'neurology',
    departmentName: { en: 'Neurology', mr: 'मेंदू व मज्जारज्जू विभाग', hi: 'न्यूरोलॉजी विभाग' },
    name: {
      en: 'Migraine & Nerve Symptom Assessment',
      mr: 'मायग्रेन व मज्जातंतू तपासणी (नमुना)',
      hi: 'माइग्रेन और नस संबंधी लक्षण आकलन (सैंपल)',
    },
    whatIsIt: {
      en: 'Neurological clinical evaluation for recurring headaches, numbness, tingling, balance changes, or memory concerns.',
      mr: 'वारंवार डोकेदुखी, मुंग्या येणे, तोल जाणे किंवा स्मरणशक्तीच्या तक्रारींसाठी मेंदू व मज्जातंतू तपासणी.',
      hi: 'बार-बार सिरदर्द, सुन्नपन, झुनझुनी या संतुलन संबंधी समस्याओं के लिए न्यूरोलॉजिकल जांच।',
    },
    whyRequired: {
      en: 'Distinguishes migraine patterns from tension headaches, nerve compression, or conditions needing brain imaging.',
      mr: 'मायग्रेन व इतर डोकेदुखी किंवा नस दाबली जाण्याचे कारण ओळखण्यासाठी आवश्यक.',
      hi: 'माइग्रेन, नस दबाव या इमेजिंग की आवश्यकता वाली स्थितियों की पहचान करने के लिए।',
    },
    commonSymptoms: [
      { en: 'Throbbing headache with light sensitivity', mr: 'तीव्र डोकेदुखी आणि प्रकाशाचा त्रास', hi: 'तेज सिरदर्द और रोशनी से परेशानी' },
      { en: 'Tingling or numbness in hands or feet', mr: 'हात-पायांना मुंग्या येणे किंवा बधिरपणा', hi: 'हाथों या पैरों में सुन्नपन या झुनझुनी' },
    ],
    howPerformed: {
      en: 'Detailed cranial nerve, reflex, coordination, and sensation check by a specialist neurologist.',
      mr: 'न्यूरोलॉजिस्टद्वारे मज्जातंतू, प्रतिक्षिप्त क्रिया (Reflexes) आणि संतुलनाची तपासणी.',
      hi: 'न्यूरोलॉजिस्ट द्वारा नसों, रिफ्लेक्स और समन्वय का विस्तृत परीक्षण।',
    },
    preparation: {
      en: 'Maintain a headache/symptom diary noting triggers, duration, and prior medications.',
      mr: 'डोकेदुखीची वारंवारता, वेळ आणि घेतलेल्या औषधांची नोंद सोबत ठेवा.',
      hi: 'सिरदर्द की आवृत्ति, अवधि और पिछली दवाइयों की डायरी साथ रखें।',
    },
    expectedRecovery: {
      en: 'Guided preventive medication and trigger management evaluated over scheduled neurology follow-ups.',
      mr: 'औषधोपचार व जीवनशैलीतील बदलांचा आढावा पुढील फॉलो-अप भेटींमध्ये घेतला जातो.',
      hi: 'दवा और जीवनशैली सुधार का मूल्यांकन नियमित फॉलो-अप में किया जाता है।',
    },
    risksAndComplications: {
      en: 'Clinical assessment is non-invasive; any imaging (CT/MRI) is ordered only where medically indicated.',
      mr: 'तपासणी पूर्णतः सुरक्षित असून आवश्यक असल्यासच स्कॅन सुचवले जातात.',
      hi: 'क्लिनिकल जांच गैर-आक्रामक है; इमेजिंग केवल चिकित्सीय आवश्यकता होने पर ही की जाती है।',
    },
    consultationOptions: {
      en: 'Neurology OPD consultation (In-person).',
      mr: 'प्रत्यक्ष न्यूरोलॉजी OPD सल्लामसलत.',
      hi: 'प्रत्यक्ष न्यूरोलॉजी ओपीडी परामर्श।',
    },
    approvedCostInr: null,
    demoEstimateInr: 2500,
    relatedDoctorId: 'dr-elena-reyes',
    isSample: true,
  },
  {
    slug: 'diabetes-metabolic-care',
    departmentSlug: 'general-medicine',
    departmentName: { en: 'General Medicine', mr: 'सामान्य औषधोपचार विभाग', hi: 'सामान्य चिकित्सा विभाग' },
    name: {
      en: 'Comprehensive Diabetes & Thyroid Care',
      mr: 'मधुमेह व थायरॉईड व्यवस्थापन (नमुना)',
      hi: 'मधुमेह और थायराइड प्रबंधन (सैंपल)',
    },
    whatIsIt: {
      en: 'Ongoing medical care coordinating blood sugar monitoring, HbA1c/thyroid evaluation, nutrition counselling, and complication screening.',
      mr: 'रक्तातील साखर, HbA1c व थायरॉईड तपासणी, आहार मार्गदर्शन आणि नियमित आरोग्य तपासणी कार्यक्रम.',
      hi: 'ब्लड शुगर, HbA1c, थायराइड जांच, आहार सलाह और जटिलता स्क्रीनिंग आधारित उपचार।',
    },
    whyRequired: {
      en: 'Helps maintain stable metabolic levels and reduce long-term eye, kidney, nerve, or cardiovascular risks.',
      mr: 'रक्तातील साखर नियंत्रणात ठेवून डोळे, किडनी व हृदयाचे संरक्षण करण्यासाठी उपयुक्त.',
      hi: 'मेटाबॉलिक स्तर स्थिर रखने और आंख, किडनी व हृदय जोखिम कम करने के लिए आवश्यक।',
    },
    commonSymptoms: [
      { en: 'Increased thirst, fatigue, or unexplained weight changes', mr: 'अति तहान, थकवा किंवा वजनात अचानक बदल', hi: 'अधिक प्यास, थकान या वजन में बदलाव' },
      { en: 'Fluctuating fasting or post-meal blood glucose', mr: 'उपाशी पोटी व जेवणानंतरची साखर कमी-जास्त होणे', hi: 'फास्टिंग या भोजन के बाद शुगर का उतार-चढ़ाव' },
    ],
    howPerformed: {
      en: 'Fasting/post-prandial blood draw, clinical vital check, foot/nerve screening, and tailored physician plan.',
      mr: 'रक्त तपासणी, शारीरिक तपासणी व डॉक्टरांकडून औषध आणि आहार नियोजन.',
      hi: 'रक्त परीक्षण, शारीरिक जांच और चिकित्सक द्वारा दवा व आहार योजना।',
    },
    preparation: {
      en: 'Confirm with the laboratory whether 8–10 hours fasting is required prior to blood sampling.',
      mr: 'रक्त तपासणीपूर्वी ८–१० तास उपाशी राहावे का याची खात्री प्रयोगशाळेशी करा.',
      hi: 'रक्त जांच से पहले 8–10 घंटे खाली पेट रहने की पुष्टि लैब से करें।',
    },
    expectedRecovery: {
      en: 'Long-term preventive wellness program monitored at 1-to-3 month intervals.',
      mr: 'नियमित १ ते ३ महिन्यांच्या अंतराने तपासणी करून आरोग्य स्थिर ठेवले जाते.',
      hi: 'यह दीर्घकालिक देखभाल योजना है जिसकी समीक्षा 1–3 महीने के अंतराल पर की जाती है।',
    },
    risksAndComplications: {
      en: 'Low blood sugar (hypoglycemia) precautions and medication side-effects are explained clearly during visits.',
      mr: 'शुगर कमी होण्याची लक्षणे व औषधांची योग्य वेळ याबाबत स्पष्ट मार्गदर्शन केले जाते.',
      hi: 'लो शुगर के लक्षण और दवाइयों की सावधानियाँ परामर्श के दौरान स्पष्ट बताई जाती हैं।',
    },
    consultationOptions: {
      en: 'Internal Medicine OPD & Preventive Checkup Desk.',
      mr: 'जनरल मेडिसिन OPD व प्रतिबंधात्मक तपासणी कक्ष.',
      hi: 'जनरल मेडिसिन ओपीडी और निवारक स्वास्थ्य डेस्क।',
    },
    approvedCostInr: null,
    demoEstimateInr: 1400,
    relatedDoctorId: 'dr-vikramaditya-joshi',
    isSample: true,
  },
  {
    slug: 'pediatric-growth-immunization',
    departmentSlug: 'pediatrics',
    departmentName: { en: 'Pediatrics', mr: 'बालरोग विभाग', hi: 'बाल रोग विभाग' },
    name: {
      en: 'Child Growth, Nutrition & Immunization Review',
      mr: 'बाल विकास, पोषण व लसीकरण तपासणी (नमुना)',
      hi: 'बाल विकास, पोषण और टीकाकरण समीक्षा (सैंपल)',
    },
    whatIsIt: {
      en: 'Routine child wellness check tracking height/weight milestones, nutritional balance, and age-appropriate vaccination schedules.',
      mr: 'मुलांची उंची, वजन, वाढीचे टप्पे, पोषण आणि लसीकरण वेळापत्रकाची बालरोगतज्ज्ञ तपासणी.',
      hi: 'बच्चों की लंबाई, वजन, पोषण और आयु-अनुसार टीकाकरण की नियमित बाल रोग जांच।',
    },
    whyRequired: {
      en: 'Supports early childhood development, timely fever/infection evaluation, and recommended preventive immunizations.',
      mr: 'लहान मुलांच्या निरोगी वाढीसाठी, आजारांवर वेळेत उपचारासाठी आणि प्रतिबंधात्मक लसीकरणासाठी.',
      hi: 'बच्चों के स्वस्थ विकास, समय पर संक्रमण जांच और निवारक टीकाकरण के लिए आवश्यक।',
    },
    commonSymptoms: [
      { en: 'Scheduled childhood immunization milestones', mr: 'नियोजित बाल लसीकरण टप्पे', hi: 'निर्धारित बाल टीकाकरण समय' },
      { en: 'Recurrent cough, fever, or appetite changes', mr: 'वारंवार खोकला, ताप किंवा भूक कमी होणे', hi: 'बार-बार खांसी, बुखार या भूख में कमी' },
    ],
    howPerformed: {
      en: 'Gentle pediatric physical check, growth chart plotting, and vaccine card verification.',
      mr: 'मुलांची सौम्य तपासणी, वाढीचा आलेख नोंद व लसीकरण कार्ड तपासणी.',
      hi: 'बाल रोग विशेषज्ञ द्वारा सौम्य जांच, ग्रोथ चार्ट समीक्षा और टीकाकरण कार्ड मिलान।',
    },
    preparation: {
      en: 'Always bring the child’s previous vaccination record booklet and growth card.',
      mr: 'मुलाचे मागील लसीकरण कार्ड व आरोग्य पुस्तिका सोबत आणा.',
      hi: 'बच्चे की पिछली टीकाकरण पुस्तिका और ग्रोथ कार्ड हमेशा साथ लाएं।',
    },
    expectedRecovery: {
      en: 'Routine outpatient visit; mild temporary warmth at injection site may follow vaccination.',
      mr: 'नियमित बाह्यरुग्ण भेट; लसीकरणानंतर इंजेक्शनच्या जागी सौम्य सूज किंवा हलका ताप येऊ शकतो.',
      hi: 'सामान्य ओपीडी विजिट; टीकाकरण के बाद हल्का बुखार या सूजन अस्थायी हो सकती है।',
    },
    risksAndComplications: {
      en: 'Allergy screening and post-vaccine observation instructions are provided prior to administration.',
      mr: 'लसीकरणापूर्वी ॲलर्जीची चौकशी व नंतरची काळजी याबाबत माहिती दिली जाते.',
      hi: 'टीकाकरण से पहले एलर्जी जांच और बाद की देखभाल के निर्देश दिए जाते हैं।',
    },
    consultationOptions: {
      en: 'Pediatric OPD Wellness & Immunization Clinic.',
      mr: 'बालरोग OPD व लसीकरण कक्ष.',
      hi: 'बाल रोग ओपीडी और टीकाकरण क्लिनिक।',
    },
    approvedCostInr: null,
    demoEstimateInr: 1100,
    relatedDoctorId: 'dr-ananya-kulkarni',
    isSample: true,
  },
  {
    slug: 'ent-sinus-hearing-care',
    departmentSlug: 'ent',
    departmentName: { en: 'ENT', mr: 'कान-नाक-घसा विभाग', hi: 'ईएनटी (कान-नाक-गला) विभाग' },
    name: {
      en: 'Sinusitis, Ear Care & Throat Evaluation',
      mr: 'सायनस, कान व घसा तपासणी (नमुना)',
      hi: 'साइनस, कान और गले की जांच (सैंपल)',
    },
    whatIsIt: {
      en: 'Specialist clinical assessment of ear fullness, hearing difficulty, nasal blockage, recurrent tonsillitis, or sinus headaches.',
      mr: 'कान दुखणे, ऐकण्यास त्रास, नाक चोंदणे, सायनस किंवा घशाच्या तक्रारींसाठी ENT तज्ज्ञ तपासणी.',
      hi: 'कान भारी लगना, सुनने में कमी, नाक बंद या साइनस व गले की समस्याओं की ईएनटी जांच।',
    },
    whyRequired: {
      en: 'Identifies earwax impaction, middle-ear infections, allergic rhinitis, or sinus inflammation safely.',
      mr: 'कानातील मळ, संसर्ग, सायनस किंवा ॲलर्जीचे निदान करून अचूक उपचार ठरवण्यासाठी.',
      hi: 'कान के मैल, संक्रमण, एलर्जी या साइनस सूजन का सुरक्षित निदान करने के लिए।',
    },
    commonSymptoms: [
      { en: 'Blocked ear sensation or muffled hearing', mr: 'कान बंद होणे किंवा कमी ऐकू येणे', hi: 'कान बंद लगना या कम सुनाई देना' },
      { en: 'Facial pressure around eyes/forehead or sore throat', mr: 'डोळ्यांभोवती जडपणा किंवा घसा दुखणे', hi: 'चेहरे पर दबाव या गले में दर्द' },
    ],
    howPerformed: {
      en: 'Otoscopic ear examination, nasal/throat inspection, and gentle wax removal or targeted medical therapy if needed.',
      mr: 'ओटोस्कोपद्वारे कान, नाक व घशाची तपासणी आणि गरजेनुसार सुरक्षित उपचार.',
      hi: 'ओटोस्कोप द्वारा कान, नाक और गले का परीक्षण तथा आवश्यकतानुसार उपचार।',
    },
    preparation: {
      en: 'Avoid putting cotton swabs or unprescribed ear drops before your ENT consultation.',
      mr: 'तपासणीपूर्वी कानात काड्या किंवा डॉक्टरांच्या सल्ल्याशिवाय थेंब टाकणे टाळा.',
      hi: 'जांच से पहले कान में रुई या बिना सलाह के ड्रॉप्स न डालें।',
    },
    expectedRecovery: {
      en: 'Outpatient evaluation with prompt relief following appropriate ear/nasal care.',
      mr: 'बाह्यरुग्ण तपासणीनंतर त्वरित दैनंदिन कामे करता येतात.',
      hi: 'ओपीडी जांच के बाद मरीज तुरंत सामान्य दिनचर्या कर सकते हैं।',
    },
    risksAndComplications: {
      en: 'Routine examination is gentle; delicate procedures are performed only under direct specialist visualization.',
      mr: 'सर्व तपासण्या तज्ज्ञ डॉक्टरांच्या देखरेखीखाली सौम्य पद्धतीने केल्या जातात.',
      hi: 'सभी जांचें विशेषज्ञ डॉक्टर की सीधी देखरेख में सौम्यता से की जाती हैं।',
    },
    consultationOptions: {
      en: 'ENT Outpatient Consultation Suite.',
      mr: 'कान-नाक-घसा OPD कक्ष.',
      hi: 'ईएनटी ओपीडी परामर्श कक्ष।',
    },
    approvedCostInr: null,
    demoEstimateInr: 1300,
    isSample: true,
  },
]

/** Surgeries organized strictly across existing hospital specialties & all 5 surgery categories. */
export const hospitalSurgeries: SurgeryGuideItem[] = [
  {
    slug: 'daycare-cataract-ent-endoscopy',
    departmentSlug: 'ent',
    specialtyName: { en: 'ENT', mr: 'कान-नाक-घसा शस्त्रक्रिया', hi: 'ईएनटी सर्जरी' },
    category: 'Day-care Surgery',
    name: {
      en: 'Diagnostic Nasal Endoscopy / Minor Day-Care Procedure',
      mr: 'नाकाची एंडोस्कोपी / डे-केअर शस्त्रक्रिया (नमुना)',
      hi: 'डायग्नोस्टिक नेज़ल एंडोस्कोपी / डे-केयर प्रक्रिया (सैंपल)',
    },
    purpose: {
      en: 'Visualizes nasal passages and sinus openings to evaluate chronic blockage, polyps, or persistent sinusitis.',
      mr: 'दीर्घकालीन नाक चोंदणे, सायनस किंवा मांस वाढणे तपासण्यासाठी नाकातील मार्गांची पाहणी.',
      hi: 'पुराने साइनस, नाक बंद या पॉलिप की समस्या देखने के लिए नाक के मार्गों का परीक्षण।',
    },
    howItWorks: {
      en: 'A slim, sterilized endoscope is gently guided into the nasal passage under local decongestant spray.',
      mr: 'स्थानिक स्प्रे लावून निर्जंतुक केलेल्या सूक्ष्म एंडोस्कोपद्वारे नाकातील भागाची तपासणी केली जाते.',
      hi: 'स्थानीय स्प्रे के बाद सूक्ष्म कीटाणुरहित एंडोस्कोप से नाक के भीतर की सुरक्षित जांच की जाती है।',
    },
    preOpPreparation: {
      en: 'Share history of nosebleeds, blood thinners, or nasal spray allergies prior to the procedure.',
      mr: 'रक्त पातळ करणाऱ्या गोळ्या किंवा ॲलर्जीची माहिती डॉक्टरांना आधी द्या.',
      hi: 'प्रक्रिया से पहले खून पतला करने की दवा या एलर्जी की जानकारी डॉक्टर को दें।',
    },
    anaesthesiaInfo: {
      en: 'Typically uses topical local anaesthetic / decongestant nasal spray (no general anaesthesia required for diagnostic check).',
      mr: 'सामान्यतः स्थानिक भूल देणारा स्प्रे वापरला जातो.',
      hi: 'आमतौर पर स्थानीय एनेस्थेटिक स्प्रे का उपयोग किया जाता है।',
    },
    recoveryProcess: {
      en: 'Same-day discharge after brief observation; mild nasal tingling subsides within a few hours.',
      mr: 'थोड्या विश्रांतीनंतर त्याच दिवशी घरी जाता येते.',
      hi: 'थोड़ी निगरानी के बाद उसी दिन छुट्टी मिल जाती है।',
    },
    possibleRisks: {
      en: 'Mild temporary nasal irritation or minor spotting; clinician reviews all precautions beforehand.',
      mr: 'नाकात थोडी जळजळ होऊ शकते; सर्व सूचना आधीच दिल्या जातात.',
      hi: 'हल्की अस्थायी जलन या मामूली स्राव हो सकता है; डॉक्टर पहले सभी सावधानियाँ बताते हैं।',
    },
    hospitalStayInfo: {
      en: 'Day-care (typically few hours; confirm exact hours with clinical team).',
      mr: 'डे-केअर (काही तास; वेळेची खात्री रुग्णालयाशी करा).',
      hi: 'डे-केयर (कुछ घंटे; सही समय क्लिनिकल टीम से पुष्टि करें)।',
    },
    approvedCostInr: null,
    demoEstimateInr: 4500,
    isSample: true,
  },
  {
    slug: 'orthopedic-fracture-fixation-major',
    departmentSlug: 'orthopedics',
    specialtyName: { en: 'Orthopedics', mr: 'अस्थिरोग शस्त्रक्रिया', hi: 'ऑर्थोपेडिक सर्जरी' },
    category: 'Major Surgery',
    name: {
      en: 'Fracture Reduction & Internal Fixation',
      mr: 'अस्थिभंग (Fracture) शस्त्रक्रिया व फिक्सेशन (नमुना)',
      hi: 'फ्रैक्चर रिडक्शन और फिक्सेशन सर्जरी (सैंपल)',
    },
    purpose: {
      en: 'Realigns and stabilizes complex bone fractures to restore proper anatomical healing and joint function.',
      mr: 'तुटलेले हाड योग्य स्थितीत जोडून स्थिर ठेवण्यासाठी व सांध्याची हालचाल पूर्ववत करण्यासाठी.',
      hi: 'टूटी हुई हड्डी को सही संरेखण में स्थिर कर सामान्य कार्यक्षमता बहाल करने के लिए।',
    },
    howItWorks: {
      en: 'Performed inside an Operation Theatre where bone fragments are aligned and secured with medical-grade implants as determined by the surgeon.',
      mr: 'ऑपरेशन थिएटरमध्ये हाडाचे तुकडे योग्य जागी बसवून वैद्यकीय इम्प्लांट्सच्या साहाय्याने स्थिर केले जातात.',
      hi: 'ऑपरेशन थिएटर में हड्डी के हिस्सों को सही स्थान पर बैठाकर सर्जन द्वारा तय इम्प्लांट से स्थिर किया जाता है।',
    },
    preOpPreparation: {
      en: 'Blood investigations, ECG, chest evaluation, fasting prior to anaesthesia, and signed informed consent.',
      mr: 'रक्त तपासण्या, ईसीजी, भुलतज्ज्ञ तपासणी, शस्त्रक्रियेपूर्वी उपाशी राहणे व लिखित संमती.',
      hi: 'रक्त जांच, ईसीजी, एनेस्थीसिया फिटनेस मूल्यांकन, उपवास और सूचित लिखित सहमति।',
    },
    anaesthesiaInfo: {
      en: 'Regional spinal/nerve block or general anaesthesia determined during Pre-Anaesthetic Checkup (PAC).',
      mr: 'स्पायनल, नर्व्ह ब्लॉक किंवा पूर्ण भूल (PAC तपासणीनंतर निश्चित केले जाते).',
      hi: 'स्पाइनल, नर्व ब्लॉक या जनरल एनेस्थीसिया (PAC जांच के बाद तय)।',
    },
    recoveryProcess: {
      en: 'Inpatient monitoring, pain management, limb elevation, and graded physiotherapy rehabilitation.',
      mr: 'रुग्णालयात देखरेख, वेदना नियंत्रण व टप्प्याटप्प्याने फिजिओथेरपी पुनर्वसन.',
      hi: 'अस्पताल में निगरानी, दर्द प्रबंधन और चरणबद्ध फिजियोथेरेपी पुनर्वास।',
    },
    possibleRisks: {
      en: 'General surgical risks include infection, bleeding, stiffness, or implant irritation; individualized risks are discussed prior to consent.',
      mr: 'संसर्ग, रक्तस्त्राव किंवा कडकपणा यांसारखे धोके डॉक्टरांकडून संमतीपूर्वी समजावून सांगितले जातात.',
      hi: 'संक्रमण, रक्तस्राव या जकड़न जैसे जोखिम डॉक्टर सहमति से पहले विस्तार से समझाते हैं।',
    },
    hospitalStayInfo: {
      en: 'Inpatient admission required; stay duration depends on fracture type and clinical recovery.',
      mr: 'आंतररुग्ण (IPD) भरती आवश्यक; कालावधी रुग्णाच्या सुधारणेवर अवलंबून असतो.',
      hi: 'अस्पताल में भर्ती आवश्यक; अवधि फ्रैक्चर और रिकवरी के आधार पर डॉक्टर तय करते हैं।',
    },
    approvedCostInr: null,
    demoEstimateInr: 42000,
    relatedDoctorId: 'dr-rohan-malhotra',
    isSample: true,
  },
  {
    slug: 'dental-minor-surgical-extraction',
    departmentSlug: 'dentistry',
    specialtyName: { en: 'Dentistry', mr: 'दंत शस्त्रक्रिया', hi: 'दंत सर्जरी' },
    category: 'Minor Surgery',
    name: {
      en: 'Impacted Tooth / Minor Oral Surgical Removal',
      mr: 'दंत शल्यचिकित्सा / अक्कलदाढ काढणे (नमुना)',
      hi: 'इम्पैक्टेड दांत / लघु ओरल सर्जरी (सैंपल)',
    },
    purpose: {
      en: 'Safely removes severely decayed or impacted wisdom teeth causing pain, swelling, or adjacent tooth pressure.',
      mr: 'वेदना किंवा सूज आणणारा किडलेला किंवा अडकलेला दात (अक्कलदाढ) सुरक्षितपणे काढण्यासाठी.',
      hi: 'दर्द या सूजन पैदा करने वाले अक्ल दाढ़ या फंसे हुए दांत को सुरक्षित निकालने के लिए।',
    },
    howItWorks: {
      en: 'After dental X-ray evaluation and local numbing, the dentist gently frees and removes the tooth and places sutures if required.',
      mr: 'डेंटल एक्स-रे आणि स्थानिक बधिरतेनंतर दात हळुवारपणे काढला जातो व गरज असल्यास टाके घातले जातात.',
      hi: 'डेंटल एक्स-रे और लोकल एनेस्थीसिया के बाद दांत को सावधानी से निकाला जाता है।',
    },
    preOpPreparation: {
      en: 'Inform the dentist about diabetes, hypertension, or blood-thinning medications; have a light meal before local anaesthesia.',
      mr: 'मधुमेह, बीपी किंवा रक्त पातळ होण्याच्या औषधांची माहिती आधी द्या.',
      hi: 'मधुमेह, बीपी या खून पतला करने की दवा की जानकारी पहले दें।',
    },
    anaesthesiaInfo: {
      en: 'Local dental infiltration or nerve block anaesthesia (patient remains awake and comfortable).',
      mr: 'केवळ दाताच्या भागात स्थानिक भूल दिली जाते.',
      hi: 'केवल स्थानीय दंत एनेस्थीसिया दिया जाता है।',
    },
    recoveryProcess: {
      en: 'Soft diet for 2–3 days, ice compress as guided, gentle saline rinses after 24 hours, and suture check if placed.',
      mr: '२–३ दिवस मऊ आहार, बर्फाचा शेक व २४ तासांनंतर कोमट मिठाच्या पाण्याच्या गुळण्या.',
      hi: '2–3 दिन नरम आहार, बर्फ सिकाई और 24 घंटे बाद हल्के गुनगुने नमक पानी के कुल्ले।',
    },
    possibleRisks: {
      en: 'Temporary swelling, mild jaw stiffness, or dry socket if post-op instructions are not followed.',
      mr: 'काही दिवस हलकी सूज किंवा जबड्यात ताण जाणवू शकतो.',
      hi: 'अस्थायी सूजन या जबड़े में हल्की जकड़न हो सकती है।',
    },
    hospitalStayInfo: {
      en: 'Outpatient / Minor OT slot (return home immediately after procedure).',
      mr: 'बाह्यरुग्ण / मायनर प्रक्रिया (उपचारानंतर लगेच घरी जाता येते).',
      hi: 'ओपीडी / माइनर प्रक्रिया (तुरंत घर जा सकते हैं)।',
    },
    approvedCostInr: null,
    demoEstimateInr: 3500,
    isSample: true,
  },
  {
    slug: 'emergency-trauma-wound-stabilization',
    departmentSlug: 'emergency-medicine',
    specialtyName: { en: 'Emergency Medicine', mr: 'आपत्कालीन शस्त्रक्रिया', hi: 'आपातकालीन सर्जरी' },
    category: 'Emergency Surgery',
    name: {
      en: 'Acute Trauma Wound Debridement & Urgent Stabilization',
      mr: 'तातडीची जखम स्वच्छता व आपत्कालीन शस्त्रक्रिया (नमुना)',
      hi: 'आपातकालीन ट्रॉमा घाव उपचार और स्थिरीकरण (सैंपल)',
    },
    purpose: {
      en: 'Controls active bleeding, removes foreign debris from trauma wounds, and stabilizes acute surgical emergencies without delay.',
      mr: 'रक्तस्त्राव थांबवणे, गंभीर जखमांमधील घाण काढून संसर्ग टाळणे व रुग्णाला स्थिर करणे.',
      hi: 'सक्रिय रक्तस्राव रोकने, गहरे घाव साफ करने और आपातकालीन स्थिति को तुरंत स्थिर करने के लिए।',
    },
    howItWorks: {
      en: 'Immediate emergency triage followed by rapid stabilization, sterile irrigation, vessel control, and surgical repair.',
      mr: 'त्वरित आपत्कालीन तपासणी, निर्जंतुक धुलाई आणि तातडीची शस्त्रक्रिया दुरुस्ती.',
      hi: 'त्वरित ट्रायज, कीटाणुरहित सफाई, रक्तस्राव नियंत्रण और आवश्यक सर्जिकल मरम्मत।',
    },
    preOpPreparation: {
      en: 'Rapid triage, blood grouping, tetanus assessment, and emergency stabilization take priority; family consent obtained per clinical urgency.',
      mr: 'तातडीची तपासणी व रक्तगट चाचणी प्रथम केली जाते; नातेवाईकांना तात्काळ माहिती दिली जाते.',
      hi: 'त्वरित ट्रायज और प्राथमिक स्थिरीकरण को प्राथमिकता दी जाती है; परिजनों को सूचित किया जाता है।',
    },
    anaesthesiaInfo: {
      en: 'Local, regional, or rapid emergency anaesthesia as clinically safe.',
      mr: 'रुग्णाच्या स्थितीनुसार स्थानिक किंवा तातडीची भूल.',
      hi: 'रोगी की सुरक्षा अनुसार स्थानीय या त्वरित आपातकालीन एनेस्थीसिया।',
    },
    recoveryProcess: {
      en: 'Close monitoring in Emergency / ICU or surgical ward depending on injury extent.',
      mr: 'जखमेच्या स्वरूपानुसार इमर्जन्सी, ICU किंवा वॉर्डमध्ये देखरेख.',
      hi: 'चोट की गंभीरता के अनुसार इमरजेंसी, आईसीयू या सर्जिकल वार्ड में निगरानी।',
    },
    possibleRisks: {
      en: 'Risks depend on trauma severity (blood loss, infection); immediate life-saving care is never delayed for billing.',
      mr: 'धोके इजा किती गंभीर आहे यावर अवलंबून असतात; बिलासाठी आपत्कालीन उपचार कधीही थांबवले जात नाहीत.',
      hi: 'जोखिम चोट की गंभीरता पर निर्भर करते हैं; बिल के कारण आपातकालीन इलाज नहीं रोका जाता।',
    },
    hospitalStayInfo: {
      en: 'Determined clinically after stabilization (Day observation or inpatient admission).',
      mr: 'रुग्ण स्थिर झाल्यानंतर डॉक्टरांच्या सल्ल्यानुसार ठरवले जाते.',
      hi: 'स्थिरीकरण के बाद डॉक्टर के आकलन पर निर्भर।',
    },
    approvedCostInr: null,
    demoEstimateInr: 18500,
    isSample: true,
  },
  {
    slug: 'gynecology-elective-diagnostic-laparoscopy',
    departmentSlug: 'gynecology',
    specialtyName: { en: 'Gynecology', mr: 'स्त्रीरोग शस्त्रक्रिया', hi: 'स्त्री रोग सर्जरी' },
    category: 'Elective Surgery',
    name: {
      en: 'Planned Gynecological Diagnostic Laparoscopy',
      mr: 'नियोजित स्त्रीरोग लॅपरोस्कोपी तपासणी (नमुना)',
      hi: 'नियोजित स्त्री रोग लैप्रोस्कोपी (सैंपल)',
    },
    purpose: {
      en: 'Scheduled minimally invasive pelvic evaluation for fibroids, ovarian cysts, or unexplained chronic pelvic pain.',
      mr: 'गर्भाशयाच्या गाठी, सिस्ट किंवा पोटदुखीच्या कारणांचे दुर्बिणीद्वारे नियोजित निदान व उपचार.',
      hi: 'गर्भाशय फाइब्रॉइड, ओवेरियन सिस्ट या पुराने पेल्विक दर्द की नियोजित दूरबीन जांच।',
    },
    howItWorks: {
      en: 'Keyhole incisions allow a lighted surgical camera and fine instruments to inspect and treat pelvic conditions.',
      mr: 'पोटावर सूक्ष्म छिद्रांमधून कॅमेरा आणि सूक्ष्म उपकरणे वापरून तपासणी व उपचार केले जातात.',
      hi: 'सूक्ष्म चीरों से कैमरा और बारीक उपकरणों द्वारा पेल्विक स्थिति की जांच व उपचार किया जाता है।',
    },
    preOpPreparation: {
      en: 'Pre-scheduled ultrasound, blood tests, Pre-Anaesthetic Checkup (PAC), 6–8 hours fasting, and written consent.',
      mr: 'सोनोग्राफी, रक्त तपासण्या, भुलतज्ज्ञ तपासणी (PAC), ६–८ तास उपाशी राहणे व संमतीपत्र.',
      hi: 'अल्ट्रासाउंड, रक्त जांच, PAC फिटनेस, 6–8 घंटे उपवास और लिखित सहमति।',
    },
    anaesthesiaInfo: {
      en: 'General anaesthesia administered and monitored continuously by an anaesthesiologist.',
      mr: 'भुलतज्ज्ञांच्या देखरेखीखाली पूर्ण भूल दिली जाते.',
      hi: 'एनेस्थीसियोलॉजिस्ट की निरंतर निगरानी में जनरल एनेस्थीसिया दिया जाता है।',
    },
    recoveryProcess: {
      en: 'Usually shorter keyhole recovery; light walking encouraged soon after recovery, with full return guided by doctor.',
      mr: 'दुर्बिणीद्वारे असल्याने तुलनेने जलद बरे होता येते; डॉक्टरांच्या सल्ल्याने सामान्य कामे सुरू करता येतात.',
      hi: 'दूरबीन प्रक्रिया होने से रिकवरी अपेक्षाकृत तेज होती है; डॉक्टर के निर्देशानुसार दिनचर्या शुरू करें।',
    },
    possibleRisks: {
      en: 'Temporary shoulder-tip gas ache, port-site soreness, bleeding, or infection; explained in detail before consent.',
      mr: 'खांद्यात तात्पुरती कळ, रक्तस्त्राव किंवा संसर्गाचा संभाव्य धोका डॉक्टरांकडून समजावून सांगितला जातो.',
      hi: 'कंधे में हल्का गैस दर्द, घाव पर दर्द, रक्तस्राव या संक्रमण के संभावित जोखिम सहमति से पहले बताए जाते हैं।',
    },
    hospitalStayInfo: {
      en: 'Planned 1–2 days observation typically; confirm exact duration with your gynecologist.',
      mr: 'साधारण १ ते २ दिवस निरीक्षण; अचूक कालावधी डॉक्टरांशी निश्चित करा.',
      hi: 'आमतौर पर 1–2 दिन की निगरानी; सही अवधि अपने डॉक्टर से पुष्टि करें।',
    },
    approvedCostInr: null,
    demoEstimateInr: 36000,
    isSample: true,
  },
]

const pendingPriceUpdate: LocalizedText = {
  en: 'Pending hospital tariff confirmation',
  mr: 'रुग्णालय दर अद्यतन प्रलंबित',
  hi: 'अस्पताल दर अनुमोदन प्रतीक्षित',
}

/** Part 3: Complete 17-Category Hospital Price List Schema (zero invented INR fees). */
export const comprehensivePriceList: DetailedPriceItem[] = [
  {
    code: 'FEE-01',
    category: 'Doctor Consultation Fees',
    categoryLabel: { en: 'Doctor Consultation Fees', mr: 'डॉक्टर तपासणी शुल्क', hi: 'डॉक्टर परामर्श शुल्क' },
    serviceName: { en: 'General Physician OPD Visit', mr: 'सामान्य चिकित्सक बाह्यरुग्ण तपासणी', hi: 'जनरल फिजिशियन ओपीडी परामर्श' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per outpatient visit', mr: 'प्रति बाह्यरुग्ण भेट', hi: 'प्रति ओपीडी विजिट' },
    whatsIncluded: { en: 'Initial clinical history, vital signs & prescription advice', mr: 'प्राथमिक तपासणी, बीपी/ताप व औषध सल्ला', hi: 'प्राथमिक जांच, वाइटल्स और पर्ची सलाह' },
    whatsNotIncluded: { en: 'Lab tests, ECG, imaging & pharmacy medicines', mr: 'प्रयोगशाळा चाचण्या, ईसीजी, स्कॅन व औषधे', hi: 'लैब जांच, ईसीजी, इमेजिंग और दवाइयाँ' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'FEE-02',
    category: 'Specialist Fees',
    categoryLabel: { en: 'Specialist Fees', mr: 'तज्ज्ञ डॉक्टर शुल्क', hi: 'विशेषज्ञ डॉक्टर शुल्क' },
    serviceName: { en: 'Department Specialist / Super-Specialist Consultation', mr: 'विभागीय तज्ज्ञ व सुपर-स्पेशालिस्ट सल्ला', hi: 'विभाग विशेषज्ञ परामर्श' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per specialist visit', mr: 'प्रति तज्ज्ञ भेट', hi: 'प्रति विशेषज्ञ विजिट' },
    whatsIncluded: { en: 'Specialist evaluation & treatment plan review', mr: 'तज्ज्ञ मूल्यांकन व उपचार योजना', hi: 'विशेषज्ञ मूल्यांकन और उपचार योजना' },
    whatsNotIncluded: { en: 'Diagnostic procedures, dressings & investigations', mr: 'तपासणी प्रक्रिया, ड्रेसिंग व चाचण्या', hi: 'प्रोसीजर, ड्रेसिंग और जांच शुल्क' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'DIAG-01',
    category: 'Diagnostic Test Charges',
    categoryLabel: { en: 'Diagnostic Test Charges', mr: 'निदान चाचणी शुल्क', hi: 'डायग्नोस्टिक जांच शुल्क' },
    serviceName: { en: '12-Lead ECG / Pulmonary / Non-Invasive Diagnostics', mr: 'ईसीजी (ECG) व इतर निदान चाचण्या', hi: 'ईसीजी (ECG) व नॉन-इनवेसिव जांच' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per diagnostic test', mr: 'प्रति तपासणी', hi: 'प्रति जांच' },
    whatsIncluded: { en: 'Test recording & standard technical printout', mr: 'चाचणी नोंद व अहवाल प्रिंट', hi: 'जांच रिकॉर्डिंग और रिपोर्ट प्रिंट' },
    whatsNotIncluded: { en: 'Separate specialist consultation if booked separately', mr: 'स्वतंत्र तज्ज्ञ डॉक्टर सल्ला शुल्क', hi: 'अलग से विशेषज्ञ परामर्श शुल्क' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'LAB-01',
    category: 'Laboratory Charges',
    categoryLabel: { en: 'Laboratory Charges', mr: 'प्रयोगशाळा शुल्क', hi: 'प्रयोगशाला शुल्क' },
    serviceName: { en: 'Blood, Urine & Pathology Investigations', mr: 'रक्त, लघवी व पॅथॉलॉजी तपासण्या', hi: 'रक्त, मूत्र और पैथोलॉजी जांच' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per test / panel', mr: 'प्रति चाचणी / पॅनेल', hi: 'प्रति टेस्ट / पैनल' },
    whatsIncluded: { en: 'Sample collection, processing & laboratory report', mr: 'नमुना संकलन, तपासणी व अहवाल', hi: 'सैंपल कलेक्शन, प्रोसेसिंग और रिपोर्ट' },
    whatsNotIncluded: { en: 'Home collection visit fee (if applicable)', mr: 'घरपोच नमुना संकलन शुल्क (लागू असल्यास)', hi: 'होम कलेक्शन शुल्क (यदि लागू हो)' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'XRAY-01',
    category: 'X-ray Charges',
    categoryLabel: { en: 'X-ray Charges', mr: 'एक्स-रे शुल्क', hi: 'एक्स-रे शुल्क' },
    serviceName: { en: 'Digital X-Ray Views (Chest / Limb / Spine)', mr: 'डिजिटल एक्स-रे (छाती / हात-पाय / कंबर)', hi: 'डिजिटल एक्स-रे जांच' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per film / view', mr: 'प्रति व्ह्यू / फिल्म', hi: 'प्रति व्यू / फिल्म' },
    whatsIncluded: { en: 'Digital exposure & radiology film/print', mr: 'डिजिटल एक्स-रे व अहवाल', hi: 'डिजिटल इमेज और रेडियोलॉजी रिपोर्ट' },
    whatsNotIncluded: { en: 'Orthopedic splints or bedside portable surcharge', mr: 'बेडसाईड पोर्टेबल चार्ज किंवा प्लास्टर', hi: 'बेडसाइड पोर्टेबल शुल्क या प्लास्टर' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'IMG-01',
    category: 'Imaging Charges',
    categoryLabel: { en: 'Imaging Charges', mr: 'इमेजिंग (MRI/CT/USG) शुल्क', hi: 'इमेजिंग शुल्क' },
    serviceName: { en: 'Ultrasound / CT / MRI Imaging (Where Available)', mr: 'सोनोग्राफी / CT / MRI इमेजिंग (उपलब्धतेनुसार)', hi: 'अल्ट्रासाउंड / CT / MRI इमेजिंग' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per scan protocol', mr: 'प्रति स्कॅन', hi: 'प्रति स्कैन' },
    whatsIncluded: { en: 'Standard imaging scan & radiologist report', mr: 'स्कॅन प्रक्रिया व रेडिओलॉजिस्ट अहवाल', hi: 'स्कैन और रेडियोलॉजिस्ट रिपोर्ट' },
    whatsNotIncluded: { en: 'IV contrast dye, sedation, or additional sequences', mr: 'कॉन्ट्रास्ट औषध किंवा भूल शुल्क', hi: 'कॉन्ट्रास्ट डाई या एनेस्थीसिया शुल्क' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'MSUR-01',
    category: 'Minor Surgery Charges',
    categoryLabel: { en: 'Minor Surgery Charges', mr: 'लघु शस्त्रक्रिया शुल्क', hi: 'लघु सर्जरी शुल्क' },
    serviceName: { en: 'Minor Surgical & Suturing Procedures', mr: 'लघु शस्त्रक्रिया व टाके घालणे', hi: 'माइनर सर्जिकल प्रक्रियाएं' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per procedure', mr: 'प्रति प्रक्रिया', hi: 'प्रति प्रक्रिया' },
    whatsIncluded: { en: 'Surgeon procedural fee & minor procedure room', mr: 'डॉक्टर प्रक्रिया शुल्क व प्रक्रिया कक्ष', hi: 'प्रक्रिया शुल्क और माइनर रूम उपयोग' },
    whatsNotIncluded: { en: 'Special sutures, biopsy histopathology & take-home meds', mr: 'बायोप्सी चाचणी व घरची औषधे', hi: 'बायोप्सी जांच और घर की दवाइयाँ' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'JSUR-01',
    category: 'Major Surgery Charges',
    categoryLabel: { en: 'Major Surgery Charges', mr: 'मोठी शस्त्रक्रिया शुल्क', hi: 'मेजर सर्जरी शुल्क' },
    serviceName: { en: 'Major Surgical Surgeon Team Fee', mr: 'मोठ्या शस्त्रक्रियेचे शल्यचिकित्सक शुल्क', hi: 'मेजर सर्जरी सर्जन टीम शुल्क' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per surgical grade / case', mr: 'शस्त्रक्रिया प्रकारानुसार', hi: 'सर्जरी श्रेणी अनुसार' },
    whatsIncluded: { en: 'Lead surgeon & surgical assistant fee', mr: 'मुख्य शल्यचिकित्सक व सहाय्यक डॉक्टर शुल्क', hi: 'मुख्य सर्जन और सहायक शुल्क' },
    whatsNotIncluded: { en: 'OT, Anaesthesia, implants, ICU/room stay & consumables', mr: 'OT, भूल, इम्प्लांट्स, बेड व औषधे', hi: 'OT, एनेस्थीसिया, इम्प्लांट्स, कक्ष व दवा' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'OT-01',
    category: 'Operation Theatre Charges',
    categoryLabel: { en: 'Operation Theatre Charges', mr: 'ऑपरेशन थिएटर (OT) शुल्क', hi: 'ऑपरेशन थिएटर (OT) शुल्क' },
    serviceName: { en: 'Operation Theatre Usage & Sterile Setup', mr: 'शस्त्रक्रिया कक्ष व निर्जंतुकीकरण व्यवस्था', hi: 'ऑपरेशन थिएटर और स्टरलाइजेशन व्यवस्था' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per hour / slab', mr: 'प्रति तास / स्लॅब नुसार', hi: 'प्रति घंटा / स्लैब अनुसार' },
    whatsIncluded: { en: 'OT suite, surgical lighting, standard monitoring & OT nursing', mr: 'OT कक्ष, मॉनिटरिंग व OT नर्सिंग सहाय्य', hi: 'OT कक्ष, मॉनिटरिंग और OT नर्सिंग' },
    whatsNotIncluded: { en: 'Specialized disposable kits, blood products & implants', mr: 'विशेष डिस्पोजेबल किट, रक्त व इम्प्लांट्स', hi: 'विशेष डिस्पोजेबल किट, रक्त व इम्प्लांट्स' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'ANES-01',
    category: 'Anaesthesia Charges',
    categoryLabel: { en: 'Anaesthesia Charges', mr: 'भूलतज्ज्ञ (Anaesthesia) शुल्क', hi: 'एनेस्थीसिया शुल्क' },
    serviceName: { en: 'Anaesthesiologist Monitoring & Drugs Administration', mr: 'भूलतज्ज्ञ देखरेख व भूल देण्याची सेवा', hi: 'एनेस्थीसियोलॉजिस्ट निगरानी एवं सेवा' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per surgery / duration', mr: 'शस्त्रक्रिया वेळेनुसार', hi: 'सर्जरी अवधि अनुसार' },
    whatsIncluded: { en: 'Pre-anaesthetic check, intraoperative & recovery monitoring', mr: 'PAC तपासणी व शस्त्रक्रियेदरम्यान देखरेख', hi: 'PAC जांच और ऑपरेशन के दौरान निगरानी' },
    whatsNotIncluded: { en: 'Special anaesthetic gases / extended ICU ventilation', mr: 'विशेष गॅसेस किंवा दीर्घ ICU व्हेंटिलेटर', hi: 'विशेष गैस या विस्तारित ICU वेंटिलेशन' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'ICU-01',
    category: 'ICU Charges',
    categoryLabel: { en: 'ICU Charges', mr: 'आयसीयू (ICU) शुल्क', hi: 'आईसीयू (ICU) शुल्क' },
    serviceName: { en: 'Intensive Care Bed & Continuous Monitoring', mr: 'अतिदक्षता बेड व सतत मॉनिटरिंग', hi: 'ICU बेड और निरंतर निगरानी' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per 24-hour calendar day', mr: 'प्रति २४ तास', hi: 'प्रति 24 घंटे' },
    whatsIncluded: { en: 'ICU bed, multipara monitor & critical care nursing ratio', mr: 'ICU बेड, मॉनिटर व विशेष नर्सिंग सेवा', hi: 'ICU बेड, मॉनिटर और क्रिटिकल केयर नर्सिंग' },
    whatsNotIncluded: { en: 'Ventilator, dialysis, IV infusions, blood & specialist visits', mr: 'व्हेंटिलेटर, डायलिसिस, औषधे व तज्ज्ञ भेटी', hi: 'वेंटिलेटर, डायलिसिस, दवा व विशेषज्ञ विजिट' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'WARD-01',
    category: 'General Ward Charges',
    categoryLabel: { en: 'General Ward Charges', mr: 'सामान्य वॉर्ड शुल्क', hi: 'जनरल वार्ड शुल्क' },
    serviceName: { en: 'Multi-Bed General Ward Accommodation', mr: 'सामान्य वॉर्ड बेड निवास व्यवस्था', hi: 'सामान्य वार्ड बेड शुल्क' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per 24 hours', mr: 'प्रति २४ तास', hi: 'प्रति 24 घंटे' },
    whatsIncluded: { en: 'Hospital bed, linen & general ward utilities', mr: 'बेड, स्वच्छ चादरी व मूलभूत सुविधा', hi: 'बेड, लिनन और सामान्य वार्ड सुविधाएं' },
    whatsNotIncluded: { en: 'Doctor visit fees, nursing, lab tests & pharmacy', mr: 'डॉक्टर भेटी, नर्सिंग, चाचण्या व औषधे', hi: 'डॉक्टर विजिट, नर्सिंग, जांच और दवाइयाँ' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'PRIV-01',
    category: 'Private Room Charges',
    categoryLabel: { en: 'Private Room Charges', mr: 'स्वतंत्र / प्रायव्हेट खोली शुल्क', hi: 'प्राइवेट रूम शुल्क' },
    serviceName: { en: 'Semi-Private & Single Private Room', mr: 'सेमी-प्रायव्हेट व स्वतंत्र रुग्ण कक्ष', hi: 'सेमी-प्राइवेट एवं सिंगल प्राइवेट रूम' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per 24 hours', mr: 'प्रति २४ तास', hi: 'प्रति 24 घंटे' },
    whatsIncluded: { en: 'Private room, attached bath & single attendant seating', mr: 'स्वतंत्र खोली व एका नातेवाईकाची सोय', hi: 'निजी कमरा और एक परिजन के बैठने की व्यवस्था' },
    whatsNotIncluded: { en: 'Room-category adjusted doctor visit/procedure tariffs if applicable', mr: 'खोलीनुसार बदलणारे डॉक्टर व प्रक्रिया शुल्क', hi: 'कमरे की श्रेणी के अनुसार डॉक्टर या प्रक्रिया शुल्क' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'NURS-01',
    category: 'Nursing Charges',
    categoryLabel: { en: 'Nursing Charges', mr: 'नर्सिंग सेवा शुल्क', hi: 'नर्सिंग सेवा शुल्क' },
    serviceName: { en: '24/7 Inpatient Ward Nursing Care', mr: '२४ तास वॉर्ड नर्सिंग सेवा', hi: '24/7 वार्ड नर्सिंग देखभाल' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per inpatient day', mr: 'प्रति दिन', hi: 'प्रति दिन' },
    whatsIncluded: { en: 'Vital checks, IV medication administration & bedside support', mr: 'तपासणी, सलाईन/औषधे व रुग्ण सेवा', hi: 'वाइटल्स जांच, दवा देना और बेडसाइड देखभाल' },
    whatsNotIncluded: { en: 'Dedicated 1-on-1 private nurse attendant', mr: 'स्वतंत्र वैयक्तिक नर्स (Special Nurse)', hi: 'व्यक्तिगत विशेष नर्स शुल्क' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'PHAR-01',
    category: 'Pharmacy and Medicine Charges',
    categoryLabel: { en: 'Pharmacy and Medicine Charges', mr: 'औषधालय व औषध शुल्क', hi: 'फार्मेसी और दवाई शुल्क' },
    serviceName: { en: 'Inpatient & Discharge Prescribed Medicines', mr: 'उपचार व सुट्टीदरम्यानची औषधे', hi: 'भर्ती व डिस्चार्ज की दवाइयाँ' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'At actual MRP / Pharmacy bill', mr: 'प्रत्यक्ष MRP / औषध बिलाप्रमाणे', hi: 'वास्तविक MRP / फार्मेसी बिल अनुसार' },
    whatsIncluded: { en: 'Hospital-dispensed tablets, injections & IV fluids', mr: 'गोळ्या, इंजेक्शन्स व सलाईन बाटल्या', hi: 'गोलियां, इंजेक्शन और IV फ्लूइड' },
    whatsNotIncluded: { en: 'Long-term external outpatient refills after discharge', mr: 'सुट्टीनंतरच्या पुढील महिन्यांची औषधे', hi: 'छुट्टी के बाद बाहर से ली जाने वाली दवाइयाँ' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'CONS-01',
    category: 'Medical Consumables',
    categoryLabel: { en: 'Medical Consumables', mr: 'वैद्यकीय साहित्य (Consumables)', hi: 'चिकित्सा उपभोग्य वस्तुएं (Consumables)' },
    serviceName: { en: 'Gloves, Syringes, Catheters & Surgical Disposables', mr: 'हातमोजे, सिरिंज, कॅथेटर व ड्रेसिंग साहित्य', hi: 'दस्ताने, सिरिंज, कैथेटर और ड्रेसिंग सामग्री' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per item consumed', mr: 'वापरलेल्या साहित्याप्रमाणे', hi: 'उपयोग की गई सामग्री अनुसार' },
    whatsIncluded: { en: 'Single-use sterile disposables billed as per usage', mr: 'उपचारासाठी वापरलेले एकेरी वैद्यकीय साहित्य', hi: 'उपचार में प्रयुक्त सिंगल-यूज स्टराइल सामग्री' },
    whatsNotIncluded: { en: 'Prosthetic implants, braces & wheelchairs', mr: 'इम्प्लांट्स, बेल्ट किंवा व्हीलचेअर', hi: 'इम्प्लांट्स, बेल्ट या व्हीलचेयर' },
    lastUpdatedDate: pendingPriceUpdate,
  },
  {
    code: 'OTHR-01',
    category: 'Other Applicable Charges',
    categoryLabel: { en: 'Other Applicable Charges', mr: 'इतर लागू शुल्क', hi: 'अन्य लागू शुल्क' },
    serviceName: { en: 'Registration, Physiotherapy, Ambulance & Diet Services', mr: 'नोंदणी, फिजिओथेरपी, रुग्णवाहिका व आहार सेवा', hi: 'पंजीकरण, फिजियोथेरेपी, एम्बुलेंस व आहार' },
    approvedPriceInr: null,
    unitOrBasis: { en: 'Per service / session / km', mr: 'प्रति सेवा / सत्र / किमी', hi: 'प्रति सेवा / सत्र / किमी' },
    whatsIncluded: { en: 'One-time registration file or requested support sessions', mr: 'नोंदणी फाइल किंवा मागणीनुसार सहाय्यक सेवा', hi: 'पंजीकरण फाइल या अनुरोधित सहायक सेवाएं' },
    whatsNotIncluded: { en: 'Outsourced external tests or third-party transfers', mr: 'बाह्य तपासण्या किंवा बाह्य प्रवास खर्च', hi: 'बाहरी जांच या बाहरी एम्बुलेंस सेवा' },
    lastUpdatedDate: pendingPriceUpdate,
  },
]

/** Part 4: All 14 Interactive DEMO Bill Breakdown Components (strictly labelled DEMO ONLY). */
export const demoBillComponents: DemoBillComponentTemplate[] = [
  { id: 'registration', label: { en: 'Registration Fees (DEMO)', mr: 'नोंदणी शुल्क (DEMO)', hi: 'पंजीकरण शुल्क (DEMO)' }, unitLabel: { en: '1 File', mr: '१ फाइल', hi: '1 फाइल' }, demoUnitPrice: 200, defaultQuantity: 1 },
  { id: 'consultation', label: { en: 'Consultation Fees (DEMO)', mr: 'तपासणी शुल्क (DEMO)', hi: 'परामर्श शुल्क (DEMO)' }, unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' }, demoUnitPrice: 700, defaultQuantity: 1 },
  { id: 'room', label: { en: 'Room Charges (DEMO)', mr: 'खोली / बेड शुल्क (DEMO)', hi: 'कक्ष शुल्क (DEMO)' }, unitLabel: { en: 'Per Day', mr: 'प्रति दिन', hi: 'प्रतिदिन' }, demoUnitPrice: 2500, defaultQuantity: 2 },
  { id: 'doctorVisit', label: { en: 'Doctor Visit Charges (DEMO)', mr: 'डॉक्टर राऊंड भेट शुल्क (DEMO)', hi: 'डॉक्टर राउंड विजिट शुल्क (DEMO)' }, unitLabel: { en: 'Per Visit', mr: 'प्रति भेट', hi: 'प्रति विजिट' }, demoUnitPrice: 800, defaultQuantity: 2 },
  { id: 'nursing', label: { en: 'Nursing Charges (DEMO)', mr: 'नर्सिंग शुल्क (DEMO)', hi: 'नर्सिंग शुल्क (DEMO)' }, unitLabel: { en: 'Per Day', mr: 'प्रति दिन', hi: 'प्रतिदिन' }, demoUnitPrice: 600, defaultQuantity: 2 },
  { id: 'lab', label: { en: 'Laboratory Tests (DEMO)', mr: 'प्रयोगशाळा तपासण्या (DEMO)', hi: 'प्रयोगशाला जांच (DEMO)' }, unitLabel: { en: 'Panel', mr: 'पॅनेल', hi: 'पैनल' }, demoUnitPrice: 1200, defaultQuantity: 1 },
  { id: 'imaging', label: { en: 'Imaging / X-ray (DEMO)', mr: 'इमेजिंग / एक्स-रे (DEMO)', hi: 'इमेजिंग / एक्स-रे (DEMO)' }, unitLabel: { en: 'Per Scan', mr: 'प्रति स्कॅन', hi: 'प्रति स्कैन' }, demoUnitPrice: 1500, defaultQuantity: 1 },
  { id: 'surgery', label: { en: 'Surgery Charges (DEMO)', mr: 'शस्त्रक्रिया शुल्क (DEMO)', hi: 'सर्जरी शुल्क (DEMO)' }, unitLabel: { en: 'Procedure', mr: 'प्रक्रिया', hi: 'प्रक्रिया' }, demoUnitPrice: 18000, defaultQuantity: 1 },
  { id: 'ot', label: { en: 'Operation Theatre Charges (DEMO)', mr: 'ऑपरेशन थिएटर शुल्क (DEMO)', hi: 'ऑपरेशन थिएटर शुल्क (DEMO)' }, unitLabel: { en: 'OT Slot', mr: 'OT वेळ', hi: 'OT स्लॉट' }, demoUnitPrice: 5500, defaultQuantity: 1 },
  { id: 'anaesthesia', label: { en: 'Anaesthesia Charges (DEMO)', mr: 'भूलतज्ज्ञ शुल्क (DEMO)', hi: 'एनेस्थीसिया शुल्क (DEMO)' }, unitLabel: { en: 'Per Case', mr: 'प्रति केस', hi: 'प्रति केस' }, demoUnitPrice: 4000, defaultQuantity: 1 },
  { id: 'medicines', label: { en: 'Medicines (DEMO)', mr: 'औषधे (DEMO)', hi: 'दवाइयाँ (DEMO)' }, unitLabel: { en: 'Set', mr: 'संच', hi: 'सेट' }, demoUnitPrice: 2200, defaultQuantity: 1 },
  { id: 'consumables', label: { en: 'Medical Consumables (DEMO)', mr: 'वैद्यकीय साहित्य (DEMO)', hi: 'मेडिकल उपभोग्य सामग्री (DEMO)' }, unitLabel: { en: 'Set', mr: 'संच', hi: 'सेट' }, demoUnitPrice: 1600, defaultQuantity: 1 },
  { id: 'icu', label: { en: 'ICU Charges (DEMO)', mr: 'आयसीयू (ICU) शुल्क (DEMO)', hi: 'आईसीयू (ICU) शुल्क (DEMO)' }, unitLabel: { en: 'Per Day', mr: 'प्रति दिन', hi: 'प्रतिदिन' }, demoUnitPrice: 6000, defaultQuantity: 0 },
  { id: 'other', label: { en: 'Other Applicable Services (DEMO)', mr: 'इतर सेवा (DEMO)', hi: 'अन्य सेवाएं (DEMO)' }, unitLabel: { en: 'Service', mr: 'सेवा', hi: 'सेवा' }, demoUnitPrice: 500, defaultQuantity: 1 },
]

/** Part 5: Estimator Room & Add-on Config (hospital prices default to null until approved). */
export const estimatorRoomCategories: RoomCategoryOption[] = [
  { id: 'opd-only', name: { en: 'Outpatient / Day Care (No Ward Stay)', mr: 'बाह्यरुग्ण / डे-केअर (वॉर्ड निवास नाही)', hi: 'ओपीडी / डे-केयर (बिना भर्ती)' }, approvedDailyRateInr: null, demoDailyRateInr: 0 },
  { id: 'general-ward', name: { en: 'General Ward Bed (Per Day)', mr: 'सामान्य वॉर्ड बेड (प्रति दिन)', hi: 'जनरल वार्ड बेड (प्रतिदिन)' }, approvedDailyRateInr: null, demoDailyRateInr: 1500 },
  { id: 'semi-private', name: { en: 'Semi-Private Room (Per Day)', mr: 'सेमी-प्रायव्हेट खोली (प्रति दिन)', hi: 'सेमी-प्राइवेट कक्ष (प्रतिदिन)' }, approvedDailyRateInr: null, demoDailyRateInr: 2800 },
  { id: 'private-room', name: { en: 'Single Private Room (Per Day)', mr: 'स्वतंत्र प्रायव्हेट खोली (प्रति दिन)', hi: 'सिंगल प्राइवेट कक्ष (प्रतिदिन)' }, approvedDailyRateInr: null, demoDailyRateInr: 4500 },
  { id: 'icu', name: { en: 'ICU Critical Care Bed (Per Day)', mr: 'आयसीयू (ICU) बेड (प्रति दिन)', hi: 'आईसीयू (ICU) बेड (प्रतिदिन)' }, approvedDailyRateInr: null, demoDailyRateInr: 6500 },
]

export const estimatorAdditionalServices: EstimatorAddonOption[] = [
  { id: 'addon-lab', name: { en: 'Pre-Procedure Blood & Pathology Panel', mr: 'शस्त्रक्रियेपूर्वी रक्त व पॅथॉलॉजी तपासण्या', hi: 'प्रक्रिया-पूर्व रक्त एवं पैथोलॉजी जांच' }, approvedPriceInr: null, demoPriceInr: 1800 },
  { id: 'addon-xray-ecg', name: { en: '12-Lead ECG & Digital X-Ray', mr: 'ईसीजी (ECG) आणि डिजिटल एक्स-रे', hi: 'ईसीजी और डिजिटल एक्स-रे' }, approvedPriceInr: null, demoPriceInr: 1100 },
  { id: 'addon-physio', name: { en: 'Post-Procedure Physiotherapy Session', mr: 'प्रक्रियेनंतर फिजिओथेरपी सत्र', hi: 'प्रक्रिया उपरांत फिजियोथेरेपी सत्र' }, approvedPriceInr: null, demoPriceInr: 750 },
  { id: 'addon-ambulance', name: { en: 'Hospital Transfer / Ambulance Support', mr: 'रुग्णवाहिका वाहतूक सेवा', hi: 'अस्पताल एम्बुलेंस सेवा' }, approvedPriceInr: null, demoPriceInr: 1500 },
]

/** Part 6: All 14 Operation & Hospitalisation Patient Journey Stages. */
export const hospitalisationWorkflowStages: WorkflowStageItem[] = [
  { step: 1, title: { en: 'Appointment or Initial Consultation', mr: 'अपॉइंटमेंट किंवा प्राथमिक तपासणी', hi: 'अपॉइंटमेंट या प्रारंभिक परामर्श' }, description: { en: 'Book online or walk into reception to register and visit your outpatient specialist.', mr: 'ऑनलाइन किंवा स्वागत कक्षात नोंदणी करून संबंधित तज्ज्ञ डॉक्टरांची भेट घ्या.', hi: 'ऑनलाइन या रिसेप्शन पर पंजीकरण कराकर अपने विशेषज्ञ डॉक्टर से मिलें।' } },
  { step: 2, title: { en: 'Doctor Examination', mr: 'डॉक्टरांकडून शारीरिक तपासणी', hi: 'डॉक्टर द्वारा शारीरिक जांच' }, description: { en: 'Your physician reviews symptoms, medical history, allergies, and prior reports.', mr: 'डॉक्टर तुमची लक्षणे, जुना इतिहास, ॲलर्जी व मागील अहवाल तपासतात.', hi: 'डॉक्टर आपके लक्षणों, चिकित्सा इतिहास, एलर्जी और पुरानी रिपोर्टों की जांच करते हैं।' } },
  { step: 3, title: { en: 'Medical Investigations', mr: 'आवश्यक वैद्यकीय तपासण्या', hi: 'चिकित्सा जांचें' }, description: { en: 'Blood tests, ECG, X-ray, ultrasound, or scans are advised only when clinically needed.', mr: 'अचूक निदानासाठी गरजेनुसार रक्त चाचणी, एक्स-रे किंवा स्कॅन सुचवले जातात.', hi: 'सटीक निदान हेतु आवश्यकता होने पर ही रक्त, एक्स-रे या स्कैन जांच बताई जाती है।' } },
  { step: 4, title: { en: 'Diagnosis & Treatment Discussion', mr: 'निदान व उपचार पर्यायांवर चर्चा', hi: 'निदान और उपचार चर्चा' }, description: { en: 'Doctor explains findings, medical vs surgical options, expected benefits, and alternatives.', mr: 'निदान स्पष्ट करून औषधोपचार किंवा शस्त्रक्रियेचे पर्याय व फायदे समजावले जातात.', hi: 'डॉक्टर निष्कर्ष, दवा व सर्जरी के विकल्प, लाभ और अन्य संभावनाएं समझाते हैं।' } },
  { step: 5, title: { en: 'Treatment Cost Estimate', mr: 'उपचाराच्या खर्चाचा प्राथमिक अंदाज', hi: 'उपचार लागत का अनुमान' }, description: { en: 'Billing desk shares room options and indicative package/fee estimate prior to admission.', mr: 'भरतीपूर्वी खोलीचे दर आणि अंदाजित उपचार खर्चाची माहिती दिली जाते.', hi: 'भर्ती से पहले बिलिंग डेस्क कक्ष श्रेणी और अनुमानित खर्च का विवरण देता है।' } },
  { step: 6, title: { en: 'Informed Consent', mr: 'माहितीपूर्ण लेखी संमती', hi: 'सूचित लिखित सहमति' }, description: { en: 'Procedures, anaesthesia, and risks are explained so you sign consent voluntarily before care.', mr: 'शस्त्रक्रिया, भूल व संभाव्य जोखमी समजावून सांगितल्यानंतरच संमती घेतली जाते.', hi: 'प्रक्रिया, एनेस्थीसिया और जोखिम समझाए जाने के बाद ही आपकी स्वैच्छिक लिखित सहमति ली जाती है।' } },
  { step: 7, title: { en: 'Admission (If Required)', mr: 'आवश्यक असल्यास रुग्णालयात भरती', hi: 'आवश्यकता होने पर भर्ती' }, description: { en: 'Inpatient file creation, ID verification, TPA desk check (if insured), and bed allotment.', mr: 'इनपेशंट फाइल नोंदणी, ओळखपत्र तपासणी, विमा समन्वय व खोली वाटप.', hi: 'आईपीडी फाइल, पहचान सत्यापन, बीमा डेस्क समन्वय और बेड आवंटन किया जाता है।' } },
  { step: 8, title: { en: 'Pre-operative Preparation', mr: 'शस्त्रक्रियेपूर्वीची पूर्वतयारी', hi: 'सर्जरी-पूर्व तैयारी' }, description: { en: 'Pre-anaesthetic checkup, fasting guidance, and sterile nursing preparation before OT transfer.', mr: 'भुलतज्ज्ञ तपासणी, उपाशी राहण्याच्या सूचना व OT साठी नर्सिंग तयारी.', hi: 'PAC जांच, उपवास निर्देश और ऑपरेशन थिएटर के लिए नर्सिंग तैयारी।' } },
  { step: 9, title: { en: 'Surgery or Treatment', mr: 'शस्त्रक्रिया किंवा प्रत्यक्ष उपचार', hi: 'सर्जरी या उपचार' }, description: { en: 'Performed in a controlled clinical environment by your surgical/medical team.', mr: 'तज्ज्ञ डॉक्टर व भुलतज्ज्ञांच्या देखरेखीखाली सुरक्षित वातावरणात उपचार केले जातात.', hi: 'विशेषज्ञ सर्जन और एनेस्थीसिया टीम द्वारा सुरक्षित वातावरण में उपचार किया जाता है।' } },
  { step: 10, title: { en: 'Post-operative Care', mr: 'शस्त्रक्रियेनंतरची तात्काळ काळजी', hi: 'सर्जरी-उपरांत देखभाल' }, description: { en: 'Close recovery-room monitoring of pulse, blood pressure, oxygen levels, and comfort.', mr: 'रिकव्हरी कक्षात रक्तदाब, ऑक्सिजन आणि वेदना नियंत्रणावर बारकाईने लक्ष.', hi: 'रिकवरी रूम में नाड़ी, रक्तचाप, ऑक्सीजन स्तर और दर्द की गहन निगरानी।' } },
  { step: 11, title: { en: 'Recovery & Monitoring', mr: 'वॉर्डमधील सुधारणा व देखरेख', hi: 'वार्ड में रिकवरी और निगरानी' }, description: { en: 'Daily doctor rounds, nursing support, mobility guidance, and gradual oral diet.', mr: 'दैनिक डॉक्टर राऊंड, नर्सिंग देखभाल आणि डॉक्टरांच्या सल्ल्यानुसार आहार.', hi: 'दैनिक डॉक्टर राउंड, नर्सिंग देखभाल और चिकित्सक निर्देशानुसार आहार व गतिविधि।' } },
  { step: 12, title: { en: 'Final Billing', mr: 'अंतिम व तपशीलवार बिलिंग', hi: 'अंतिम एवं विस्तृत बिलिंग' }, description: { en: 'Itemised bill reviewed against services used, advances paid, and insurance approvals.', mr: 'वापरलेल्या सेवा, भरलेली आगाऊ रक्कम व विमा मंजुरीनुसार सविस्तर बिल तपासणी.', hi: 'प्रयुक्त सेवाओं, अग्रिम भुगतान और बीमा स्वीकृति के अनुसार विस्तृत बिल तैयार किया जाता है।' } },
  { step: 13, title: { en: 'Discharge Summary', mr: 'डिस्चार्ज समरी व घरची औषधे', hi: 'डिस्चार्ज सारांश एवं दवाइयाँ' }, description: { en: 'Written discharge summary, test reports, prescription instructions, and red-flag guidance.', mr: 'लिखित डिस्चार्ज कार्ड, सर्व अहवाल व घरच्या औषधांचे स्पष्ट वेळापत्रक दिले जाते.', hi: 'लिखित डिस्चार्ज कार्ड, रिपोर्ट, दवाइयों की सूची और सावधानियाँ दी जाती हैं।' } },
  { step: 14, title: { en: 'Follow-up Appointment', mr: 'पुढील फॉलो-अप तपासणी', hi: 'फॉलो-अप परामर्श' }, description: { en: 'Scheduled post-discharge review for wound check, healing assessment, and dose adjustments.', mr: 'जखम तपासणी व पुढील औषध नियोजनासाठी निश्चित तारखेला फॉलो-अप भेट.', hi: 'घाव की जांच, रिकवरी आकलन और दवा समायोजन के लिए निर्धारित फॉलो-अप विजिट।' } },
]

/** Part 7: Operation Theatre (OT) Information Sections. */
export const operationTheatreSections: {
  id: string
  title: LocalizedText
  body: LocalizedText
}[] = [
  {
    id: 'ot-what',
    title: { en: 'What is an Operation Theatre?', mr: 'ऑपरेशन थिएटर (OT) म्हणजे काय?', hi: 'ऑपरेशन थिएटर (OT) क्या होता है?' },
    body: { en: 'A specialized, sterile surgical suite equipped with controlled airflow, surgical lighting, anaesthesia workstations, and continuous vital-sign monitoring (confirm specific OT suite counts with hospital records).', mr: 'नियंत्रित हवा, शस्त्रक्रिया दिवे, भूल यंत्रणा आणि रुग्ण मॉनिटर्स असलेला विशेष निर्जंतुक शस्त्रक्रिया कक्ष.', hi: 'नियंत्रित वायु प्रवाह, सर्जिकल लाइटिंग, एनेस्थीसिया सिस्टम और निरंतर मॉनिटरिंग वाला कीटाणुरहित कक्ष।' },
  },
  {
    id: 'ot-prep',
    title: { en: 'How Surgery Is Prepared', mr: 'शस्त्रक्रियेची तयारी कशी केली जाते', hi: 'सर्जरी की तैयारी कैसे की जाती है' },
    body: { en: 'Before entering the OT, staff verify patient identity, surgical site, allergies, fasting status, lab fitness reports, and signed informed consent.', mr: 'रुग्ण ओळख, शस्त्रक्रियेची जागा, ॲलर्जी, उपाशी स्थिती व संमतीपत्राची अचूक खात्री केली जाते.', hi: 'मरीज की पहचान, सर्जरी का स्थान, एलर्जी, उपवास और लिखित सहमति की जांच की जाती है।' },
  },
  {
    id: 'ot-sterile',
    title: { en: 'Sterilisation & Infection Prevention', mr: 'निर्जंतुकीकरण व संसर्ग प्रतिबंध', hi: 'स्टरलाइजेशन और संक्रमण रोकथाम' },
    body: { en: 'Surgical instruments undergo validated autoclaving/sterilisation cycles, staff follow strict scrub and sterile gowning rules, and OT surfaces are disinfected between cases.', mr: 'सर्व शस्त्रक्रिया उपकरणे ऑटोक्लेव्हद्वारे निर्जंतुक केली जातात व प्रत्येक शस्त्रक्रियेनंतर कक्ष स्वच्छ केला जातो.', hi: 'उपकरणों को वैध ऑटोक्लेव चक्रों से कीटाणुरहित किया जाता है और हर केस के बीच कक्ष सैनिटाइज होता है।' },
  },
  {
    id: 'ot-anaesthesia',
    title: { en: 'Anaesthesia Care', mr: 'भूल देण्याची काळजी (Anaesthesia)', hi: 'एनेस्थीसिया देखभाल' },
    body: { en: 'Depending on the procedure and Pre-Anaesthetic Checkup, general, spinal, regional, or local anaesthesia is administered by a qualified anaesthesiologist.', mr: 'तपासणी व शस्त्रक्रियेनुसार पूर्ण, कंबरेतील (Spinal) किंवा स्थानिक भूल भुलतज्ज्ञांमार्फत दिली जाते.', hi: 'प्रक्रिया और जांच के अनुसार योग्य एनेस्थीसियोलॉजिस्ट द्वारा जनरल, स्पाइनल या लोकल एनेस्थीसिया दिया जाता है।' },
  },
  {
    id: 'ot-team',
    title: { en: 'Surgical Team Roles', mr: 'शस्त्रक्रिया टीममधील भूमिका', hi: 'सर्जिकल टीम की भूमिकाएं' },
    body: { en: 'A coordinated surgical team includes the lead surgeon, assistant doctors, anaesthesiologist, scrub nurse, circulating nurse, and OT technicians.', mr: 'मुख्य शल्यचिकित्सक, सहाय्यक डॉक्टर, भुलतज्ज्ञ, स्क्रब नर्स व OT तंत्रज्ञ एकत्र काम करतात.', hi: 'मुख्य सर्जन, सहायक डॉक्टर, एनेस्थीसियोलॉजिस्ट, स्क्रब नर्स और OT तकनीशियन मिलकर कार्य करते हैं।' },
  },
  {
    id: 'ot-safety-post',
    title: { en: 'Patient Safety & Post-Op Monitoring', mr: 'रुग्ण सुरक्षा व शस्त्रक्रियेनंतर देखरेख', hi: 'रोगी सुरक्षा और पोस्ट-ऑप निगरानी' },
    body: { en: 'Surgical safety checklists verify every step before incision and closure, followed by structured observation in the post-operative recovery bay before transfer to the ward or ICU.', mr: 'सुरक्षितता तपासणी यादीनंतर शस्त्रक्रिया पूर्ण झाल्यावर रुग्णाला रिकव्हरी कक्षात निरीक्षणानंतर वॉर्डमध्ये हलवले जाते.', hi: 'सर्जरी सुरक्षा चेकलिस्ट के बाद मरीज को पोस्ट-ऑप रिकवरी बे में निगरानी के बाद वार्ड या ICU में भेजा जाता है।' },
  },
]

/** Part 10: Billing Transparency & Patient Rights Summary. */
export const billingTransparencyItems: {
  id: string
  title: LocalizedText
  description: LocalizedText
}[] = [
  { id: 'bt-before', title: { en: 'Treatment Charges Before Treatment', mr: 'उपचारापूर्वी दरांची माहिती', hi: 'इलाज से पहले शुल्क जानकारी' }, description: { en: 'Patients may inspect displayed rate cards at reception and online before non-emergency procedures.', mr: 'आकस्मिक नसलेल्या उपचारांपूर्वी रुग्ण दरपत्रक व खोलीचे दर पाहू शकतात.', hi: 'गैर-आपातकालीन उपचार से पहले मरीज रिसेप्शन और ऑनलाइन दर सूची देख सकते हैं।' } },
  { id: 'bt-estimate', title: { en: 'Estimated Surgery Cost', mr: 'शस्त्रक्रियेचा अंदाजित खर्च', hi: 'सर्जरी का अनुमानित खर्च' }, description: { en: 'An indicative written/verbal estimate based on room category and expected stay should be discussed prior to admission.', mr: 'निवडलेली खोली व अपेक्षित दिवसांनुसार अंदाजित खर्चाची माहिती भरतीपूर्वी दिली जाते.', hi: 'चुने गए कमरे और संभावित अवधि के आधार पर भर्ती से पहले अनुमानित लागत साझा की जाती है।' } },
  { id: 'bt-itemised', title: { en: 'Itemised Bills & Additional Charges', mr: 'तपशीलवार बिल व अतिरिक्त खर्च', hi: 'विस्तृत बिल और अतिरिक्त शुल्क' }, description: { en: 'Final bills list consultation, bed, diagnostics, medicines, and consumables item by item; unplanned clinical additions are communicated promptly.', mr: 'बिलात प्रत्येक सेवा व औषधांचा स्वतंत्र तपशील असतो; वाढीव चाचण्या किंवा खर्चाची माहिती आधी दिली जाते.', hi: 'अंतिम बिल में हर सेवा और सामग्री का मदवार विवरण होता है; अतिरिक्त खर्च की सूचना तुरंत दी जाती है।' } },
  { id: 'bt-advance-refund', title: { en: 'Advance Payments & Refund Policies', mr: 'आगाऊ रक्कम व परतावा नियम', hi: 'अग्रिम भुगतान और रिफंड नीति' }, description: { en: 'Hospital receipts record every advance deposit; confirm exact refund timelines and cheque/bank return rules with hospital administration.', mr: 'प्रत्येक आगाऊ रकमेची पावती दिली जाते; शिल्लक परतावा नियम व वेळेची खात्री रुग्णालय कार्यालयाशी करा.', hi: 'हर अग्रिम राशि की रसीद दी जाती है; रिफंड के नियम और समय सीमा अस्पताल प्रशासन से सत्यापित करें।' } },
  { id: 'bt-insurance-explain', title: { en: 'Insurance Adjustments & Final Bill Explanation', mr: 'विमा समायोजन व अंतिम बिल स्पष्टीकरण', hi: 'बीमा समायोजन और बिल स्पष्टीकरण' }, description: { en: 'Billing staff explain patient co-pays, non-medical exclusions, and insurer-approved amounts line by line prior to settlement.', mr: 'विमा कंपनीने मंजूर केलेली रक्कम व रुग्णाचा सह-हिस्सा बिलामध्ये स्पष्टपणे समजावून सांगितला जातो.', hi: 'बीमा द्वारा स्वीकृत राशि, सह-भुगतान और अस्वीकृत मदें निपटान से पहले स्पष्ट समझाई जाती हैं।' } },
  { id: 'bt-complaints', title: { en: 'Billing Complaints & Correction Desk', mr: 'बिलिंग तक्रार व दुरुस्ती कक्ष', hi: 'बिलिंग शिकायत और सुधार डेस्क' }, description: { en: 'Any billing discrepancy may be raised with the Billing Desk or Hospital Grievance Officer before settlement for prompt audit.', mr: 'बिलातील कोणत्याही शंकेसाठी बिलिंग कक्ष किंवा तक्रार निवारण अधिकाऱ्यांकडे तपासणीची विनंती करता येते.', hi: 'किसी भी बिलिंग विसंगति की जांच के लिए बिलिंग डेस्क या शिकायत निवारण अधिकारी से संपर्क किया जा सकता है।' } },
]

/** Part 11: All 10 Required Billing & Surgery FAQs in English, Marathi, and Hindi. */
export const billingSurgeryFaqs: MultilingualFaqItem[] = [
  {
    id: 'faq-surgery-cost',
    question: { en: 'How much does surgery cost?', mr: 'शस्त्रक्रियेचा खर्च किती येतो?', hi: 'सर्जरी में कितना खर्च आता है?' },
    answer: { en: 'Surgery cost depends on the clinical procedure, Minor/Major/Day-care grade, selected room category, investigations, and recovery days. Please contact the hospital billing desk with your doctor’s advice for an approved hospital estimate.', mr: 'शस्त्रक्रियेचा खर्च शस्त्रक्रियेचा प्रकार, खोलीची श्रेणी, तपासण्या व रुग्णालयातील दिवसांवर अवलंबून असतो. अचूक दरासाठी कृपया रुग्णालय बिलिंग कक्षाशी संपर्क साधा.', hi: 'सर्जरी की लागत प्रक्रिया के प्रकार, कक्ष श्रेणी, जांचों और भर्ती अवधि पर निर्भर करती है। सटीक शुल्क के लिए कृपया अस्पताल बिलिंग डेस्क से संपर्क करें।' },
  },
  {
    id: 'faq-consult-included',
    question: { en: 'Is the doctor’s consultation included in surgery charges?', mr: 'शस्त्रक्रिया शुल्कात डॉक्टरांची तपासणी फी समाविष्ट असते का?', hi: 'क्या सर्जरी शुल्क में डॉक्टर का परामर्श शामिल होता है?' },
    answer: { en: 'Initial OPD diagnostic consultations prior to admission are normally billed separately, while routine surgical follow-up visits during admission depend on whether it is a package or open-billing case. Confirm inclusions in your pre-admission estimate.', mr: 'भरतीपूर्वीची OPD तपासणी फी सामान्यतः वेगळी असते; शस्त्रक्रियेदरम्यानच्या भेटी पॅकेज किंवा स्वतंत्र बिलिंगनुसार असतात. भरतीपूर्वी बिलिंग डेस्ककडून खात्री करा.', hi: 'भर्ती से पहले की ओपीडी परामर्श फीस सामान्यतः अलग होती है; भर्ती के दौरान विजिट पैकेज या ओपन बिल पर निर्भर करती है। पहले से इसकी पुष्टि करें।' },
  },
  {
    id: 'faq-medicines-estimate',
    question: { en: 'Are medicines included in the estimate?', mr: 'उपचाराच्या अंदाजित खर्चात औषधांचा समावेश असतो का?', hi: 'क्या अनुमानित लागत में दवाइयाँ शामिल होती हैं?' },
    answer: { en: 'Routine consumables may be part of defined packages, whereas special antibiotics, high-end implants, blood products, and take-home discharge medicines are typically billed at actuals unless explicitly stated.', mr: 'काही पॅकेजमध्ये ठराविक औषधे समाविष्ट असू शकतात, परंतु विशेष इंजेक्शन्स, इम्प्लांट्स आणि सुट्टीच्या वेळची औषधे वापरानुसार वेगळी आकारली जातात.', hi: 'कुछ पैकेजों में सामान्य दवाइयाँ शामिल हो सकती हैं, लेकिन विशेष दवाएं, इम्प्लांट्स और डिस्चार्ज की दवाइयाँ प्रायः वास्तविक उपयोग के अनुसार बिल होती हैं।' },
  },
  {
    id: 'faq-icu-calc',
    question: { en: 'How are ICU charges calculated?', mr: 'आयसीयू (ICU) शुल्क कसे मोजले जाते?', hi: 'आईसीयू (ICU) शुल्क की गणना कैसे की जाती है?' },
    answer: { en: 'ICU room/monitoring charges are generally calculated per 24-hour day or hospital billing cycle, while ventilator support, infusion pumps, blood tests, and critical-care specialist visits may be billed separately.', mr: 'ICU बेड शुल्क सामान्यतः २४ तासांच्या चक्रानुसार आकारले जाते, तर व्हेंटिलेटर, तपासण्या व तज्ज्ञ डॉक्टरांच्या भेटी वेगळ्या मोजल्या जाऊ शकतात.', hi: 'ICU बेड शुल्क आमतौर पर प्रति 24 घंटे के चक्र से जुड़ता है, जबकि वेंटिलेटर, जांच और विशेषज्ञ विजिट अलग से बिल हो सकते हैं।' },
  },
  {
    id: 'faq-cost-change',
    question: { en: 'Can treatment costs change?', mr: 'उपचारादरम्यान खर्चाचा अंदाज बदलू शकतो का?', hi: 'क्या इलाज के दौरान खर्च बदल सकता है?' },
    answer: { en: 'Yes. Unforeseen clinical findings during surgery, extended ICU or ward stay, additional diagnostic tests, or patient-requested room upgrades can change the final bill. Staff should inform the family when significant changes arise.', mr: 'होय. शस्त्रक्रियेदरम्यान अचानक आढळलेली स्थिती, अतिरिक्त ICU दिवस किंवा खोली बदलल्यास खर्च बदलू शकतो; अशा वेळी कुटुंबीयांना कळवले जाते.', hi: 'हाँ। सर्जरी के दौरान नई चिकित्सीय आवश्यकता, अतिरिक्त ICU दिन या रूम अपग्रेड से अंतिम बिल बदल सकता है; ऐसे में परिवार को सूचित किया जाता है।' },
  },
  {
    id: 'faq-itemised-bill',
    question: { en: 'How can I obtain an itemised bill?', mr: 'मला तपशीलवार (Itemised) बिल कसे मिळेल?', hi: 'मुझे विस्तृत (Itemised) बिल कैसे मिल सकता है?' },
    answer: { en: 'Every discharged inpatient is entitled to a printed itemised final bill showing each service, pharmacy, and consumable charge. Request a copy at the Inpatient Billing Desk during discharge or anytime via MRD/Billing.', mr: 'प्रत्येक रुग्णाला प्रत्येक सेवेचा व औषधांचा तपशील असलेले प्रिंटेड बिल मिळण्याचा हक्क आहे; डिस्चार्जच्या वेळी बिलिंग काऊंटरवरून ते घ्या.', hi: 'हर मरीज को हर सेवा और दवाई का मदवार प्रिंटेड बिल पाने का अधिकार है; डिस्चार्ज के समय बिलिंग काउंटर से प्राप्त करें।' },
  },
  {
    id: 'faq-second-opinion',
    question: { en: 'Can I request a second opinion?', mr: 'मी दुसरे वैद्यकीय मत घेऊ शकतो का?', hi: 'क्या मैं दूसरी चिकित्सकीय राय ले सकता हूँ?' },
    answer: { en: 'Yes. Under the Maharashtra Patient Rights guidelines, patients have the right to seek a second opinion from another qualified specialist using copies of their medical reports and clinical summary.', mr: 'होय. महाराष्ट्र रुग्ण हक्क नियमांनुसार तुम्ही तुमच्या तपासणी अहवालांच्या प्रतींसह अन्य तज्ज्ञ डॉक्टरांचा सल्ला घेऊ शकता.', hi: 'हाँ। महाराष्ट्र रोगी अधिकार दिशानिर्देशों के तहत आप अपनी रिपोर्ट की प्रतियों के साथ किसी अन्य विशेषज्ञ से दूसरी राय ले सकते हैं।' },
  },
  {
    id: 'faq-discharge-summary',
    question: { en: 'How do I get my discharge summary?', mr: 'डिस्चार्ज समरी (Discharge Card) कशी मिळते?', hi: 'मुझे मेरा डिस्चार्ज सारांश कैसे मिलेगा?' },
    answer: { en: 'Your treating clinical team prepares and signs the Discharge Summary once discharge is approved. Nursing and ward coordinators hand over the summary alongside prescriptions and diagnostic reports prior to departure.', mr: 'सुट्टी मंजूर झाल्यावर डॉक्टर स्वाक्षरीकृत डिस्चार्ज समरी तयार करतात आणि वॉर्डमधील नर्सिंग स्टाफ ती अहवालांसह सुपूर्द करतात.', hi: 'छुट्टी की स्वीकृति के बाद डॉक्टर हस्ताक्षरित डिस्चार्ज सारांश तैयार करते हैं, जिसे नर्सिंग स्टाफ रिपोर्टों के साथ सौंपता है।' },
  },
  {
    id: 'faq-insurance',
    question: { en: 'Does the hospital accept insurance?', mr: 'रुग्णालयात आरोग्य विमा / कॅशलेस सुविधा चालते का?', hi: 'क्या अस्पताल स्वास्थ्य बीमा स्वीकार करता है?' },
    answer: { en: 'TPA and cashless insurance availability depends strictly on hospital-confirmed empanelment agreements and insurer pre-authorisation. Check the Insurance Desk with your active policy card prior to admission.', mr: 'विमा व कॅशलेस सुविधा केवळ रुग्णालयाशी करार असलेल्या विमा कंपन्या आणि त्यांच्या पूर्व-मंजुरीवर (Pre-auth) अवलंबून असते. भरतीपूर्वी TPA कक्षात खात्री करा.', hi: 'कैशलेस बीमा केवल अस्पताल के पैनलबद्ध बीमाकर्ताओं और प्री-ऑथोराइजेशन स्वीकृति पर निर्भर करता है। भर्ती से पहले बीमा डेस्क पर पुष्टि करें।' },
  },
  {
    id: 'faq-billing-correction',
    question: { en: 'How do I request a billing correction?', mr: 'बिलामध्ये दुरुस्ती करण्यासाठी काय करावे?', hi: 'मैं बिल में सुधार का अनुरोध कैसे करूँ?' },
    answer: { en: 'Review your draft or final bill before payment, highlight any unclear item to the Billing Supervisor, and escalate unresolved concerns to the Hospital Grievance Officer or Reception Complaint Register.', mr: 'पेमेंटपूर्वी बिलाची तपासणी करून बिलिंग अधिकाऱ्यांच्या निदर्शनास चूक आणा; समाधान न झाल्यास तक्रार निवारण अधिकाऱ्यांकडे लेखी तक्रार नोंदवा.', hi: 'भुगतान से पहले बिल की जांच कर बिलिंग सुपरवाइजर को त्रुटि बताएं; समाधान न होने पर शिकायत अधिकारी या शिकायत रजिस्टर में दर्ज करें।' },
  },
]
