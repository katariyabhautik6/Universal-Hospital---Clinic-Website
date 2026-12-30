import type { HospitalConfig } from '@/types/hospital.types'

/**
 * Single source of truth for individual hospital / clinic customization.
 * All names, registration numbers, addresses, phone numbers, and sample figures
 * below are editable placeholders — replace them with verified hospital records
 * before publishing live.
 */
export const hospitalConfig: HospitalConfig = {
  id: 'meridian-care-hospital',
  name: 'Meridian Care Hospital',
  shortName: 'Meridian Care',
  tagline: 'Your Health, Our Priority',
  description:
    'Compassionate care, experienced doctors, and advanced medical facilities — all under one roof.',
  establishedYear: 2012,
  brandMarkLabel: 'Meridian Care Hospital',
  siteUrl: 'https://example-hospital.in',
  email: 'info@meridiancarehospital.in',
  phone: '+91 00 0000 0148',
  emergencyPhone: '+91 00 0000 0199',
  whatsappPhone: '+91 00000 00148',
  internationalPhone: '+91 00 0000 0172',
  mapSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Hospital+Maharashtra+India',
  address: {
    street: 'Street Address Placeholder (Edit in config)',
    district: 'Area / Locality',
    city: 'City',
    state: 'Maharashtra',
    postalCode: '000000',
    country: 'India',
  },
  hours: {
    emergency: 'Open 24 hours, 7 days a week',
    outpatient: 'Mon–Sat · 08:30 – 20:00',
    diagnostics: 'Mon–Sat · 07:00 – 20:30',
    visiting: 'Daily · 10:00 – 20:00',
  },
  accreditations: ['NABH Readiness', 'MMC Verified Doctors', '24/7 Emergency'],
  languages: ['English', 'Marathi', 'Hindi'],
  compliance: {
    isSampleData: true,
    registrationAuthority: 'Local Municipal Health Authority (Replace)',
    registrationNumber: 'MH-NH-SAMPLE-0000',
    actReference: 'Maharashtra Nursing Homes & Clinical Establishments Ready',
    bedCapacityLabel: 'Sample: 50 Inpatient Beds · ICU & Emergency',
    disclosureLanguages: ['English', 'Marathi', 'Hindi'],
    rateCardSummary:
      'Indicative tariffs for core OPD consultations, diagnostics, and inpatient room categories are structured for display in English, Marathi, and Hindi.',
    insuranceNote: 'TPA, cashless health insurance, and government scheme slots supported.',
    grievanceOfficer: {
      name: 'Patient Relations Desk',
      designation: 'Grievance Redressal Officer',
      email: 'grievance@meridiancarehospital.in',
      phone: '+91 00 0000 0155',
    },
  },
  announcement: {
    id: 'digital-access-2026',
    label: 'Patient Info',
    message:
      'View hospital registration details, doctor credentials, and indicative service tariffs online.',
    ctaLabel: 'View disclosures',
    ctaHref: '/compliance',
  },
  social: {
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
  seo: {
    titleTemplate: '%s | Meridian Care Hospital',
    defaultDescription:
      'Compassionate care, experienced doctors, and advanced medical facilities — customizable hospital and clinic website template for Maharashtra.',
  },
  defaults: {
    theme: 'system',
    heroMotionEnabled: true,
  },
}
