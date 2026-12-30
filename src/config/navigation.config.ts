import { hospitalDepartments } from '@/config/departments.config'
import { hospitalDoctors } from '@/config/doctors.config'
import { deptTranslations, footerUiCopy } from '@/config/translations.config'
import type {
  AboutHighlightItem,
  DepartmentPreview,
  DoctorPreview,
  FooterColumn,
  GalleryPhotoItem,
  HospitalFacilityItem,
  HospitalHighlight,
  MissionVisionValueItem,
  NavItem,
  SampleTariffItem,
  TestimonialItem,
  WhyChooseUsItem,
} from '@/types/hospital.types'

export const primaryNavigation: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Doctors', to: '/doctors' },
  { label: 'Departments', to: '/departments' },
  { label: 'Services', to: '/services' },
  { label: 'Patient Info', to: '/patient-information' },
  { label: 'Contact', to: '/contact' },
]

const departmentNavLinks: NavItem[] = hospitalDepartments.map((dept) => {
  const tr = deptTranslations[dept.slug]
  return {
    label: dept.name,
    labelI18n: tr?.name,
    priceTagI18n: tr?.priceLabel ?? {
      en: 'OPD Tariff: Hospital Desk',
      mr: 'ओपीडी शुल्क: रुग्णालय दरपत्रक',
      hi: 'ओपीडी शुल्क: अस्पताल दर सूची',
    },
    imageKey: dept.imageKey,
    to: `/departments/${dept.slug}`,
  }
})

const doctorNavLinks: NavItem[] = [
  {
    label: 'All Doctors Directory',
    labelI18n: { en: 'All Doctors Directory', mr: 'सर्व डॉक्टरांची यादी', hi: 'सभी डॉक्टरों की सूची' },
    to: '/doctors',
  },
  ...hospitalDoctors.map((doc) => ({
    label: doc.name,
    description: doc.specialty,
    to: `/doctors/${doc.id}`,
  })),
]

export const headerNavigation: NavItem[] = [
  {
    label: 'Home',
    labelI18n: { en: 'Home', mr: 'मुख्यपृष्ठ', hi: 'होम' },
    to: '/',
    isHomeIcon: true,
  },
  {
    label: 'Medical Specialities',
    labelI18n: {
      en: 'Medical Specialities',
      mr: 'वैद्यकीय विभाग',
      hi: 'चिकित्सा विभाग',
    },
    to: '/departments',
    dropdownColumns: [
      { links: departmentNavLinks.slice(0, 6) },
      { links: departmentNavLinks.slice(6, 12) },
      { links: departmentNavLinks.slice(12, 18) },
    ],
  },
  {
    label: 'Doctors',
    labelI18n: { en: 'Doctors', mr: 'डॉक्टर्स', hi: 'डॉक्टर' },
    to: '/doctors',
    subLinks: doctorNavLinks,
  },
  {
    label: 'About',
    labelI18n: { en: 'About', mr: 'माहिती', hi: 'हमारे बारे में' },
    to: '/about',
    subLinks: [
      {
        label: 'About Hospital',
        labelI18n: { en: 'About Hospital', mr: 'रुग्णालयाबद्दल', hi: 'अस्पताल परिचय' },
        to: '/about',
      },
      {
        label: 'Mission, Vision & Values',
        labelI18n: { en: 'Mission, Vision & Values', mr: 'ध्येय, दृष्टिकोन आणि मूल्ये', hi: 'लक्ष्य, दृष्टिकोण व मूल्य' },
        to: '/about#mission',
      },
      {
        label: 'Hospital Facilities',
        labelI18n: { en: 'Hospital Facilities', mr: 'रुग्णालय सुविधा', hi: 'अस्पताल सुविधाएं' },
        to: '/about#facilities',
      },
      {
        label: 'Photo Gallery',
        labelI18n: { en: 'Photo Gallery', mr: 'छायाचित्र दालन', hi: 'फोटो गैलरी' },
        to: '/about#gallery',
      },
      {
        label: 'Disclosures & Compliance',
        labelI18n: { en: 'Disclosures & Compliance', mr: 'नियम आणि दरपत्रक', hi: 'अनुपालन व दर सूची' },
        to: '/compliance',
      },
    ],
  },
  {
    label: 'Services',
    labelI18n: { en: 'Services', mr: 'सेवा', hi: 'सेवाएं' },
    to: '/services',
    subLinks: [
      {
        label: 'All Medical Services',
        labelI18n: { en: 'All Medical Services', mr: 'सर्व वैद्यकीय सेवा', hi: 'सभी चिकित्सा सेवाएं' },
        to: '/services',
      },
      {
        label: 'Treatments Directory',
        labelI18n: { en: 'Treatments Directory', mr: 'उपचार मार्गदर्शक', hi: 'उपचार निर्देशिका' },
        to: '/treatments',
      },
      {
        label: 'Surgeries & OT Guide',
        labelI18n: { en: 'Surgeries & OT Guide', mr: 'शस्त्रक्रिया व OT माहिती', hi: 'सर्जरी व OT गाइड' },
        to: '/surgeries',
      },
      {
        label: 'Official Rate Card (MR / HI / EN)',
        labelI18n: {
          en: 'Official Rate Card (MR / HI / EN)',
          mr: 'अधिकृत दरपत्रक (MR / HI / EN)',
          hi: 'आधिकारिक दर सूची (MR / HI / EN)',
        },
        to: '/rates',
      },
      {
        label: 'Department Fee Schedules',
        labelI18n: { en: 'Department Fee Schedules', mr: 'विभागानुसार शुल्क पत्रक', hi: 'विभाग-वार शुल्क सूची' },
        to: '/departments#departments-grid',
      },
      {
        label: '24/7 Emergency Care',
        labelI18n: { en: '24/7 Emergency Care', mr: '२४ तास आपत्कालीन सेवा', hi: '24/7 आपातकालीन सेवा' },
        to: '/departments/emergency-medicine',
      },
    ],
  },
  {
    label: 'Patient Info',
    labelI18n: { en: 'Patient Info', mr: 'रुग्ण माहिती', hi: 'रोगी जानकारी' },
    to: '/patient-information',
    subLinks: [
      {
        label: 'Patient Visit Guide',
        labelI18n: { en: 'Patient Visit Guide', mr: 'रुग्ण भेट मार्गदर्शक', hi: 'रोगी विजिट गाइड' },
        to: '/patient-information',
      },
      {
        label: 'Patient Rights (EN / MR / HI)',
        labelI18n: { en: 'Patient Rights Charter', mr: 'रुग्ण हक्क सनद', hi: 'रोगी अधिकार चार्टर' },
        to: '/patient-information#patient-rights',
      },
      {
        label: 'Admission & Discharge',
        labelI18n: { en: 'Admission & Discharge', mr: 'भरती व डिस्चार्ज प्रक्रिया', hi: 'भर्ती व डिस्चार्ज प्रक्रिया' },
        to: '/admission-discharge',
      },
      {
        label: 'Insurance & Cashless Info',
        labelI18n: { en: 'Insurance & Cashless Info', mr: 'विमा व कॅशलेस माहिती', hi: 'बीमा व कैशलेस जानकारी' },
        to: '/admission-discharge#insurance',
      },
      {
        label: 'Billing Transparency',
        labelI18n: { en: 'Billing Transparency', mr: 'बिलिंग पारदर्शकता', hi: 'बिलिंग पारदर्शिता' },
        to: '/compliance#billing-transparency',
      },
      {
        label: 'Patient FAQs',
        labelI18n: { en: 'Patient FAQs', mr: 'नेहमीचे प्रश्न (FAQ)', hi: 'सामान्य प्रश्न (FAQ)' },
        to: '/patient-information#faq',
      },
    ],
  },
  {
    label: 'Contact',
    labelI18n: { en: 'Contact', mr: 'संपर्क', hi: 'संपर्क' },
    to: '/contact',
    subLinks: [
      {
        label: 'Contact & Inquiry Form',
        labelI18n: { en: 'Contact & Inquiry Form', mr: 'संपर्क व चौकशी अर्ज', hi: 'संपर्क व पूछताछ फॉर्म' },
        to: '/contact',
      },
      {
        label: '24/7 Emergency Helpline',
        labelI18n: { en: '24/7 Emergency Helpline', mr: '२४ तास आपत्कालीन क्रमांक', hi: '24/7 आपातकालीन हेल्पलाइन' },
        to: '/contact#emergency',
      },
      {
        label: 'Location & Directions',
        labelI18n: { en: 'Location & Directions', mr: 'रुग्णालय स्थान व मार्ग', hi: 'अस्पताल स्थान व दिशा' },
        to: '/contact#location',
      },
      {
        label: 'Complaint & Grievance Desk',
        labelI18n: { en: 'Complaint & Grievance Desk', mr: 'तक्रार निवारण कक्ष', hi: 'शिकायत निवारण केंद्र' },
        to: '/contact#grievance',
      },
    ],
  },
]

export const appointmentCta: NavItem = {
  label: 'Book Appointment',
  to: '/appointments',
}

export const quickActionLinks: {
  id: string
  label: string
  description: string
  to: string
  isEmergency?: boolean
  iconKey: 'appointment' | 'doctors' | 'departments' | 'emergency'
}[] = [
  {
    id: 'book',
    label: 'Book Appointment',
    description: 'Schedule OPD or diagnostic visits online',
    to: '/appointments',
    iconKey: 'appointment',
  },
  {
    id: 'doctors',
    label: 'Find a Doctor',
    description: 'Browse specialists and council credentials',
    to: '/doctors',
    iconKey: 'doctors',
  },
  {
    id: 'departments',
    label: 'Explore Departments',
    description: 'Six core specialties under one roof',
    to: '/departments',
    iconKey: 'departments',
  },
  {
    id: 'emergency',
    label: 'Emergency Contact',
    description: '24/7 helpline & urgent triage access',
    to: '/contact#emergency',
    isEmergency: true,
    iconKey: 'emergency',
  },
]

export const hospitalHighlights: HospitalHighlight[] = [
  {
    id: 'doctors',
    value: '45+',
    label: 'Experienced Doctors',
    note: 'Sample figure',
  },
  {
    id: 'departments',
    value: '12+',
    label: 'Medical Departments',
    note: 'Sample figure',
  },
  {
    id: 'patients',
    value: '25,000+',
    label: 'Happy Patients',
    note: 'Sample figure',
  },
  {
    id: 'years',
    value: '14+',
    label: 'Years of Experience',
    note: 'Sample figure',
  },
]

export const coreDepartmentPreviews: DepartmentPreview[] = [
  {
    id: 'cardiology',
    slug: 'cardiology',
    name: 'Cardiology',
    summary:
      'Preventive cardiac screening, ECG and echocardiography evaluation, and ongoing heart care consultations.',
    floorLabel: 'North Wing · Level 4',
    iconKey: 'cardiology',
    imageKey: 'cardiology',
  },
  {
    id: 'orthopedics',
    slug: 'orthopedics',
    name: 'Orthopedics',
    summary:
      'Joint replacement guidance, fracture management, sports injury rehabilitation, and spine care.',
    floorLabel: 'Main Block · Level 3',
    iconKey: 'orthopedics',
    imageKey: 'orthopedics',
  },
  {
    id: 'neurology',
    slug: 'neurology',
    name: 'Neurology',
    summary:
      'Comprehensive assessment for headaches, stroke follow-up, neuropathy, and neurological diagnostics.',
    floorLabel: 'East Pavilion · Level 4',
    iconKey: 'neurology',
    imageKey: 'neurology',
  },
  {
    id: 'pediatrics',
    slug: 'pediatrics',
    name: 'Pediatrics',
    summary:
      'Gentle newborn care, childhood immunizations, growth monitoring, and acute pediatric consultations.',
    floorLabel: 'Family Wing · Level 2',
    iconKey: 'pediatrics',
    imageKey: 'pediatrics',
  },
  {
    id: 'dermatology',
    slug: 'dermatology',
    name: 'Dermatology',
    summary:
      'Medical skin diagnostics, allergy evaluation, hair and scalp consultations, and preventive care.',
    floorLabel: 'Outpatient Block · Level 2',
    iconKey: 'dermatology',
    imageKey: 'dermatology',
  },
  {
    id: 'general-medicine',
    slug: 'general-medicine',
    name: 'General Medicine',
    summary:
      'Internal medicine, diabetes and hypertension management, routine health checkups, and coordinated referrals.',
    floorLabel: 'Outpatient Block · Level 1',
    iconKey: 'generalMedicine',
    imageKey: 'generalMedicine',
  },
]

export const leadershipPreviews: DoctorPreview[] = [
  {
    id: 'dr-arjun-nair',
    name: 'Dr. Arjun Nair',
    role: 'Consultant Cardiologist',
    department: 'Cardiology',
    credentials: 'MBBS, MD, DM (Cardiology)',
    experienceLabel: '16 yrs experience',
    registrationId: 'MMC Reg: SAMPLE-00142',
    languages: ['English', 'Marathi', 'Hindi'],
    imageKey: 'doctorOne',
    isSample: true,
  },
  {
    id: 'dr-elena-reyes',
    name: 'Dr. Elena Reyes',
    role: 'Senior Specialist — Neurology',
    department: 'Neurology',
    credentials: 'MBBS, MD, DM (Neurology)',
    experienceLabel: '12 yrs experience',
    registrationId: 'MMC Reg: SAMPLE-00289',
    languages: ['English', 'Hindi', 'Marathi'],
    imageKey: 'doctorTwo',
    isSample: true,
  },
  {
    id: 'dr-ananya-kulkarni',
    name: 'Dr. Ananya Kulkarni',
    role: 'Lead Pediatrician',
    department: 'Pediatrics',
    credentials: 'MBBS, MD (Pediatrics)',
    experienceLabel: '10 yrs experience',
    registrationId: 'MMC Reg: SAMPLE-00315',
    languages: ['English', 'Marathi', 'Hindi'],
    imageKey: 'doctorThree',
    isSample: true,
  },
  {
    id: 'dr-claire-deshmukh',
    name: 'Dr. Claire Deshmukh',
    role: 'Consultant Physician',
    department: 'General Medicine',
    credentials: 'MBBS, MD (Internal Medicine)',
    experienceLabel: '11 yrs experience',
    registrationId: 'MMC Reg: SAMPLE-00408',
    languages: ['English', 'Marathi', 'Hindi'],
    imageKey: 'doctorFour',
    isSample: true,
  },
]

export const whyChooseUsItems: WhyChooseUsItem[] = [
  {
    id: 'medical-team',
    title: 'Experienced Medical Team',
    description:
      'Qualified specialists collaborating across departments for accurate diagnoses and coordinated treatment.',
    iconKey: 'team',
  },
  {
    id: 'equipment',
    title: 'Modern Medical Equipment',
    description:
      'Diagnostic imaging, digital monitoring, and accredited lab workflows supporting timely clinical decisions.',
    iconKey: 'equipment',
  },
  {
    id: 'patient-care',
    title: 'Patient-Focused Care',
    description:
      'Unhurried consultations, clear communication in English, Marathi, and Hindi, and transparent billing disclosures.',
    iconKey: 'care',
  },
  {
    id: 'facilities',
    title: 'Clean and Comfortable Facilities',
    description:
      'Calm, hygienic waiting lounges, well-ventilated consultation suites, and thoughtfully designed recovery rooms.',
    iconKey: 'facility',
  },
]

export const sampleTestimonials: TestimonialItem[] = [
  {
    id: 'sample-1',
    quote:
      'Placeholder feedback demonstrating how patient stories appear on the homepage. Replace with verified, consented patient reviews before launching publicly.',
    author: 'Sample Patient A',
    context: 'Cardiology Consultation',
    isSample: true,
  },
  {
    id: 'sample-2',
    quote:
      'Sample testimonial slot highlighting clear appointment scheduling, polite nursing staff, and smooth follow-up communication across departments.',
    author: 'Sample Patient B',
    context: 'Orthopedics Follow-up',
    isSample: true,
  },
  {
    id: 'sample-3',
    quote:
      'Sample review placeholder showcasing reassuring pediatric care and clean, calm diagnostic suites for visiting families.',
    author: 'Sample Patient C',
    context: 'Pediatrics Visit',
    isSample: true,
  },
]

export const hospitalServiceHighlights = [
  {
    id: 'opd',
    title: 'Outpatient Consultations (OPD)',
    summary: 'Scheduled specialist appointments with streamlined digital visit requests.',
  },
  {
    id: 'diagnostics',
    title: 'Diagnostic Imaging & Laboratory',
    summary: 'MRI, ECG, radiology, and routine pathology reporting connected to your doctor.',
  },
  {
    id: 'emergency',
    title: '24/7 Emergency & Triage',
    summary: 'Round-the-clock stabilization, urgent evaluation, and inpatient admission support.',
  },
  {
    id: 'preventive',
    title: 'Preventive Health Checkups',
    summary: 'Tailored cardiac, metabolic, and family wellness screening packages.',
  },
]

export const missionVisionValues: MissionVisionValueItem[] = [
  {
    id: 'mission',
    title: 'Our Mission',
    description: 'Providing compassionate and quality healthcare.',
  },
  {
    id: 'vision',
    title: 'Our Vision',
    description: 'Creating a healthier community.',
  },
  {
    id: 'values',
    title: 'Our Values',
    description: 'Care, trust, respect, and medical excellence.',
  },
]

export const hospitalFacilities: HospitalFacilityItem[] = [
  {
    id: 'patient-rooms',
    title: 'Modern Patient Rooms',
    description:
      'Quiet, hygienic recovery rooms designed for patient comfort, natural light, and attentive family support.',
    imageKey: 'patientRoom',
  },
  {
    id: 'operation-theatre',
    title: 'Advanced Operation Theatre',
    description:
      'Well-equipped procedure suites supporting sterile protocols, modern lighting, and continuous patient monitoring.',
    imageKey: 'clinicalSuite',
  },
  {
    id: 'diagnostic-lab',
    title: 'Diagnostic Laboratory',
    description:
      'Streamlined pathology and microscopy workflows delivering accurate reports directly to your treating doctor.',
    imageKey: 'diagnosticLab',
  },
  {
    id: 'emergency-care',
    title: 'Emergency Care',
    description:
      'Round-the-clock emergency triage and stabilization bay staffed for urgent medical assessment.',
    imageKey: 'emergencySuite',
  },
  {
    id: 'pharmacy',
    title: 'Pharmacy',
    description:
      'In-house dispensing support providing verified prescriptions, dosage guidance, and essential medical supplies.',
    imageKey: 'pharmacy',
  },
  {
    id: 'waiting-area',
    title: 'Reception and Waiting Area',
    description:
      'Calm, accessible arrival desk and lounge seating created to keep check-ins smooth and reassuring.',
    imageKey: 'modernLounge',
  },
]

export const aboutWhyChooseItems: AboutHighlightItem[] = [
  {
    id: 'medical-team',
    title: 'Experienced Medical Team',
    description:
      'Qualified physicians, nurses, and technical staff collaborating closely around every patient.',
    iconKey: 'team',
  },
  {
    id: 'patient-care',
    title: 'Patient-Focused Care',
    description:
      'Clear communication, unhurried consultations, and respectful support for patients and families.',
    iconKey: 'care',
  },
  {
    id: 'equipment',
    title: 'Modern Medical Equipment',
    description:
      'Updated diagnostic and monitoring infrastructure helping clinicians evaluate conditions efficiently.',
    iconKey: 'equipment',
  },
  {
    id: 'environment',
    title: 'Clean and Comfortable Environment',
    description:
      'Bright, sanitized clinical spaces designed to promote calm recovery and ease visitor stress.',
    iconKey: 'environment',
  },
  {
    id: 'safety',
    title: 'Patient Safety',
    description:
      'Structured hygiene practices, medication verification, and clear clinical escalation pathways.',
    iconKey: 'safety',
  },
  {
    id: 'quality',
    title: 'Quality Healthcare Services',
    description:
      'Consistent outpatient, diagnostic, and inpatient coordination under one unified hospital roof.',
    iconKey: 'quality',
  },
]

export const hospitalPhotoGallery: GalleryPhotoItem[] = [
  {
    id: 'gallery-exterior',
    category: 'Hospital Exterior',
    caption: 'AIIMS Rajkot campus building facade, glass OPD atrium, and landscaped arrival plaza.',
    imageKey: 'campusExterior',
  },
  {
    id: 'gallery-reception',
    category: 'Main Reception',
    caption: 'Sunlit double-height glass OPD atrium and calm patient waiting lounge.',
    imageKey: 'modernLounge',
  },
  {
    id: 'gallery-patient-rooms',
    category: 'Hospital Courtyard',
    caption: 'Shaded outpatient colonnade walkway and landscaped campus healing gardens.',
    imageKey: 'medicalTeamWalk',
  },
  {
    id: 'gallery-equipment',
    category: 'Medical Equipment',
    caption: 'Modern wide-bore diagnostic imaging suite engineered for patient comfort.',
    imageKey: 'diagnosticsMri',
  },
  {
    id: 'gallery-doctors-staff',
    category: 'Doctors and Staff',
    caption: 'Clinical specialists collaborating across bright hospital skybridges between rounds.',
    imageKey: 'doctorsTeamHero',
  },
  {
    id: 'gallery-interior',
    category: 'Emergency & IPD Wing',
    caption: 'Modern Trauma, Emergency & Inpatient block with covered architectural portico.',
    imageKey: 'campusEmergencyWing',
  },
]

export const footerNavigation: FooterColumn[] = [
  {
    heading: 'Quick Links',
    headingI18n: footerUiCopy.quickLinksHeading,
    links: [
      { label: 'Home', labelI18n: { en: 'Home', mr: 'मुख्यपृष्ठ', hi: 'होम' }, to: '/' },
      { label: 'About Us', labelI18n: { en: 'About Us', mr: 'आमच्याबद्दल', hi: 'हमारे बारे में' }, to: '/about' },
      { label: 'Our Doctors', labelI18n: { en: 'Our Doctors', mr: 'आमचे डॉक्टर', hi: 'हमारे डॉक्टर' }, to: '/doctors' },
      { label: 'Treatments', labelI18n: { en: 'Treatments', mr: 'उपचार', hi: 'उपचार' }, to: '/treatments' },
      { label: 'Surgeries & OT', labelI18n: { en: 'Surgeries & OT', mr: 'शस्त्रक्रिया व OT', hi: 'सर्जरी व OT' }, to: '/surgeries' },
      { label: 'Admission & Insurance', labelI18n: { en: 'Admission & Insurance', mr: 'भरती व विमा', hi: 'भर्ती व बीमा' }, to: '/admission-discharge' },
      { label: 'Services', labelI18n: { en: 'Services', mr: 'सेवा', hi: 'सेवाएं' }, to: '/services' },
      { label: 'Patient Information', labelI18n: { en: 'Patient Information', mr: 'रुग्ण माहिती', hi: 'रोगी जानकारी' }, to: '/patient-information' },
      { label: 'Official Rate Card', labelI18n: { en: 'Official Rate Card', mr: 'अधिकृत दरपत्रक', hi: 'आधिकारिक दर सूची' }, to: '/rates' },
      { label: 'Disclosures & Billing', labelI18n: { en: 'Disclosures & Billing', mr: 'दरपत्रक व नियम', hi: 'शुल्क व दिशानिर्देश' }, to: '/compliance' },
      { label: 'Contact Us', labelI18n: { en: 'Contact Us', mr: 'संपर्क साधा', hi: 'संपर्क करें' }, to: '/contact' },
    ],
  },
  {
    heading: 'Departments',
    headingI18n: footerUiCopy.departmentsHeading,
    links: coreDepartmentPreviews.map((dept) => ({
      label: dept.name,
      labelI18n: deptTranslations[dept.slug]?.name,
      to: `/departments/${dept.slug}`,
    })),
  },
]

/**
 * Sample indicative rate-card schema supporting English, Marathi, and Hindi
 * display for Maharashtra clinical establishment transparency.
 * Replace every fee with verified hospital-approved charges before launch.
 */
export const sampleTariffSchedule: SampleTariffItem[] = [
  {
    code: 'OPD-01',
    service: 'General Physician Consultation',
    serviceMr: 'सामान्य चिकित्सक सल्लामसलत',
    serviceHi: 'सामान्य चिकित्सक परामर्श',
    category: 'OPD',
    feePlaceholder: 'Set fee',
  },
  {
    code: 'OPD-02',
    service: 'Specialist Consultation',
    serviceMr: 'तज्ज्ञ डॉक्टर सल्लामसलत',
    serviceHi: 'विशेषज्ञ डॉक्टर परामर्श',
    category: 'OPD',
    feePlaceholder: 'Set fee',
  },
  {
    code: 'DIAG-01',
    service: '12-Lead ECG & Review',
    serviceMr: 'ईसीजी (ECG) तपासणी आणि अहवाल',
    serviceHi: 'ईसीजी (ECG) जांच और रिपोर्ट',
    category: 'Diagnostics',
    feePlaceholder: 'Set fee',
  },
  {
    code: 'DIAG-02',
    service: 'Diagnostic MRI Scan (Standard)',
    serviceMr: 'एमआरआय (MRI) स्कॅन (मानक)',
    serviceHi: 'एमआरआई (MRI) स्कैन (मानक)',
    category: 'Imaging',
    feePlaceholder: 'Set fee',
  },
  {
    code: 'IPD-01',
    service: 'General Ward / Day Bed (24 hrs)',
    serviceMr: 'सामान्य वॉर्ड / बेड (२४ तास)',
    serviceHi: 'सामान्य वार्ड / बेड (24 घंटे)',
    category: 'Inpatient',
    feePlaceholder: 'Set fee',
  },
]
