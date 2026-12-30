import type { DoctorProfile, DoctorSpecialty } from '@/types/hospital.types'

/**
 * Editable sample doctor directory for this single hospital.
 * Replace every placeholder name, qualification, council registration ID,
 * biography, and OPD timing with verified hospital clinician records before launch.
 */

export const doctorSpecialties: DoctorSpecialty[] = [
  'Cardiologist',
  'Orthopedic Specialist',
  'Neurologist',
  'Pediatrician',
  'Dermatologist',
  'General Physician',
]

export const featuredDoctor: DoctorProfile = {
  id: 'dr-vikramaditya-joshi',
  name: 'Dr. Vikramaditya Joshi',
  specialty: 'General Physician',
  role: 'Senior Consultant Physician & Medical Director',
  department: 'General Medicine',
  credentials: 'MBBS, MD (Internal Medicine)',
  experienceYears: 21,
  experienceLabel: '21 Years Experience',
  registrationId: 'MMC Reg: SAMPLE-00084',
  languages: ['English', 'Marathi', 'Hindi'],
  imageKey: 'doctorFeatured',
  isFeatured: true,
  isSample: true,
  shortIntro:
    'Leads coordinated internal medicine, chronic metabolic care, and multidisciplinary case reviews across Meridian Care Hospital with a focus on unhurried, clear patient communication.',
  biography: [
    'This is an editable sample biography for the hospital’s Featured Doctor section. Dr. Vikramaditya Joshi represents a senior internal medicine consultant overseeing complex adult care, preventive health assessments, and inter-departmental referrals within this single hospital.',
    'Before publishing live, replace this placeholder profile with your hospital medical director or senior consultant’s verified academic degrees, clinical fellowships, state medical council registration, and personal care philosophy.',
  ],
  consultationInfo: {
    clinicLocation: 'Outpatient Block · Suite 101',
    consultationMode: 'In-person OPD & Follow-up Review',
    appointmentNote: 'Bring prior diagnostic summaries or active medication lists if available.',
    feeNote: 'Standard Senior Consultant OPD tariff applies (see Disclosures & Rates).',
  },
  availableTimings: [
    { days: 'Monday – Friday', hours: '09:30 AM – 01:30 PM', session: 'Morning OPD' },
    { days: 'Monday, Wednesday, Friday', hours: '05:00 PM – 07:30 PM', session: 'Evening OPD' },
    { days: 'Saturday', hours: '10:00 AM – 01:00 PM', session: 'Weekend Clinic' },
  ],
  clinicalFocus: [
    'Comprehensive Internal Medicine',
    'Diabetes & Hypertension Care',
    'Preventive Health Evaluation',
    'Multispecialty Care Coordination',
  ],
}

export const medicalTeamDoctors: DoctorProfile[] = [
  {
    id: 'dr-arjun-nair',
    name: 'Dr. Arjun Nair',
    specialty: 'Cardiologist',
    role: 'Consultant Cardiologist',
    department: 'Cardiology',
    credentials: 'MBBS, MD, DM (Cardiology)',
    experienceYears: 16,
    experienceLabel: '16 Years Experience',
    registrationId: 'MMC Reg: SAMPLE-00142',
    languages: ['English', 'Marathi', 'Hindi'],
    imageKey: 'doctorOne',
    isSample: true,
    shortIntro:
      'Focuses on preventive cardiac risk assessment, non-invasive diagnostics, and long-term heart failure and blood pressure management.',
    biography: [
      'Sample profile for the Cardiology department. Dr. Arjun Nair supports outpatient cardiac consultations, ECG and echocardiography interpretation, and structured post-discharge follow-up at Meridian Care Hospital.',
      'Replace this sample text with the cardiologist’s verified training, hospital experience, and clinical areas of expertise.',
    ],
    consultationInfo: {
      clinicLocation: 'North Wing · Level 4, Cardiology Desk',
      consultationMode: 'In-person Cardiology OPD',
      appointmentNote: 'ECG and lipid profile evaluations can be coordinated on the same visit.',
      feeNote: 'Specialist OPD consultation tariff applies.',
    },
    availableTimings: [
      { days: 'Monday – Saturday', hours: '10:00 AM – 01:30 PM', session: 'Morning OPD' },
      { days: 'Tuesday & Thursday', hours: '05:30 PM – 08:00 PM', session: 'Evening OPD' },
    ],
    clinicalFocus: [
      'Preventive Cardiology',
      'Hypertension & Lipid Disorders',
      'Echocardiography & ECG Review',
      'Post-Cardiac Recovery Follow-up',
    ],
  },
  {
    id: 'dr-rohan-malhotra',
    name: 'Dr. Rohan Malhotra',
    specialty: 'Orthopedic Specialist',
    role: 'Consultant Orthopedic Surgeon',
    department: 'Orthopedics',
    credentials: 'MBBS, MS (Orthopedics)',
    experienceYears: 14,
    experienceLabel: '14 Years Experience',
    registrationId: 'MMC Reg: SAMPLE-00214',
    languages: ['English', 'Hindi', 'Marathi'],
    imageKey: 'doctorFive',
    isSample: true,
    shortIntro:
      'Provides bone, joint, spine, and sports injury care combining conservative physiotherapy guidance with modern orthopedic consultation.',
    biography: [
      'Sample profile for the Orthopedics department. Dr. Rohan Malhotra evaluates joint pain, fractures, ligament injuries, and age-related mobility concerns with clear, step-by-step recovery planning.',
      'Replace this sample placeholder with your orthopedic specialist’s verified surgical credentials and hospital affiliations.',
    ],
    consultationInfo: {
      clinicLocation: 'Main Block · Level 3, Orthopedics Wing',
      consultationMode: 'In-person Orthopedic OPD & Rehab Review',
      appointmentNote: 'Please carry any recent X-rays or MRI scans for review.',
      feeNote: 'Specialist OPD consultation tariff applies.',
    },
    availableTimings: [
      { days: 'Monday – Friday', hours: '11:00 AM – 02:30 PM', session: 'Morning OPD' },
      { days: 'Saturday', hours: '04:00 PM – 07:00 PM', session: 'Evening OPD' },
    ],
    clinicalFocus: [
      'Joint Pain & Arthritis Care',
      'Fracture & Trauma Management',
      'Sports Injury Rehabilitation',
      'Spine & Posture Assessment',
    ],
  },
  {
    id: 'dr-elena-reyes',
    name: 'Dr. Elena Reyes',
    specialty: 'Neurologist',
    role: 'Senior Consultant Neurologist',
    department: 'Neurology',
    credentials: 'MBBS, MD, DM (Neurology)',
    experienceYears: 12,
    experienceLabel: '12 Years Experience',
    registrationId: 'MMC Reg: SAMPLE-00289',
    languages: ['English', 'Hindi', 'Marathi'],
    imageKey: 'doctorTwo',
    isSample: true,
    shortIntro:
      'Manages migraine, neuropathy, movement disorders, and stroke recovery planning with calm, thorough neurological evaluations.',
    biography: [
      'Sample profile for the Neurology department. Dr. Elena Reyes provides outpatient neurological assessment, diagnostic MRI coordination, and ongoing rehabilitation support for patients and families.',
      'Replace this sample description with verified clinical qualifications and council registration details before launch.',
    ],
    consultationInfo: {
      clinicLocation: 'East Pavilion · Level 4, Neurology Clinic',
      consultationMode: 'In-person Neurology Consultation',
      appointmentNote: 'Detailed symptom timelines help streamline initial neurological evaluation.',
      feeNote: 'Specialist OPD consultation tariff applies.',
    },
    availableTimings: [
      { days: 'Monday, Wednesday, Friday', hours: '10:30 AM – 02:00 PM', session: 'Morning OPD' },
      { days: 'Tuesday & Thursday', hours: '04:30 PM – 07:30 PM', session: 'Evening OPD' },
    ],
    clinicalFocus: [
      'Headache & Migraine Care',
      'Stroke Follow-up & Prevention',
      'Peripheral Neuropathy',
      'Memory & Balance Evaluation',
    ],
  },
  {
    id: 'dr-claire-deshmukh',
    name: 'Dr. Claire Deshmukh',
    specialty: 'General Physician',
    role: 'Consultant Physician — Internal Medicine',
    department: 'General Medicine',
    credentials: 'MBBS, MD (Internal Medicine)',
    experienceYears: 11,
    experienceLabel: '11 Years Experience',
    registrationId: 'MMC Reg: SAMPLE-00408',
    languages: ['English', 'Marathi', 'Hindi'],
    imageKey: 'doctorFour',
    isSample: true,
    shortIntro:
      'Offers primary adult consultations, fever and infection workups, preventive screening, and seamless referrals to hospital specialists.',
    biography: [
      'Sample profile for General Medicine. Dr. Claire Deshmukh serves as a primary point of clinical care for acute illnesses, seasonal infections, lifestyle conditions, and annual health checkups.',
      'Edit this placeholder biography with your physician’s verified medical education and hospital experience.',
    ],
    consultationInfo: {
      clinicLocation: 'Outpatient Block · Level 1, Medicine Suite',
      consultationMode: 'In-person General OPD',
      appointmentNote: 'Same-day laboratory blood work is available on the ground floor.',
      feeNote: 'General Physician OPD tariff applies.',
    },
    availableTimings: [
      { days: 'Monday – Saturday', hours: '09:00 AM – 01:00 PM', session: 'Morning OPD' },
      { days: 'Monday – Friday', hours: '05:00 PM – 08:00 PM', session: 'Evening OPD' },
    ],
    clinicalFocus: [
      'Acute Illness & Fever Care',
      'Diabetes & Thyroid Screening',
      'Preventive Adult Checkups',
      'Coordinated Specialist Referrals',
    ],
  },
  {
    id: 'dr-ananya-kulkarni',
    name: 'Dr. Ananya Kulkarni',
    specialty: 'Pediatrician',
    role: 'Lead Pediatrician',
    department: 'Pediatrics',
    credentials: 'MBBS, MD (Pediatrics)',
    experienceYears: 10,
    experienceLabel: '10 Years Experience',
    registrationId: 'MMC Reg: SAMPLE-00315',
    languages: ['English', 'Marathi', 'Hindi'],
    imageKey: 'doctorThree',
    isSample: true,
    shortIntro:
      'Supports newborn wellness, childhood immunizations, nutrition counseling, and gentle acute pediatric care in a reassuring setting.',
    biography: [
      'Sample profile for the Pediatrics department. Dr. Ananya Kulkarni partners with parents through every developmental milestone, offering calm consultations and evidence-based childhood vaccination schedules.',
      'Replace this sample content with the pediatrician’s verified degrees, registration details, and clinical notes.',
    ],
    consultationInfo: {
      clinicLocation: 'Family Wing · Level 2, Pediatric Suite',
      consultationMode: 'In-person Pediatric & Well-Baby OPD',
      appointmentNote: 'Please bring your child’s immunization booklet for vaccination visits.',
      feeNote: 'Specialist OPD consultation tariff applies.',
    },
    availableTimings: [
      { days: 'Monday – Saturday', hours: '10:00 AM – 01:30 PM', session: 'Morning OPD' },
      { days: 'Monday, Wednesday, Saturday', hours: '05:30 PM – 08:00 PM', session: 'Evening OPD' },
    ],
    clinicalFocus: [
      'Newborn & Infant Wellness',
      'Childhood Immunizations',
      'Growth & Nutrition Guidance',
      'Acute Pediatric Care',
    ],
  },
  {
    id: 'dr-kavya-iyer',
    name: 'Dr. Kavya Iyer',
    specialty: 'Dermatologist',
    role: 'Consultant Dermatologist',
    department: 'Dermatology',
    credentials: 'MBBS, MD (Dermatology)',
    experienceYears: 9,
    experienceLabel: '9 Years Experience',
    registrationId: 'MMC Reg: SAMPLE-00462',
    languages: ['English', 'Hindi', 'Marathi'],
    imageKey: 'doctorSix',
    isSample: true,
    shortIntro:
      'Treats medical skin, hair, and nail conditions with evidence-led diagnostics, allergy evaluation, and practical daily skincare plans.',
    biography: [
      'Sample profile for the Dermatology department. Dr. Kavya Iyer focuses on clinical dermatology including eczema, acne, skin infections, hair loss, and preventive skin screening.',
      'Update this editable sample text with verified medical credentials and hospital clinic details.',
    ],
    consultationInfo: {
      clinicLocation: 'Outpatient Block · Level 2, Dermatology Room',
      consultationMode: 'In-person Dermatology OPD',
      appointmentNote: 'Note any topical creams or prescriptions currently in use.',
      feeNote: 'Specialist OPD consultation tariff applies.',
    },
    availableTimings: [
      { days: 'Tuesday – Saturday', hours: '10:30 AM – 02:00 PM', session: 'Morning OPD' },
      { days: 'Wednesday & Friday', hours: '04:30 PM – 07:30 PM', session: 'Evening OPD' },
    ],
    clinicalFocus: [
      'Clinical Skin & Allergy Care',
      'Acne & Eczema Management',
      'Hair & Scalp Evaluation',
      'Preventive Skin Screening',
    ],
  },
]

export const hospitalDoctors: DoctorProfile[] = [featuredDoctor, ...medicalTeamDoctors]

export interface BookingDoctorOption {
  id: string
  name: string
  specialty: string
  department: string
  sampleTimings: string[]
  isSample: true
}

const additionalDepartmentConsultants: BookingDoctorOption[] = [
  {
    id: 'dept-gynecology-consultant',
    name: 'Dr. Sunita Deshpande',
    specialty: 'Gynecologist',
    department: 'Gynecology',
    sampleTimings: ['Mon–Sat · 10:00 AM – 01:30 PM', 'Tue, Thu · 05:00 PM – 07:30 PM'],
    isSample: true,
  },
  {
    id: 'dept-ent-consultant',
    name: 'Dr. Samir Kulkarni',
    specialty: 'ENT Specialist',
    department: 'ENT',
    sampleTimings: ['Mon–Sat · 09:30 AM – 01:00 PM', 'Mon, Wed, Fri · 05:30 PM – 07:30 PM'],
    isSample: true,
  },
  {
    id: 'dept-dentistry-consultant',
    name: 'Dr. Neha Gokhale',
    specialty: 'Dental Surgeon',
    department: 'Dentistry',
    sampleTimings: ['Mon–Sat · 10:00 AM – 02:00 PM', 'Tue, Thu, Sat · 04:30 PM – 07:30 PM'],
    isSample: true,
  },
  {
    id: 'dept-physiotherapy-consultant',
    name: 'Dr. Pranav Joshi',
    specialty: 'Physiotherapist',
    department: 'Physiotherapy',
    sampleTimings: ['Mon–Sat · 08:30 AM – 01:30 PM', 'Mon–Fri · 04:00 PM – 07:30 PM'],
    isSample: true,
  },
  {
    id: 'dept-gastroenterology-consultant',
    name: 'Dr. Vivek Patwardhan',
    specialty: 'Gastroenterologist',
    department: 'Gastroenterology',
    sampleTimings: ['Mon, Wed, Fri · 10:30 AM – 02:00 PM', 'Tue, Thu · 05:00 PM – 07:30 PM'],
    isSample: true,
  },
  {
    id: 'dept-emergency-consultant',
    name: 'On-Duty Emergency Physician',
    specialty: 'Emergency Medicine Physician',
    department: 'Emergency Medicine',
    sampleTimings: ['24/7 Urgent Triage Desk (Visit Directly for Emergencies)'],
    isSample: true,
  },
  {
    id: 'dept-oncology-consultant',
    name: 'Dr. Meera Gokhale',
    specialty: 'Oncology Consultant',
    department: 'Oncology & Cancer Care',
    sampleTimings: ['Mon–Fri · 10:00 AM – 01:30 PM', 'Tue, Thu · 04:30 PM – 07:00 PM'],
    isSample: true,
  },
  {
    id: 'dept-nephrology-consultant',
    name: 'Dr. Rajeshwar Kamat',
    specialty: 'Nephrologist & Urologist',
    department: 'Nephrology & Urology',
    sampleTimings: ['Mon–Sat · 10:30 AM – 01:30 PM', 'Mon, Wed, Fri · 05:00 PM – 07:30 PM'],
    isSample: true,
  },
  {
    id: 'dept-pulmonology-consultant',
    name: 'Dr. Siddharth Bansal',
    specialty: 'Pulmonologist',
    department: 'Pulmonology & Chest Care',
    sampleTimings: ['Mon–Sat · 09:30 AM – 01:00 PM', 'Tue, Thu · 05:30 PM – 08:00 PM'],
    isSample: true,
  },
  {
    id: 'dept-ophthalmology-consultant',
    name: 'Dr. Nidhi Sawant',
    specialty: 'Ophthalmologist',
    department: 'Ophthalmology (Eye Care)',
    sampleTimings: ['Mon–Sat · 10:00 AM – 02:00 PM', 'Sat · 04:00 PM – 06:30 PM'],
    isSample: true,
  },
  {
    id: 'dept-critical-care-consultant',
    name: 'Dr. Arvind Shetty',
    specialty: 'Critical Care Specialist',
    department: 'Critical Care & ICU',
    sampleTimings: ['24/7 ICU Care · Family Briefing 11:00 AM & 05:30 PM'],
    isSample: true,
  },
  {
    id: 'dept-radiology-consultant',
    name: 'Dr. Tanvi Pradhan',
    specialty: 'Radiology Specialist',
    department: 'Radiology & Diagnostics',
    sampleTimings: ['Mon–Sat · 08:30 AM – 06:30 PM'],
    isSample: true,
  },
]

export const allBookingDoctors: BookingDoctorOption[] = [
  ...hospitalDoctors.map((doc) => ({
    id: doc.id,
    name: doc.name,
    specialty: doc.specialty,
    department: doc.department,
    sampleTimings: doc.availableTimings.map((slot) => `${slot.days} · ${slot.hours} (${slot.session})`),
    isSample: true as const,
  })),
  ...additionalDepartmentConsultants,
]

export function getDoctorById(doctorId?: string | null): DoctorProfile | undefined {
  if (!doctorId) return undefined
  return hospitalDoctors.find((doctor) => doctor.id === doctorId)
}

export function getBookingDoctorById(doctorId?: string | null): BookingDoctorOption | undefined {
  if (!doctorId) return undefined
  return allBookingDoctors.find((doctor) => doctor.id === doctorId)
}

export function getBookingDoctorsByDepartment(departmentName?: string | null): BookingDoctorOption[] {
  if (!departmentName) return []
  return allBookingDoctors.filter(
    (doctor) => doctor.department.toLowerCase() === departmentName.toLowerCase(),
  )
}
