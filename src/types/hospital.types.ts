export interface HospitalAddress {
  street: string
  district: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface HospitalHours {
  emergency: string
  outpatient: string
  diagnostics: string
  visiting: string
}

export interface HospitalAnnouncement {
  id: string
  label: string
  message: string
  ctaLabel?: string
  ctaHref?: string
}

export interface GrievanceOfficer {
  name: string
  designation: string
  email: string
  phone: string
}

export interface HospitalCompliance {
  /** Replace with verified local authority registration details before going live. */
  isSampleData: boolean
  registrationAuthority: string
  registrationNumber: string
  actReference: string
  bedCapacityLabel: string
  disclosureLanguages: string[]
  rateCardSummary: string
  insuranceNote: string
  grievanceOfficer: GrievanceOfficer
}

export type GuidelineLanguage = 'en' | 'mr' | 'hi'

export interface LocalizedText {
  en: string
  mr: string
  hi: string
}

export type LegalApplicabilityStatus = 'active' | 'passed-awaiting-notification' | 'conditional'

export interface LegalInstrumentItem {
  id: string
  title: LocalizedText
  authority: LocalizedText
  notificationDate: LocalizedText
  status: LegalApplicabilityStatus
  statusLabel: LocalizedText
  applicability: LocalizedText
  summary: LocalizedText
  sourceReference: string
}

export interface PatientRightItem {
  number: number
  id: string
  iconKey:
    | 'info'
    | 'rupee'
    | 'consent'
    | 'records'
    | 'secondOpinion'
    | 'privacy'
    | 'confidentiality'
    | 'nonDiscrimination'
    | 'dignity'
    | 'discharge'
    | 'complaint'
  title: LocalizedText
  description: LocalizedText
}

export type CertificateVerificationState =
  | 'Pending Hospital Verification'
  | 'Not Verified for Public Display'
  | 'Conditional — If Service Offered'

export interface HospitalCertificateItem {
  id: string
  certificateName: LocalizedText
  certificateNumber: string
  issuingAuthority: LocalizedText
  validityDate: string
  applicabilityNote: LocalizedText
  verificationStatus: CertificateVerificationState
  publicDisplayApproved: boolean
}

export type TariffCategory =
  | 'OPD Consultation'
  | 'Specialist Consultation'
  | 'Room Charges'
  | 'ICU Charges'
  | 'Laboratory Tests'
  | 'X-ray and Imaging'
  | 'Surgery'
  | 'Emergency Services'
  | 'Other Medical Services'

export interface TariffScheduleItem {
  code: string
  category: TariffCategory
  categoryMr: string
  categoryHi: string
  service: string
  serviceMr: string
  serviceHi: string
  feeDisplay: LocalizedText
}

export type InternalComplianceStatus =
  | 'Verified'
  | 'Pending'
  | 'Expired'
  | 'Not Applicable'

/** Schema prepared for future authenticated backend / internal compliance module only. */
export interface InternalComplianceRecord {
  id: string
  requirement: string
  documentStatus: string
  verificationStatus: InternalComplianceStatus
  expiryDate: string | null
  lastUpdatedDate: string | null
}

export interface TreatmentGuideItem {
  slug: string
  departmentSlug: string
  departmentName: LocalizedText
  name: LocalizedText
  whatIsIt: LocalizedText
  whyRequired: LocalizedText
  commonSymptoms: LocalizedText[]
  howPerformed: LocalizedText
  preparation: LocalizedText
  expectedRecovery: LocalizedText
  risksAndComplications: LocalizedText
  consultationOptions: LocalizedText
  approvedCostInr: number | null
  demoEstimateInr: number
  relatedDoctorId?: string
  isSample: true
}

export type SurgeryCategory =
  | 'Minor Surgery'
  | 'Major Surgery'
  | 'Day-care Surgery'
  | 'Emergency Surgery'
  | 'Elective Surgery'

export interface SurgeryGuideItem {
  slug: string
  departmentSlug: string
  specialtyName: LocalizedText
  category: SurgeryCategory
  name: LocalizedText
  purpose: LocalizedText
  howItWorks: LocalizedText
  preOpPreparation: LocalizedText
  anaesthesiaInfo: LocalizedText
  recoveryProcess: LocalizedText
  possibleRisks: LocalizedText
  hospitalStayInfo: LocalizedText
  approvedCostInr: number | null
  demoEstimateInr: number
  relatedDoctorId?: string
  isSample: true
}

export type DetailedPriceCategory =
  | 'Doctor Consultation Fees'
  | 'Specialist Fees'
  | 'Diagnostic Test Charges'
  | 'Laboratory Charges'
  | 'X-ray Charges'
  | 'Imaging Charges'
  | 'Minor Surgery Charges'
  | 'Major Surgery Charges'
  | 'Operation Theatre Charges'
  | 'Anaesthesia Charges'
  | 'ICU Charges'
  | 'General Ward Charges'
  | 'Private Room Charges'
  | 'Nursing Charges'
  | 'Pharmacy and Medicine Charges'
  | 'Medical Consumables'
  | 'Other Applicable Charges'

export interface DetailedPriceItem {
  code: string
  category: DetailedPriceCategory
  categoryLabel: LocalizedText
  serviceName: LocalizedText
  approvedPriceInr: number | null
  unitOrBasis: LocalizedText
  whatsIncluded: LocalizedText
  whatsNotIncluded: LocalizedText
  lastUpdatedDate: LocalizedText
}

export interface DemoBillComponentTemplate {
  id: string
  label: LocalizedText
  unitLabel: LocalizedText
  demoUnitPrice: number
  defaultQuantity: number
}

export interface RoomCategoryOption {
  id: string
  name: LocalizedText
  approvedDailyRateInr: number | null
  demoDailyRateInr: number
}

export interface EstimatorAddonOption {
  id: string
  name: LocalizedText
  approvedPriceInr: number | null
  demoPriceInr: number
}

export interface WorkflowStageItem {
  step: number
  title: LocalizedText
  description: LocalizedText
}

export interface MultilingualFaqItem {
  id: string
  question: LocalizedText
  answer: LocalizedText
}

export interface SampleTariffItem {
  code: string
  service: string
  serviceMr: string
  serviceHi: string
  category: string
  feePlaceholder: string
}

export interface HospitalHighlight {
  id: string
  value: string
  label: string
  note: string
}

export interface WhyChooseUsItem {
  id: string
  title: string
  description: string
  iconKey: 'team' | 'equipment' | 'care' | 'facility'
}

export interface TestimonialItem {
  id: string
  quote: string
  quoteI18n?: LocalizedText
  author: string
  context: string
  contextI18n?: LocalizedText
  isSample: true
}

export interface HospitalFacilityItem {
  id: string
  title: string
  description: string
  imageKey:
    | 'patientRoom'
    | 'clinicalSuite'
    | 'diagnosticLab'
    | 'emergencySuite'
    | 'pharmacy'
    | 'modernLounge'
}

export interface GalleryPhotoItem {
  id: string
  category: string
  caption: string
  imageKey:
    | 'campusExterior'
    | 'campusEmergencyWing'
    | 'modernLounge'
    | 'medicalTeamWalk'
    | 'doctorsTeamHero'
    | 'patientWard'
    | 'diagnosticsMri'
    | 'doctorsCorridor'
    | 'clinicalLabInterior'
}

export interface MissionVisionValueItem {
  id: 'mission' | 'vision' | 'values'
  title: string
  description: string
}

export interface AboutHighlightItem {
  id: string
  title: string
  description: string
  iconKey: 'team' | 'care' | 'equipment' | 'environment' | 'safety' | 'quality'
}

export interface HospitalConfig {
  id: string
  name: string
  shortName: string
  tagline: string
  description: string
  establishedYear: number
  brandMarkLabel: string
  siteUrl: string
  email: string
  phone: string
  emergencyPhone: string
  whatsappPhone?: string
  internationalPhone: string
  mapSearchUrl: string
  address: HospitalAddress
  hours: HospitalHours
  accreditations: string[]
  languages: string[]
  compliance: HospitalCompliance
  announcement: HospitalAnnouncement | null
  social: {
    linkedin?: string
    instagram?: string
    youtube?: string
  }
  seo: {
    titleTemplate: string
    defaultDescription: string
  }
  defaults: {
    theme: 'light' | 'dark' | 'system'
    heroMotionEnabled: boolean
  }
}

export interface NavDropdownColumn {
  links: NavItem[]
}

export interface NavItem {
  label: string
  labelI18n?: LocalizedText
  to: string
  description?: string
  descriptionI18n?: LocalizedText
  isHomeIcon?: boolean
  imageKey?: ImageAssetKey
  priceTagI18n?: LocalizedText
  subLinks?: NavItem[]
  dropdownColumns?: NavDropdownColumn[]
}

export interface FooterColumn {
  heading: string
  headingI18n?: LocalizedText
  links: NavItem[]
}

export type DepartmentIconKey =
  | 'cardiology'
  | 'orthopedics'
  | 'neurology'
  | 'pediatrics'
  | 'dermatology'
  | 'generalMedicine'

export type ExtendedDepartmentIconKey =
  | DepartmentIconKey
  | 'gynecology'
  | 'ent'
  | 'dentistry'
  | 'physiotherapy'
  | 'gastroenterology'
  | 'emergencyMedicine'
  | 'oncology'
  | 'nephrologyUrology'
  | 'pulmonology'
  | 'ophthalmology'
  | 'criticalCareIcu'
  | 'radiologyDiagnostics'

export interface DepartmentPreview {
  id: string
  slug: string
  name: string
  summary: string
  floorLabel: string
  iconKey: DepartmentIconKey
  imageKey:
    | 'cardiology'
    | 'orthopedics'
    | 'neurology'
    | 'pediatrics'
    | 'dermatology'
    | 'generalMedicine'
}

export interface DepartmentFaq {
  question: string
  answer: string
}

export interface DepartmentDetail {
  id: string
  slug: string
  name: string
  nameI18n?: LocalizedText
  floorLabel: string
  iconKey: ExtendedDepartmentIconKey
  imageKey: ImageAssetKey
  shortDescription: string
  shortDescriptionI18n?: LocalizedText
  /** Approved INR OPD consultation fee when verified by hospital administration, otherwise null. */
  approvedConsultationFeeInr?: number | null
  opdTariffLabel?: LocalizedText
  keyTreatments: string[]
  keyTreatmentsI18n?: LocalizedText[]
  overview: string[]
  overviewI18n?: LocalizedText[]
  treatmentsOffered: string[]
  treatmentsOfferedI18n?: LocalizedText[]
  equipmentAndFacilities: string[]
  equipmentAndFacilitiesI18n?: LocalizedText[]
  faqs: DepartmentFaq[]
  isSample: true
}

export interface MedicalServiceItem {
  id: string
  title: string
  category: string
  description: string
  highlights: string[]
  imageKey: ImageAssetKey
  iconKey:
    | 'emergency'
    | 'diagnostics'
    | 'laboratory'
    | 'radiology'
    | 'pharmacy'
    | 'preventive'
    | 'inpatient'
    | 'outpatient'
  isSample: true
}

export interface AdvancedFacilityItem {
  id: string
  title: string
  subtitle: string
  description: string
  imageKey: ImageAssetKey
  isSample: true
}

export interface DoctorPreview {
  id: string
  name: string
  role: string
  department: string
  credentials: string
  experienceLabel: string
  /** State medical council registration ID (e.g., MMC / NMC number). */
  registrationId: string
  languages: string[]
  imageKey: 'doctorOne' | 'doctorTwo' | 'doctorThree' | 'doctorFour'
  isSample: true
}

export type DoctorSpecialty =
  | 'Cardiologist'
  | 'Orthopedic Specialist'
  | 'Neurologist'
  | 'Pediatrician'
  | 'Dermatologist'
  | 'General Physician'

export interface DoctorTimingSlot {
  days: string
  hours: string
  session: string
}

export interface DoctorConsultationInfo {
  clinicLocation: string
  consultationMode: string
  appointmentNote: string
  feeNote: string
}

export interface DoctorProfile {
  id: string
  name: string
  specialty: DoctorSpecialty
  role: string
  department: string
  credentials: string
  experienceYears: number
  experienceLabel: string
  /** Editable placeholder council registration ID — replace with verified registration before launch. */
  registrationId: string
  languages: string[]
  imageKey:
    | 'doctorOne'
    | 'doctorTwo'
    | 'doctorThree'
    | 'doctorFour'
    | 'doctorFive'
    | 'doctorSix'
    | 'doctorFeatured'
  isFeatured?: boolean
  isSample: true
  shortIntro: string
  biography: string[]
  consultationInfo: DoctorConsultationInfo
  availableTimings: DoctorTimingSlot[]
  clinicalFocus: string[]
}

export type ImageAssetKey =
  | 'heroAmbientPoster'
  | 'campusExterior'
  | 'campusEmergencyWing'
  | 'diagnosticsMri'
  | 'clinicalSuite'
  | 'cardiology'
  | 'orthopedics'
  | 'neurology'
  | 'pediatrics'
  | 'dermatology'
  | 'generalMedicine'
  | 'ent'
  | 'dentistry'
  | 'physiotherapy'
  | 'gastroenterology'
  | 'oncology'
  | 'nephrologyUrology'
  | 'pulmonology'
  | 'ophthalmology'
  | 'criticalCareIcu'
  | 'doctorOne'
  | 'doctorTwo'
  | 'doctorThree'
  | 'doctorFour'
  | 'doctorFive'
  | 'doctorSix'
  | 'doctorFeatured'
  | 'doctorsTeamHero'
  | 'modernLounge'
  | 'medicalTeamWalk'
  | 'doctorsCorridor'
  | 'patientRoom'
  | 'patientWard'
  | 'diagnosticLab'
  | 'clinicalLabInterior'
  | 'emergencySuite'
  | 'pharmacy'

export interface ImageAsset {
  src: string
  alt: string
  aspectRatio: '16/9' | '4/3' | '4/5' | '1/1'
  objectPosition?: 'center' | 'top' | 'upper' | 'bottom' | 'left'
  fallbackSrc?: string
}

export interface HeroVideoConfig {
  /** Primary MP4 source (local ES import or verified HTTPS URL). Set to null to use poster gracefully. */
  mp4Src: string | null
  /** Optional WebM source for smaller payloads on modern browsers. */
  webmSrc: string | null
  /** Required high-resolution poster and error/reduced-motion fallback. */
  posterKey: ImageAssetKey
  /** Accessible caption / description of the ambient visual scene. */
  ariaLabel: string
}

export type GenderOption = 'Female' | 'Male' | 'Other' | 'Prefer not to say'

export interface AppointmentFormState {
  fullName: string
  mobileNumber: string
  email: string
  age: string
  gender: GenderOption | ''
  department: string
  doctorId: string
  appointmentDate: string
  timeSlot: string
  /** Kept in component memory only — never written to LocalStorage to avoid storing medical notes locally. */
  reasonForVisit: string
}

/**
 * Browser-only booking request record persisted to LocalStorage.
 * Intentionally omits sensitive clinical/medical notes.
 */
export interface SavedBookingRequest {
  id: string
  referenceCode: string
  fullName: string
  mobileNumber: string
  email?: string
  age: number
  gender: GenderOption
  department: string
  doctorId: string
  doctorName: string
  doctorSpecialty: string
  appointmentDate: string
  timeSlot: string
  appointmentType: 'In-Person Consultation'
  submittedAt: string
  status: 'booking-request-local'
}

export interface SavedContactMessage {
  id: string
  referenceCode: string
  inquiryType?: 'general' | 'complaint'
  complaintCategory?: string
  fullName: string
  mobileNumber: string
  email: string
  subject: string
  message: string
  submittedAt: string
  status: 'saved-locally'
}
