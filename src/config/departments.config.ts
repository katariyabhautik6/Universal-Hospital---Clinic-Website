import type {
  AdvancedFacilityItem,
  DepartmentDetail,
  MedicalServiceItem,
} from '@/types/hospital.types'

/**
 * Editable sample departments and medical services data for this single hospital.
 * Clearly marked as sample placeholders — confirm all clinical offerings,
 * equipment, and department schedules with verified hospital records before launch.
 */

export const hospitalDepartments: DepartmentDetail[] = [
  {
    id: 'cardiology',
    slug: 'cardiology',
    name: 'Cardiology',
    floorLabel: 'North Wing · Level 4',
    iconKey: 'cardiology',
    imageKey: 'cardiology',
    shortDescription:
      'Preventive heart screening, blood pressure management, and outpatient cardiac consultations.',
    keyTreatments: [
      '12-Lead ECG & Cardiac Risk Assessment',
      'Hypertension & Cholesterol Care',
      'Echocardiography Review',
    ],
    overview: [
      'This is a sample overview for the Cardiology Department at Meridian Care Hospital. It outlines how preventive heart evaluations, routine cardiac checkups, and post-treatment follow-ups can be presented for patients and families.',
      'Replace this editable sample copy with your hospital’s confirmed cardiac consultation capabilities, diagnostic tools, and clinical care pathways.',
    ],
    treatmentsOffered: [
      'Preventive cardiac screening and risk evaluation',
      'Hypertension and lipid management clinics',
      '12-lead ECG and non-invasive cardiac monitoring',
      'Chest pain evaluation and specialist referral coordination',
      'Post-hospitalization cardiac recovery follow-ups',
      'Heart health counseling and lifestyle guidance',
    ],
    equipmentAndFacilities: [
      'Dedicated outpatient cardiology consultation suites',
      'Digital electrocardiography (ECG) assessment bay',
      'Integrated laboratory lipid and biomarker workflow',
      'Coordinated access to emergency stabilization protocols',
    ],
    faqs: [
      {
        question: 'What should I bring to a Cardiology consultation?',
        answer:
          'Please bring any previous ECG reports, blood pressure logs, echocardiogram summaries, and a current list of daily medications.',
      },
      {
        question: 'Can diagnostic heart tests be arranged on the same day?',
        answer:
          'Routine outpatient ECG and basic blood panels are typically coordinated on the same day depending on clinic schedule.',
      },
      {
        question: 'How do I book an appointment with the Cardiology team?',
        answer:
          'Use any Book Appointment button on this page to preselect Cardiology on the online visit request form.',
      },
    ],
    isSample: true,
  },
  {
    id: 'orthopedics',
    slug: 'orthopedics',
    name: 'Orthopedics',
    floorLabel: 'Main Block · Level 3',
    iconKey: 'orthopedics',
    imageKey: 'orthopedics',
    shortDescription:
      'Evaluation and rehabilitation support for bone, joint, spine, and sports-related injuries.',
    keyTreatments: [
      'Joint Pain & Arthritis Evaluation',
      'Fracture & Sprain Management',
      'Spine & Mobility Consultations',
    ],
    overview: [
      'Sample introduction for the Orthopedics Department. Designed to help patients understand bone, joint, ligament, and mobility consultations available within the hospital.',
      'Confirm and update all clinical procedures, surgical offerings, and rehabilitation capabilities before live publication.',
    ],
    treatmentsOffered: [
      'Osteoarthritis and chronic joint pain assessment',
      'Fracture stabilization and cast care',
      'Sports ligament and tendon injury consultation',
      'Neck, back, and posture evaluation',
      'Joint replacement readiness and follow-up guidance',
      'Coordinated physiotherapy referral planning',
    ],
    equipmentAndFacilities: [
      'Orthopedic examination and plaster care room',
      'Digital radiology and imaging coordination',
      'Close collaboration with inpatient recovery rooms',
      'Direct referral bridge to Physiotherapy & Rehab',
    ],
    faqs: [
      {
        question: 'Should I bring existing X-rays or MRI scans?',
        answer:
          'Yes, bringing prior X-rays, MRI films, or reports helps your orthopedic consultant review joint progression without unnecessary repeat imaging.',
      },
      {
        question: 'Does Orthopedics coordinate with Physiotherapy?',
        answer:
          'Yes, post-injury and post-consultation exercise plans are coordinated closely with our Physiotherapy team.',
      },
      {
        question: 'Are urgent fracture evaluations handled here?',
        answer:
          'Acute injuries and suspected fractures are evaluated promptly through Emergency Care or scheduled Orthopedic OPD slots.',
      },
    ],
    isSample: true,
  },
  {
    id: 'neurology',
    slug: 'neurology',
    name: 'Neurology',
    floorLabel: 'East Pavilion · Level 4',
    iconKey: 'neurology',
    imageKey: 'neurology',
    shortDescription:
      'Assessment and ongoing care for headaches, nerve conditions, balance issues, and stroke follow-up.',
    keyTreatments: [
      'Migraine & Headache Clinics',
      'Neuropathy & Nerve Care',
      'Stroke Recovery Follow-up',
    ],
    overview: [
      'Editable sample overview for the Neurology Department. Focuses on calm, structured diagnostic evaluation for brain, spine, and peripheral nerve symptoms.',
      'Replace placeholder listings with verified neurodiagnostic capabilities and specialist consultation hours.',
    ],
    treatmentsOffered: [
      'Chronic migraine and tension headache management',
      'Peripheral neuropathy and tingling evaluation',
      'Post-stroke preventive follow-up and risk review',
      'Dizziness, vertigo, and balance disorder assessment',
      'Memory and cognitive wellness consultations',
      'Seizure disorder monitoring and medication review',
    ],
    equipmentAndFacilities: [
      'Calm outpatient neurological examination rooms',
      'Wide-bore diagnostic MRI coordination',
      'Multidisciplinary linkage with General Medicine & Rehab',
      'Structured outpatient medication review logs',
    ],
    faqs: [
      {
        question: 'What helps prepare for a first Neurology visit?',
        answer:
          'Keeping a brief timeline of symptoms—such as headache frequency, triggers, or numbness duration—is very helpful during consultation.',
      },
      {
        question: 'Are MRI scans available through the hospital?',
        answer:
          'Imaging referrals can be coordinated through the hospital’s Radiology and Imaging desk once confirmed with your clinician.',
      },
      {
        question: 'Can family members join the consultation?',
        answer:
          'Yes, patients are welcome to bring a family member or caregiver for support during consultation.',
      },
    ],
    isSample: true,
  },
  {
    id: 'pediatrics',
    slug: 'pediatrics',
    name: 'Pediatrics',
    floorLabel: 'Family Wing · Level 2',
    iconKey: 'pediatrics',
    imageKey: 'pediatrics',
    shortDescription:
      'Gentle medical care for newborns, infants, children, and adolescents in a welcoming space.',
    keyTreatments: [
      'Newborn & Well-Baby Checkups',
      'Childhood Immunization Guidance',
      'Pediatric Fever & Acute Care',
    ],
    overview: [
      'Sample department overview for Pediatrics. Structured to showcase routine developmental checkups, parent counseling, and acute childhood illness visits in a reassuring environment.',
      'Update immunization protocols, neonatal facilities, and clinic timings to match verified hospital standards.',
    ],
    treatmentsOffered: [
      'Well-baby growth and developmental milestones',
      'Routine childhood vaccination schedules',
      'Acute pediatric respiratory and fever consultations',
      'Childhood nutrition and feeding guidance',
      'Allergy and pediatric skin sensitivity review',
      'School health checkup assessments',
    ],
    equipmentAndFacilities: [
      'Child-friendly outpatient waiting and exam rooms',
      'Pediatric height, weight, and growth tracking tools',
      'Temperature-monitored vaccine storage support',
      'Dedicated family seating and nursing assistance',
    ],
    faqs: [
      {
        question: 'What should parents carry for a Pediatric visit?',
        answer:
          'Please bring your child’s immunization record booklet and any previous growth or prescription notes.',
      },
      {
        question: 'Are separate well-child and acute slots available?',
        answer:
          'Sample morning OPD sessions can be requested for routine checkups and immunizations.',
      },
      {
        question: 'Does the hospital support pediatric blood tests?',
        answer:
          'Routine laboratory sample collection is available on campus with gentle pediatric care.',
      },
    ],
    isSample: true,
  },
  {
    id: 'dermatology',
    slug: 'dermatology',
    name: 'Dermatology',
    floorLabel: 'Outpatient Block · Level 2',
    iconKey: 'dermatology',
    imageKey: 'dermatology',
    shortDescription:
      'Clinical evaluation for skin allergies, eczema, acne, hair concerns, and preventive skin care.',
    keyTreatments: [
      'Skin Allergy & Rash Diagnosis',
      'Acne & Eczema Management',
      'Hair & Scalp Consultations',
    ],
    overview: [
      'Editable sample description for Dermatology. Covers medical diagnosis and practical care plans for common and chronic skin, hair, and nail conditions.',
      'Verify and replace placeholder treatments with confirmed dermatology clinic procedures.',
    ],
    treatmentsOffered: [
      'Eczema, psoriasis, and chronic dermatitis care',
      'Medical acne and scar prevention plans',
      'Fungal and bacterial skin infection treatment',
      'Hair fall and scalp health evaluation',
      'Skin allergy patch and trigger review',
      'Preventive mole and sun-damage checks',
    ],
    equipmentAndFacilities: [
      'Well-lit dermatological examination suites',
      'Clinical magnification and skin inspection tools',
      'In-house pharmacy dispensing for prescribed topicals',
      'Private, hygienic consultation rooms',
    ],
    faqs: [
      {
        question: 'Should I stop applying creams before my appointment?',
        answer:
          'Avoid applying heavy cosmetics on the affected area on the day of visit, and bring photos or names of creams you have already tried.',
      },
      {
        question: 'Are pediatric skin rashes also evaluated?',
        answer:
          'Yes, Dermatology works closely with Pediatrics for childhood rashes and sensitive skin concerns.',
      },
      {
        question: 'Can prescribed creams be collected at the hospital?',
        answer:
          'Common dermatological prescriptions are supported through the hospital’s Pharmacy Services.',
      },
    ],
    isSample: true,
  },
  {
    id: 'general-medicine',
    slug: 'general-medicine',
    name: 'General Medicine',
    floorLabel: 'Outpatient Block · Level 1',
    iconKey: 'generalMedicine',
    imageKey: 'generalMedicine',
    shortDescription:
      'Primary adult care, fever evaluation, diabetes & blood pressure management, and health checkups.',
    keyTreatments: [
      'Fever & Infection Evaluation',
      'Diabetes & Thyroid Management',
      'Annual Preventive Health Checkups',
    ],
    overview: [
      'Sample overview for General Medicine—often the first clinical touchpoint for adult patients seeking clear diagnosis, chronic disease follow-up, or preventive health screening.',
      'Customize with confirmed physician hours and internal medicine protocols before launch.',
    ],
    treatmentsOffered: [
      'Acute fever, respiratory, and seasonal infection care',
      'Type 2 diabetes and metabolic monitoring',
      'Thyroid and blood pressure management',
      'Comprehensive adult health checkup reviews',
      'Pre-operative medical fitness assessments',
      'Coordinated specialist referrals across departments',
    ],
    equipmentAndFacilities: [
      'Accessible ground-level outpatient consultation rooms',
      'Rapid connection to Laboratory Testing & ECG',
      'Integrated electronic visit notes within the hospital',
      'Calm waiting lounge with nursing triage support',
    ],
    faqs: [
      {
        question: 'When should I consult General Medicine first?',
        answer:
          'General Medicine is ideal when you have fever, fatigue, overlapping symptoms, or need routine diabetes and blood pressure follow-up.',
      },
      {
        question: 'Do I need fasting for a preventive health checkup?',
        answer:
          'Some blood sugar and lipid panels require 8–10 hours of overnight fasting; our reception desk confirms preparation steps when scheduling.',
      },
      {
        question: 'Can I be referred to a specialist if needed?',
        answer:
          'Yes, your physician can coordinate direct follow-up with Cardiology, Neurology, or other hospital departments.',
      },
    ],
    isSample: true,
  },
  {
    id: 'gynecology',
    slug: 'gynecology',
    name: 'Gynecology',
    floorLabel: 'Family Wing · Level 3',
    iconKey: 'gynecology',
    imageKey: 'clinicalSuite',
    shortDescription:
      'Respectful women’s health consultations, preventive screenings, prenatal guidance, and hormonal care.',
    keyTreatments: [
      'Women’s Preventive Screenings',
      'Prenatal & Maternal Consultations',
      'PCOS & Menstrual Health Care',
    ],
    overview: [
      'Sample placeholder overview for the Gynecology Department. Focuses on privacy, respectful listening, and evidence-led care across all stages of women’s health.',
      'Update this section with confirmed obstetrics, maternity, and gynecological services offered by the hospital.',
    ],
    treatmentsOffered: [
      'Routine gynecological health checkups',
      'Antenatal care and pregnancy wellness follow-ups',
      'Menstrual health and PCOS evaluation',
      'Menopause support and bone health counseling',
      'Preventive cervical and breast health screening guidance',
      'Nutritional and iron-deficiency counseling',
    ],
    equipmentAndFacilities: [
      'Private, comfortable women’s consultation suites',
      'Coordinated ultrasound and laboratory testing support',
      'Attentive female nursing support during examinations',
      'Clean recovery and observation rooms',
    ],
    faqs: [
      {
        question: 'Are female clinicians and nursing staff available?',
        answer:
          'Patient comfort and privacy are prioritized; confirm clinician availability with our appointment desk when booking.',
      },
      {
        question: 'Does Gynecology coordinate prenatal blood tests and scans?',
        answer:
          'Yes, routine antenatal lab panels and imaging referrals are coordinated smoothly within the hospital.',
      },
      {
        question: 'Can adolescents visit for menstrual health advice?',
        answer:
          'Yes, respectful consultations for adolescent wellness and cycle guidance can be scheduled with a parent or guardian.',
      },
    ],
    isSample: true,
  },
  {
    id: 'ent',
    slug: 'ent',
    name: 'ENT',
    floorLabel: 'Outpatient Block · Level 2',
    iconKey: 'ent',
    imageKey: 'ent',
    shortDescription:
      'Focused diagnosis and care for ear, nose, throat, sinus, voice, and balance concerns.',
    keyTreatments: [
      'Sinusitis & Nasal Allergy Care',
      'Ear Infection & Hearing Checks',
      'Throat & Tonsil Consultations',
    ],
    overview: [
      'Sample overview for Ear, Nose & Throat (ENT) care. Covers common respiratory allergies, ear discomfort, throat infections, and voice evaluation for adults and children.',
      'Replace placeholder listings with verified ENT diagnostic scopes and surgical capabilities before launch.',
    ],
    treatmentsOffered: [
      'Acute and chronic ear infection management',
      'Safe earwax evaluation and removal',
      'Sinus pressure and allergic rhinitis care',
      'Sore throat, tonsillitis, and voice strain assessment',
      'Vertigo and inner-ear balance screening',
      'Pediatric ENT consultations',
    ],
    equipmentAndFacilities: [
      'Modern ENT reclining examination unit',
      'Clinical otoscope and magnified ENT inspection tools',
      'Sterile outpatient instrument handling protocols',
      'Integrated allergy lab testing support',
    ],
    faqs: [
      {
        question: 'Does ENT treat both children and adults?',
        answer:
          'Yes, ENT evaluations support both pediatric ear/tonsil concerns and adult sinus or hearing issues.',
      },
      {
        question: 'Should I use ear drops before an ENT exam?',
        answer:
          'Unless already prescribed by a doctor, avoid inserting over-the-counter drops right before your exam so the clinician gets a clear view.',
      },
      {
        question: 'Can sinus allergies be evaluated here?',
        answer:
          'Yes, nasal congestion, recurring sinus discomfort, and seasonal triggers are routinely assessed.',
      },
    ],
    isSample: true,
  },
  {
    id: 'dentistry',
    slug: 'dentistry',
    name: 'Dentistry',
    floorLabel: 'Outpatient Block · Level 1',
    iconKey: 'dentistry',
    imageKey: 'dentistry',
    shortDescription:
      'Preventive oral checkups, gentle dental hygiene, cavity care, and toothache relief.',
    keyTreatments: [
      'Oral Checkups & Dental Hygiene',
      'Toothache & Cavity Care',
      'Gum Health Consultations',
    ],
    overview: [
      'Sample overview for the Dentistry Department. Emphasizes gentle preventive dental checkups, sterile instrument practices, and coordinated oral health care inside a hospital setting.',
      'Confirm specific restorative, orthodontic, or oral surgery offerings before publishing live.',
    ],
    treatmentsOffered: [
      'Comprehensive dental examinations and checkups',
      'Professional scaling and preventive oral hygiene',
      'Toothache, sensitivity, and cavity restorations',
      'Gum inflammation and periodontal care',
      'Routine tooth extraction guidance',
      'Pediatric preventive dental checkups',
    ],
    equipmentAndFacilities: [
      'Ergonomic hospital dental chair and LED clinical lighting',
      'Dedicated autoclave sterilization protocols for instruments',
      'Digital oral assessment support',
      'Hospital-grade hygiene and infection control standards',
    ],
    faqs: [
      {
        question: 'How often is a routine dental checkup recommended?',
        answer:
          'Most patients benefit from a preventive dental checkup and cleaning every 6 months, or sooner if experiencing sensitivity.',
      },
      {
        question: 'Can medically complex patients visit hospital Dentistry?',
        answer:
          'Yes, hospital-based dental care allows coordination with General Medicine or Cardiology for patients taking blood thinners or managing diabetes.',
      },
      {
        question: 'Are sterile instruments used for every patient?',
        answer:
          'Yes, strict single-use consumables and sterilized instrument trays are maintained for every consultation.',
      },
    ],
    isSample: true,
  },
  {
    id: 'physiotherapy',
    slug: 'physiotherapy',
    name: 'Physiotherapy',
    floorLabel: 'Rehab Wing · Ground Level',
    iconKey: 'physiotherapy',
    imageKey: 'physiotherapy',
    shortDescription:
      'Guided mobility recovery, post-injury rehabilitation, posture therapy, and pain relief programs.',
    keyTreatments: [
      'Post-Orthopedic Rehabilitation',
      'Back, Neck & Posture Therapy',
      'Mobility & Balance Training',
    ],
    overview: [
      'Editable sample overview for Physiotherapy & Rehabilitation. Focuses on helping patients regain strength, joint flexibility, and confidence after injury, surgery, or chronic strain.',
      'Customize with verified physiotherapy modalities and session schedules before launch.',
    ],
    treatmentsOffered: [
      'Post-fracture and post-surgical joint mobilization',
      'Lower back, cervical neck, and sciatica rehab',
      'Sports recovery and muscle strengthening plans',
      'Balance and gait training for older adults',
      'Stroke and neurological mobility support',
      'Home exercise instruction and ergonomic advice',
    ],
    equipmentAndFacilities: [
      'Sunlit ground-floor rehabilitation studio',
      'Parallel walking bars, therapy mats, and balance tools',
      'Resistance bands and progressive strength stations',
      'Wheelchair-accessible entry and calm recovery space',
    ],
    faqs: [
      {
        question: 'What should I wear to a Physiotherapy session?',
        answer:
          'Wear loose, comfortable clothing and supportive flat shoes so you can move and stretch easily during evaluation.',
      },
      {
        question: 'Do I need a doctor’s referral for Physiotherapy?',
        answer:
          'You can book directly or be referred by Orthopedics, Neurology, or General Medicine for coordinated recovery.',
      },
      {
        question: 'Will I receive exercises to practice at home?',
        answer:
          'Yes, guided home-exercise routines are typically shared to support steady progress between clinic visits.',
      },
    ],
    isSample: true,
  },
  {
    id: 'gastroenterology',
    slug: 'gastroenterology',
    name: 'Gastroenterology',
    floorLabel: 'Main Block · Level 3',
    iconKey: 'gastroenterology',
    imageKey: 'gastroenterology',
    shortDescription:
      'Diagnostic care for acidity, digestive discomfort, liver wellness, and nutritional gut health.',
    keyTreatments: [
      'Acidity & Reflux Management',
      'Digestive & Liver Consultations',
      'Endoscopy Evaluation Guidance',
    ],
    overview: [
      'Sample overview for the Gastroenterology Department. Supports structured evaluation of digestive symptoms, liver function monitoring, and practical dietary guidance.',
      'Update with confirmed endoscopic procedures and specialist schedules before publishing.',
    ],
    treatmentsOffered: [
      'Acid reflux (GERD), gastritis, and ulcer care',
      'Irritable bowel and chronic bloating assessment',
      'Fatty liver and hepatitis follow-up',
      'Diagnostic endoscopy and screening guidance',
      'Abdominal pain and appetite change evaluation',
      'Digestive nutrition and hydration counseling',
    ],
    equipmentAndFacilities: [
      'Dedicated digestive health consultation suite',
      'Diagnostic imaging and blood panel integration',
      'Clean procedural monitoring bay',
      'Coordinated inpatient recovery support when needed',
    ],
    faqs: [
      {
        question: 'When should persistent acidity or stomach pain be checked?',
        answer:
          'Symptoms lasting more than two weeks, unexplained weight loss, or difficulty swallowing should be evaluated promptly by a clinician.',
      },
      {
        question: 'Are liver and digestive lab panels available on site?',
        answer:
          'Yes, routine liver function tests and stool/blood diagnostics are supported via Laboratory Testing.',
      },
      {
        question: 'Do Gastroenterology visits include dietary guidance?',
        answer:
          'Consultations typically include practical meal-timing and trigger-avoidance advice tailored to your diagnosis.',
      },
    ],
    isSample: true,
  },
  {
    id: 'emergency-medicine',
    slug: 'emergency-medicine',
    name: 'Emergency Medicine',
    floorLabel: 'Ground Level · Urgent Entry',
    iconKey: 'emergencyMedicine',
    imageKey: 'emergencySuite',
    shortDescription:
      'Immediate clinical triage, urgent stabilization, trauma assessment, and acute care coordination.',
    keyTreatments: [
      'Rapid Triage & Stabilization',
      'Acute Trauma & Injury Care',
      '24/7 Urgent Observation',
    ],
    overview: [
      'Sample overview for Emergency Medicine. Structured to present round-the-clock urgent evaluation, triage prioritization, and direct admission pathways inside a single hospital.',
      'Always verify your hospital’s exact emergency trauma level, ambulance availability, and local emergency numbers before going live.',
    ],
    treatmentsOffered: [
      'Immediate vital-sign triage and stabilization',
      'Acute chest pain and breathing distress response',
      'Minor and acute trauma wound care',
      'Sudden high fever and dehydration management',
      'Urgent fracture immobilization and imaging referral',
      'Direct inpatient or specialist escalation',
    ],
    equipmentAndFacilities: [
      'Dedicated ground-floor ambulance & urgent arrival bay',
      'Continuous bedside cardiac and oxygen monitoring',
      'High-acuity stabilization and resuscitation equipment',
      'Rapid access to Pharmacy and Diagnostic Imaging',
    ],
    faqs: [
      {
        question: 'What should someone do in a life-threatening emergency?',
        answer:
          'Always call local emergency medical services immediately or proceed directly to the nearest emergency department without waiting for an online booking.',
      },
      {
        question: 'Is an online appointment needed for Emergency Care?',
        answer:
          'No—urgent cases are triaged in person on arrival. Online appointments are intended only for scheduled outpatient visits.',
      },
      {
        question: 'Can diagnostic tests run urgently for emergency patients?',
        answer:
          'Urgent ECG, stabilization lab work, and imaging coordination are prioritized alongside clinical triage.',
      },
    ],
    isSample: true,
  },
  {
    id: 'oncology',
    slug: 'oncology',
    name: 'Oncology & Cancer Care',
    floorLabel: 'Specialty Wing · Level 4',
    iconKey: 'oncology',
    imageKey: 'oncology',
    shortDescription:
      'Structured cancer screening, biopsy evaluation, multidisciplinary case review, and day-care oncology support.',
    keyTreatments: [
      'Early Cancer Screening',
      'Day-Care Oncology Guidance',
      'Multidisciplinary Tumor Review',
    ],
    overview: [
      'Our Oncology & Cancer Care department brings preventive cancer screening, diagnostic coordination, and compassionate day-care consultation together in a calm healing setting.',
      'Please verify exact medical oncology, surgical oncology, or radiation capabilities with the hospital administration desk prior to scheduling.',
    ],
    treatmentsOffered: [
      'Preventive cervical, breast, and oral cancer screening',
      'Diagnostic biopsy and pathology staging coordination',
      'Multidisciplinary case evaluation and second opinions',
      'Day-care infusion lounge orientation and symptom support',
      'Palliative comfort and nutrition counseling',
    ],
    equipmentAndFacilities: [
      'Calm, natural-lit day-care consultation and infusion bays',
      'Integrated pathology and imaging diagnostic linkage',
      'Supportive nursing monitoring and family counseling rooms',
    ],
    faqs: [
      {
        question: 'What reports should be brought for an Oncology consultation?',
        answer:
          'Please bring prior biopsy histopathology reports, CT/MRI/PET scans, blood test summaries, and current medication lists.',
      },
      {
        question: 'Are second opinions supported?',
        answer:
          'Yes, patients may request an organized second-opinion review of existing reports with our consulting physicians.',
      },
    ],
    isSample: true,
  },
  {
    id: 'nephrology-urology',
    slug: 'nephrology-urology',
    name: 'Nephrology & Urology',
    floorLabel: 'Specialty Wing · Level 2',
    iconKey: 'nephrologyUrology',
    imageKey: 'nephrologyUrology',
    shortDescription:
      'Kidney function care, dialysis unit coordination, kidney stone management, and urological evaluations.',
    keyTreatments: [
      'Kidney Health & Hypertension Care',
      'Stone & Urinary Tract Consultation',
      'Dialysis Coordination Support',
    ],
    overview: [
      'Focused on medical kidney disorders, urinary tract evaluations, stone disease planning, and structured renal monitoring.',
      'Patients can confirm dialysis session slots and approved package tariffs directly with hospital billing.',
    ],
    treatmentsOffered: [
      'Chronic kidney disease monitoring and diet guidance',
      'Hypertension and electrolyte imbalance evaluation',
      'Kidney stone assessment and medical/surgical referral',
      'Prostate and urinary tract infection management',
      'Structured outpatient renal checkups',
    ],
    equipmentAndFacilities: [
      'Dedicated renal care consultation and dialysis bay design',
      'On-site renal function panel and ultrasound coordination',
      'Comfortable reclined care stations with vitals monitoring',
    ],
    faqs: [
      {
        question: 'Should patients fast before a kidney health checkup?',
        answer:
          'Fasting may be helpful if blood sugar or lipid panels are combined; confirm with reception when booking.',
      },
      {
        question: 'Are dialysis slots pre-scheduled?',
        answer:
          'Yes, regular renal support sessions require advance coordination with the nephrology nursing desk.',
      },
    ],
    isSample: true,
  },
  {
    id: 'pulmonology',
    slug: 'pulmonology',
    name: 'Pulmonology & Chest Care',
    floorLabel: 'East Pavilion · Level 2',
    iconKey: 'pulmonology',
    imageKey: 'pulmonology',
    shortDescription:
      'Asthma, COPD, chronic cough, respiratory allergy evaluation, and lung function diagnostics.',
    keyTreatments: [
      'Asthma & COPD Management',
      'Spirometry & Lung Testing',
      'Sleep & Allergy Evaluation',
    ],
    overview: [
      'Evaluates breathing difficulty, recurrent bronchitis, asthma triggers, sleep-related breathing concerns, and preventive chest health.',
      'Coordinates closely with radiology and critical care teams for complete respiratory support.',
    ],
    treatmentsOffered: [
      'Adult & pediatric asthma management and inhaler counseling',
      'COPD and chronic bronchitis long-term care plans',
      'Pulmonary function / spirometry breathing assessment',
      'Persistent cough, chest congestion, and allergy workup',
      'Post-infection lung recovery follow-ups',
    ],
    equipmentAndFacilities: [
      'Pulmonary function testing (spirometry) clinic station',
      'Nebulization and oxygen saturation monitoring bay',
      'Direct coordination with chest imaging and laboratory tests',
    ],
    faqs: [
      {
        question: 'Should inhalers be paused before a lung function test?',
        answer:
          'Sometimes clinicians advise holding short-acting inhalers briefly before spirometry; please confirm with your doctor.',
      },
    ],
    isSample: true,
  },
  {
    id: 'ophthalmology',
    slug: 'ophthalmology',
    name: 'Ophthalmology (Eye Care)',
    floorLabel: 'Outpatient Block · Level 2',
    iconKey: 'ophthalmology',
    imageKey: 'ophthalmology',
    shortDescription:
      'Comprehensive vision exams, cataract evaluation, glaucoma screening, and diabetic eye checks.',
    keyTreatments: [
      'Comprehensive Eye Checkups',
      'Cataract & Glaucoma Screening',
      'Diabetic Retinal Evaluation',
    ],
    overview: [
      'Structured outpatient eye consultations for refractive vision assessment, age-related cataract guidance, and chronic eye disease screening.',
    ],
    treatmentsOffered: [
      'Slit-lamp anterior segment and retina examination',
      'Cataract assessment and surgical counseling',
      'Intraocular pressure and glaucoma screening',
      'Diabetic and hypertensive retinopathy checkups',
      'Computer vision strain and dry-eye care',
    ],
    equipmentAndFacilities: [
      'Slit-lamp biomicroscope and automated phoropter unit',
      'Clean sterile ophthalmic exam suite',
      'Vision testing lane with comfort seating',
    ],
    faqs: [
      {
        question: 'Will eye dilation drops be used during a retina check?',
        answer:
          'Dilating drops may blur near vision temporarily for 2–4 hours, so arranging a companion driver is helpful.',
      },
    ],
    isSample: true,
  },
  {
    id: 'critical-care-icu',
    slug: 'critical-care-icu',
    name: 'Critical Care & ICU',
    floorLabel: 'Emergency Wing · Level 2',
    iconKey: 'criticalCareIcu',
    imageKey: 'criticalCareIcu',
    shortDescription:
      '24/7 intensive monitoring, post-operative stabilization, and multi-parameter critical support.',
    keyTreatments: [
      'Continuous Bedside Monitoring',
      'Post-Operative ICU Support',
      '24/7 Critical Stabilization',
    ],
    overview: [
      'Round-the-clock intensive observation designed for medically complex inpatients and post-operative recovery requiring close specialist supervision.',
    ],
    treatmentsOffered: [
      'Continuous ECG, invasive & non-invasive vitals telemetry',
      'Post-surgical high-dependency stabilization',
      'Sepsis and severe infection intensive management',
      'Coordinated family counseling and daily updates',
    ],
    equipmentAndFacilities: [
      'Glass-partitioned ICU isolation and observation bays',
      'Multi-parameter bedside monitors and infusion pumps',
      'Coordinated 24/7 access to laboratory and imaging',
    ],
    faqs: [
      {
        question: 'What are ICU visiting guidelines for family members?',
        answer:
          'Short, controlled visits keep the ICU infection-free and calm; follow nursing desk instructions at arrival.',
      },
    ],
    isSample: true,
  },
  {
    id: 'radiology-diagnostics',
    slug: 'radiology-diagnostics',
    name: 'Radiology & Diagnostics',
    floorLabel: 'Main Block · Ground Level',
    iconKey: 'radiologyDiagnostics',
    imageKey: 'diagnosticsMri',
    shortDescription:
      'Wide-bore MRI coordination, ultrasound imaging, digital X-ray, and accredited pathology workflows.',
    keyTreatments: [
      'Wide-Bore MRI & CT Review',
      'Ultrasound & Doppler Screening',
      'Digital X-Ray & Blood Panels',
    ],
    overview: [
      'Integrated diagnostic imaging and clinical pathology helping physicians diagnose conditions accurately with minimal patient waiting.',
    ],
    treatmentsOffered: [
      'Wide-bore MRI and diagnostic scan coordination',
      'Abdominal, pelvic, and pregnancy ultrasound workflows',
      'Digital chest and orthopedic X-ray imaging',
      'Structured blood, thyroid, lipid, and liver panels',
    ],
    equipmentAndFacilities: [
      'Quiet wide-bore imaging bay built for patient comfort',
      'Sanitized pathology sample collection suites',
      'Digital report access through the hospital desk',
    ],
    faqs: [
      {
        question: 'When are diagnostic test tariffs shared?',
        answer:
          'Check our Treatment Price List page or request the exact approved investigation charge at the diagnostics reception desk before scanning.',
      },
    ],
    isSample: true,
  },
]

export const medicalServicesList: MedicalServiceItem[] = [
  {
    id: 'emergency-care',
    title: 'Emergency Care',
    category: 'Urgent Access',
    description:
      'Prompt clinical triage, stabilization, and urgent care coordination for sudden illness or injury.',
    highlights: ['24/7 Triage Readiness', 'Bedside Monitoring'],
    imageKey: 'emergencySuite',
    iconKey: 'emergency',
    isSample: true,
  },
  {
    id: 'diagnostic-services',
    title: 'Diagnostic Services',
    category: 'Clinical Evaluation',
    description:
      'ECG, health checkup panels, and doctor-coordinated diagnostic pathways for timely clarity.',
    highlights: ['ECG & Vital Screening', 'Connected to OPD Doctors'],
    imageKey: 'cardiology',
    iconKey: 'diagnostics',
    isSample: true,
  },
  {
    id: 'laboratory-testing',
    title: 'Laboratory Testing',
    category: 'Pathology',
    description:
      'Clean sample collection and structured pathology workflows supporting routine and specialist blood work.',
    highlights: ['Blood & Metabolic Panels', 'Structured Lab Reporting'],
    imageKey: 'diagnosticLab',
    iconKey: 'laboratory',
    isSample: true,
  },
  {
    id: 'radiology-imaging',
    title: 'Radiology and Imaging',
    category: 'Imaging Suite',
    description:
      'Calm, patient-centered diagnostic imaging rooms designed to support clear specialist assessment.',
    highlights: ['Wide-Bore Imaging Comfort', 'Clinician Review Workflow'],
    imageKey: 'diagnosticsMri',
    iconKey: 'radiology',
    isSample: true,
  },
  {
    id: 'pharmacy-services',
    title: 'Pharmacy Services',
    category: 'Dispensing Support',
    description:
      'In-house prescription dispensing with dosage verification and clear medication guidance.',
    highlights: ['Verified Prescriptions', 'Dosage Counseling'],
    imageKey: 'pharmacy',
    iconKey: 'pharmacy',
    isSample: true,
  },
  {
    id: 'preventive-checkups',
    title: 'Preventive Health Checkups',
    category: 'Wellness Screening',
    description:
      'Structured annual health packages tailored for early screening of cardiac, metabolic, and family wellness.',
    highlights: ['Age & Risk Tailored', 'Doctor Review Included'],
    imageKey: 'generalMedicine',
    iconKey: 'preventive',
    isSample: true,
  },
  {
    id: 'inpatient-care',
    title: 'Inpatient Care',
    category: 'Recovery & Wards',
    description:
      'Clean, quiet recovery rooms and attentive nursing rounds designed for comfort and safe healing.',
    highlights: ['Private & Ward Options', '24/7 Nursing Support'],
    imageKey: 'patientRoom',
    iconKey: 'inpatient',
    isSample: true,
  },
  {
    id: 'outpatient-consultations',
    title: 'Outpatient Consultations',
    category: 'Scheduled OPD',
    description:
      'Unhurried specialist appointments across 18 hospital departments with clear follow-up notes.',
    highlights: ['18 Multispeciality Units', 'Easy Online Request'],
    imageKey: 'modernLounge',
    iconKey: 'outpatient',
    isSample: true,
  },
]

export const advancedFacilitiesList: AdvancedFacilityItem[] = [
  {
    id: 'modern-equipment',
    title: 'Modern Medical Equipment',
    subtitle: 'Clinical Precision',
    description:
      'Clean, well-maintained procedure suites and bedside monitoring instruments supporting safe, dependable clinical workflows.',
    imageKey: 'clinicalSuite',
    isSample: true,
  },
  {
    id: 'advanced-diagnostics',
    title: 'Advanced Diagnostic Facilities',
    subtitle: 'Imaging & Lab Readiness',
    description:
      'Integrated radiology and clinical pathology interiors built for accurate evaluation and minimal patient waiting time.',
    imageKey: 'clinicalLabInterior',
    isSample: true,
  },
  {
    id: 'comfortable-rooms',
    title: 'Comfortable Patient Rooms',
    subtitle: 'Restorative Recovery',
    description:
      'Thoughtfully lit inpatient rooms and wards arranged for privacy, family seating, and calm rest during recovery.',
    imageKey: 'patientWard',
    isSample: true,
  },
  {
    id: 'hygienic-environment',
    title: 'Clean and Hygienic Environment',
    subtitle: 'Infection Control Focus',
    description:
      'Sanitized arrival corridors, welcoming reception seating, and structured housekeeping standards throughout the hospital.',
    imageKey: 'modernLounge',
    isSample: true,
  },
]

export function getDepartmentBySlug(slug?: string | null): DepartmentDetail | undefined {
  if (!slug) return undefined
  return hospitalDepartments.find((dept) => dept.slug === slug)
}
