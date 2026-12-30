import heroAmbientPoster from '@/assets/images/hospital/hero-ambient-poster.jpg'
import campusExterior from '@/assets/images/hospital/campus-exterior.jpg'
import campusEmergencyWing from '@/assets/images/hospital/campus-emergency-wing.jpg'
import modernLounge from '@/assets/images/hospital/modern-lounge.jpg'
import medicalTeamWalk from '@/assets/images/hospital/medical-team-walk.jpg'
import doctorsCorridor from '@/assets/images/hospital/doctors-corridor.jpg'
import doctorsTeamHero from '@/assets/images/hospital/doctors-team-hero.jpg'
import diagnosticsMri from '@/assets/images/departments/diagnostics-imaging.jpg'
import clinicalSuite from '@/assets/images/departments/clinical-suite.jpg'
import cardiology from '@/assets/images/departments/cardiology-consultation.jpg'
import orthopedics from '@/assets/images/departments/orthopedics.jpg'
import neurology from '@/assets/images/departments/neurology.jpg'
import pediatrics from '@/assets/images/departments/pediatrics.jpg'
import dermatology from '@/assets/images/departments/dermatology.jpg'
import generalMedicine from '@/assets/images/departments/general-medicine.jpg'
import ent from '@/assets/images/departments/ent.jpg'
import dentistry from '@/assets/images/departments/dentistry.jpg'
import physiotherapy from '@/assets/images/departments/physiotherapy.jpg'
import gastroenterology from '@/assets/images/departments/gastroenterology.jpg'
import oncology from '@/assets/images/departments/oncology.jpg'
import nephrologyUrology from '@/assets/images/departments/nephrology-urology.jpg'
import pulmonology from '@/assets/images/departments/pulmonology.jpg'
import ophthalmology from '@/assets/images/departments/ophthalmology.jpg'
import criticalCareIcu from '@/assets/images/departments/critical-care-icu.jpg'
import patientRoom from '@/assets/images/facilities/patient-room.jpg'
import patientWard from '@/assets/images/facilities/patient-ward.jpg'
import diagnosticLab from '@/assets/images/facilities/diagnostic-lab.jpg'
import clinicalLabInterior from '@/assets/images/facilities/clinical-lab-interior.jpg'
import emergencySuite from '@/assets/images/facilities/emergency-suite.jpg'
import pharmacy from '@/assets/images/facilities/pharmacy.jpg'
import doctorOne from '@/assets/images/doctors/lead-physician.jpg'
import doctorTwo from '@/assets/images/doctors/specialist-doctor.jpg'
import doctorThree from '@/assets/images/doctors/doctor-teal-scrubs.jpg'
import doctorFour from '@/assets/images/doctors/doctor-physician-glasses.jpg'
import doctorFive from '@/assets/images/doctors/orthopedic-specialist.jpg'
import doctorSix from '@/assets/images/doctors/dermatologist-specialist.jpg'
import doctorFeatured from '@/assets/images/doctors/featured-senior-doctor.jpg'
import heroVideoMp4 from '@/assets/videos/hero-loop.mp4'
import aboutHeroVideoMp4 from '@/assets/videos/hero-unique-25s.mp4'
import facilitiesVideoMp4 from '@/assets/videos/facilities-overview.mp4'
import type { HeroVideoConfig, ImageAsset, ImageAssetKey } from '@/types/hospital.types'

/**
 * Centralized media manifest for all locally bundled hospital photography.
 * Replace image files in `src/assets/images/` to customize for another hospital.
 */
export const mediaAssets: Record<ImageAssetKey, ImageAsset> = {
  heroAmbientPoster: {
    src: heroAmbientPoster,
    alt: 'Medical blue and clinical teal ambient hospital backdrop with glowing cardiac pulse trace and bokeh lights',
    aspectRatio: '16/9',
    objectPosition: 'center',
  },
  campusExterior: {
    src: campusExterior,
    alt: 'AIIMS Rajkot inspired modern hospital campus exterior featuring white limestone and terracotta facade, glass OPD atrium, and palm-lined arrival plaza',
    aspectRatio: '16/9',
    objectPosition: 'center',
  },
  campusEmergencyWing: {
    src: campusEmergencyWing,
    alt: 'AIIMS Rajkot inspired Emergency, Trauma and Inpatient Hospital Wing with white limestone and terracotta architectural portico and landscaped palms',
    aspectRatio: '16/9',
    objectPosition: 'center',
  },
  modernLounge: {
    src: modernLounge,
    alt: 'Sunlit AIIMS Rajkot style double-height OPD glass atrium and patient reception lobby with soft sage seating and courtyard palms',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  medicalTeamWalk: {
    src: medicalTeamWalk,
    alt: 'Landscaped AIIMS Rajkot style hospital campus courtyard with shaded colonnade walkways, healing gardens, and multi-specialty pavilions',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  doctorsCorridor: {
    src: doctorsCorridor,
    alt: 'Three physicians in white coats conferring inside a sunlit glass hospital corridor',
    aspectRatio: '4/3',
    objectPosition: 'upper',
  },
  doctorsTeamHero: {
    src: doctorsTeamHero,
    alt: 'Hospital physicians in white coats walking together and reviewing clinical notes in a sunlit modern hospital corridor',
    aspectRatio: '16/9',
    objectPosition: 'upper',
  },
  diagnosticsMri: {
    src: diagnosticsMri,
    alt: 'Calm modern wide-bore MRI diagnostic suite with warm acoustic wood paneling',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  clinicalSuite: {
    src: clinicalSuite,
    alt: 'Spotless minimalist inpatient operation theatre with surgical lighting and monitoring equipment',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  patientRoom: {
    src: patientRoom,
    alt: 'Quiet single-occupancy hospital patient room with clean teal linens and guest seating',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  patientWard: {
    src: patientWard,
    alt: 'Bright multi-bed inpatient ward featuring clean blue bedding, warm wood bedside units, and privacy curtains',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  diagnosticLab: {
    src: diagnosticLab,
    alt: 'Clinical pathologist examining a diagnostic sample beneath a microscope in blue laboratory lighting',
    aspectRatio: '4/3',
    objectPosition: 'upper',
  },
  clinicalLabInterior: {
    src: clinicalLabInterior,
    alt: 'Bright hospital diagnostic laboratory interior with microscope workstation and organized reagent shelving',
    aspectRatio: '4/3',
    objectPosition: 'upper',
  },
  emergencySuite: {
    src: emergencySuite,
    alt: 'High-acuity emergency care and surgical stabilization suite equipped with ceiling booms and monitoring screens',
    aspectRatio: '4/3',
    objectPosition: 'left',
  },
  pharmacy: {
    src: pharmacy,
    alt: 'Assorted white and medical-blue prescription medications arranged cleanly in sealed blister packs',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  cardiology: {
    src: cardiology,
    alt: 'Teal cardiology stethoscope resting beside a clinician workstation during consultation prep',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  orthopedics: {
    src: orthopedics,
    alt: 'Orthopedic knee joint progression and replacement models used for patient consultation',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  neurology: {
    src: neurology,
    alt: 'Detailed anatomical brain and neuron study models on a calm slate surface',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  pediatrics: {
    src: pediatrics,
    alt: 'Warmly smiling pediatrician examining a happy infant held by their mother',
    aspectRatio: '4/3',
    objectPosition: 'upper',
  },
  dermatology: {
    src: dermatology,
    alt: 'Patient receiving a gentle dermatological skincare treatment in a serene clinic room',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  generalMedicine: {
    src: generalMedicine,
    alt: 'Two clinicians reviewing diagnostic imaging findings together on a consultation display',
    aspectRatio: '4/3',
    objectPosition: 'upper',
  },
  ent: {
    src: ent,
    alt: 'Modern ENT hospital examination room with diagnostic otoscope unit and clinical chair',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  dentistry: {
    src: dentistry,
    alt: 'Clean modern hospital dentistry suite with ergonomic dental chair and sterile instruments',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  physiotherapy: {
    src: physiotherapy,
    alt: 'Bright hospital physiotherapy and rehabilitation studio with parallel bars and therapy equipment',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  gastroenterology: {
    src: gastroenterology,
    alt: 'Modern hospital gastroenterology and endoscopy consultation suite with diagnostic displays',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  oncology: {
    src: oncology,
    alt: 'Bright modern hospital oncology infusion and cancer care lounge overlooking greenery',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  nephrologyUrology: {
    src: nephrologyUrology,
    alt: 'Spotless hospital nephrology dialysis and renal care treatment bay in medical teal tones',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  pulmonology: {
    src: pulmonology,
    alt: 'Modern pulmonology and respiratory diagnostics clinic room with spirometry workstation',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  ophthalmology: {
    src: ophthalmology,
    alt: 'Clean hospital ophthalmology clinic equipped with slit-lamp biomicroscope and digital eye chair',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  criticalCareIcu: {
    src: criticalCareIcu,
    alt: 'Modern glass-partitioned hospital Intensive Care Unit (ICU) bay with multi-parameter monitors',
    aspectRatio: '4/3',
    objectPosition: 'center',
  },
  doctorOne: {
    src: doctorOne,
    alt: 'Portrait of sample physician Dr. Arjun Nair wearing a white coat over a deep teal shirt with stethoscope',
    aspectRatio: '1/1',
    objectPosition: 'top',
  },
  doctorTwo: {
    src: doctorTwo,
    alt: 'Portrait of sample physician Dr. Elena Reyes smiling warmly in a bright clinical office',
    aspectRatio: '1/1',
    objectPosition: 'top',
  },
  doctorThree: {
    src: doctorThree,
    alt: 'Portrait of sample physician Dr. Ananya Kulkarni smiling in teal medical scrubs',
    aspectRatio: '1/1',
    objectPosition: 'top',
  },
  doctorFour: {
    src: doctorFour,
    alt: 'Portrait of sample physician Dr. Claire Deshmukh wearing glasses, white coat, and stethoscope with clipboard',
    aspectRatio: '1/1',
    objectPosition: 'top',
  },
  doctorFive: {
    src: doctorFive,
    alt: 'Portrait of sample orthopedic specialist Dr. Rohan Malhotra wearing a white coat and stethoscope',
    aspectRatio: '1/1',
    objectPosition: 'top',
  },
  doctorSix: {
    src: doctorSix,
    alt: 'Portrait of sample dermatologist Dr. Kavya Iyer smiling in a bright dermatology consultation room',
    aspectRatio: '1/1',
    objectPosition: 'top',
  },
  doctorFeatured: {
    src: doctorFeatured,
    alt: 'Portrait of sample senior physician Dr. Vikramaditya Joshi in a white medical coat in a modern hospital office',
    aspectRatio: '1/1',
    objectPosition: 'top',
  },
}

/**
 * Optional cinematic hero video configuration.
 * Place `hero-loop.mp4` in `src/assets/videos/` and assign `mp4Src` to activate.
 */
export const heroVideoConfig: HeroVideoConfig = {
  mp4Src: heroVideoMp4,
  webmSrc: null,
  posterKey: 'campusExterior',
  ariaLabel:
    '20-second AIIMS Rajkot hospital campus overview showcasing the exterior facade, shaded healing courtyard, sunlit OPD glass atrium, and medical campus wings',
}

export const aboutHeroVideoConfig: HeroVideoConfig = {
  mp4Src: aboutHeroVideoMp4,
  webmSrc: null,
  posterKey: 'heroAmbientPoster',
  ariaLabel:
    '25-second seamless botanical sage hospital motion backdrop featuring the AIIMS Rajkot campus silhouette, 60-BPM vital pulse trace, and drifting bokeh lights',
}

export const facilitiesVideoConfig: HeroVideoConfig = {
  mp4Src: facilitiesVideoMp4,
  webmSrc: null,
  posterKey: 'diagnosticsMri',
  ariaLabel: 'Short overview video of hospital medical facilities, diagnostic imaging, and patient rooms',
}
