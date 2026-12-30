import { useState } from 'react'
import {
  ArrowRight,
  Ban,
  Calendar,
  ChevronDown,
  ClipboardCheck,
  EyeOff,
  FileCheck2,
  FileSignature,
  FileText,
  FolderOpen,
  HeartHandshake,
  IndianRupee,
  Info,
  Lock,
  MessageSquareWarning,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  Users,
} from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { SmartImage } from '@/components/common/SmartImage'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section, SectionHeader } from '@/components/ui/Section'
import { hospitalConfig } from '@/config/hospital.config'
import {
  elevenPatientRights,
  medicalRecordsGuideSections,
} from '@/config/maharashtraGuidelines.config'
import { mediaAssets } from '@/config/media.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { LocalizedText, PatientRightItem } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'
import { toMailHref, toTelHref } from '@/utilities/storage'

const rightIcons: Record<PatientRightItem['iconKey'], typeof Info> = {
  info: Info,
  rupee: IndianRupee,
  consent: FileSignature,
  records: FolderOpen,
  secondOpinion: Stethoscope,
  privacy: EyeOff,
  confidentiality: Lock,
  nonDiscrimination: Ban,
  dignity: HeartHandshake,
  discharge: FileCheck2,
  complaint: MessageSquareWarning,
}

const uiCopy: Record<
  | 'heroTitle'
  | 'heroSub'
  | 'heroDesc'
  | 'rightsTitle'
  | 'rightsDesc'
  | 'recordsTitle'
  | 'recordsDesc'
  | 'mrdTitle'
  | 'mrdPrivacyNote'
  | 'viewTariffs',
  LocalizedText
> = {
  heroTitle: {
    en: 'Patient Information',
    mr: 'रुग्ण माहिती व हक्क',
    hi: 'रोगी जानकारी एवं अधिकार',
  },
  heroSub: {
    en: 'Everything You Need to Know Before Your Visit',
    mr: 'रुग्णालयाला भेट देण्यापूर्वी आवश्यक संपूर्ण माहिती',
    hi: 'अस्पताल आने से पहले जानने योग्य संपूर्ण जानकारी',
  },
  heroDesc: {
    en: 'Simple, clear guidance covering visit preparation, Patient Rights under Maharashtra guidelines, medical records access, and emergency contacts.',
    mr: 'भेट पूर्वतयारी, महाराष्ट्र मार्गदर्शक तत्त्वांनुसार रुग्ण हक्क, वैद्यकीय नोंदी आणि आपत्कालीन संपर्काची सोपी माहिती.',
    hi: 'अस्पताल विजिट की तैयारी, महाराष्ट्र दिशानिर्देशों के तहत रोगी अधिकार, मेडिकल रिकॉर्ड और आपातकालीन संपर्क की सरल जानकारी।',
  },
  rightsTitle: {
    en: 'Your 11 Core Patient Rights',
    mr: 'रुग्णांचे ११ प्रमुख हक्क',
    hi: 'रोगी के 11 मुख्य अधिकार',
  },
  rightsDesc: {
    en: 'Summarized in plain language in alignment with the Maharashtra Nursing Homes Registration (Amendment) Rules, 2021.',
    mr: 'महाराष्ट्र नर्सिंग होम्स नोंदणी (सुधारणा) नियम, २०२१ नुसार सर्व रुग्णांसाठी सोप्या भाषेत स्पष्ट केलेले हक्क.',
    hi: 'महाराष्ट्र नर्सिंग होम्स पंजीकरण (संशोधन) नियम, 2021 के अनुरूप सरल भाषा में सभी रोगियों के अधिकार।',
  },
  recordsTitle: {
    en: 'Medical Records, Reports, Bills & Second Opinions',
    mr: 'वैद्यकीय नोंदी, तपासणी अहवाल, बिले व दुसरे मत',
    hi: 'मेडिकल रिकॉर्ड, जांच रिपोर्ट, बिल और दूसरी राय',
  },
  recordsDesc: {
    en: 'Clear instructions for obtaining indoor records, diagnostic reports, discharge summaries, and itemized bills without exposing personal data online.',
    mr: 'वैयक्तिक माहिती ऑनलाइन उघड न करता वैद्यकीय नोंदी, तपासणी अहवाल, डिस्चार्ज समरी आणि तपशीलवार बिले कशी घ्यावीत याची माहिती.',
    hi: 'व्यक्तिगत डेटा ऑनलाइन उजागर किए बिना मेडिकल रिकॉर्ड, जांच रिपोर्ट, डिस्चार्ज सारांश और विस्तृत बिल प्राप्त करने की प्रक्रिया।',
  },
  mrdTitle: {
    en: 'Medical Records Department (MRD) Contact',
    mr: 'वैद्यकीय नोंदी विभाग (MRD) संपर्क',
    hi: 'मेडिकल रिकॉर्ड विभाग (MRD) संपर्क',
  },
  mrdPrivacyNote: {
    en: 'Digital record downloads are intentionally unavailable until authenticated hospital patient verification is connected.',
    mr: 'सुरक्षित रुग्ण पडताळणी प्रणाली जोडल्याशिवाय वैद्यकीय नोंदी ऑनलाइन डाउनलोडसाठी उपलब्ध नाहीत.',
    hi: 'सुरक्षित अस्पताल प्रमाणीकरण जुड़ने तक ऑनलाइन मेडिकल रिकॉर्ड डाउनलोड जानबूझकर बंद रखा गया है।',
  },
  viewTariffs: {
    en: 'View Rate Card & Certificates',
    mr: 'दरपत्रक व प्रमाणपत्रे पहा',
    hi: 'दर सूची और प्रमाणपत्र देखें',
  },
}

const patientGuideCards = [
  {
    id: 'how-to-book',
    title: {
      en: 'How to Book an Appointment',
      mr: 'अपॉइंटमेंट कशी बुक करावी',
      hi: 'अपॉइंटमेंट कैसे बुक करें',
    },
    icon: Calendar,
    points: [
      {
        en: 'Choose your preferred department or doctor on our website.',
        mr: 'वेबसाइटवर तुमचा पसंतीचा विभाग किंवा डॉक्टर निवडा.',
        hi: 'वेबसाइट पर अपना पसंदीदा विभाग या डॉक्टर चुनें।',
      },
      {
        en: 'Select an upcoming date and an indicative sample time slot on the Book Appointment page.',
        mr: 'Book Appointment पृष्ठावर तारीख आणि उपलब्ध नमुना वेळ निवडा.',
        hi: 'Book Appointment पेज पर आने वाली तारीख और सैंपल समय स्लॉट चुनें।',
      },
      {
        en: 'You can also call our reception desk directly during outpatient hours.',
        mr: 'तुम्ही OPD वेळेत थेट स्वागत कक्षाशी फोनवरही संपर्क साधू शकता.',
        hi: 'आप ओपीडी समय के दौरान सीधे रिसेप्शन डेस्क पर कॉल भी कर सकते हैं।',
      },
    ],
  },
  {
    id: 'documents',
    title: {
      en: 'Documents to Bring',
      mr: 'सोबत आणण्याची कागदपत्रे',
      hi: 'साथ लाने वाले दस्तावेज',
    },
    icon: FileText,
    points: [
      {
        en: 'Valid government-issued photo ID for hospital registration.',
        mr: 'रुग्णालय नोंदणीसाठी वैध सरकारी फोटो ओळखपत्र सोबत आणा (नमुना नियम).',
        hi: 'अस्पताल पंजीकरण के लिए वैध सरकारी फोटो पहचान पत्र लाएं (सैंपल नीति)।',
      },
      {
        en: 'Previous medical reports, lab results, X-rays/MRI films, and prescriptions.',
        mr: 'मागील वैद्यकीय अहवाल, रक्त तपासणी, एक्स-रे/MRI व डॉक्टरांची चिठ्ठी.',
        hi: 'पिछली मेडिकल रिपोर्ट, लैब टेस्ट, एक्स-रे/MRI और डॉक्टर की पर्ची।',
      },
      {
        en: 'Current list of daily medicines and any active health insurance / TPA card if applicable.',
        mr: 'सध्या सुरू असलेल्या औषधांची यादी आणि लागू असल्यास आरोग्य विमा / TPA कार्ड.',
        hi: 'वर्तमान दवाइयों की सूची और यदि लागू हो तो स्वास्थ्य बीमा / TPA कार्ड।',
      },
    ],
  },
  {
    id: 'preparation',
    title: {
      en: 'Appointment Preparation',
      mr: 'तपासणीची पूर्वतयारी',
      hi: 'अपॉइंटमेंट की तैयारी',
    },
    icon: ClipboardCheck,
    points: [
      {
        en: 'Arrive 15 minutes before your scheduled consultation slot for check-in.',
        mr: 'नोंदणीसाठी तुमच्या निश्चित वेळेच्या १५ मिनिटे आधी या.',
        hi: 'चेक-इन के लिए अपने निर्धारित समय से 15 मिनट पहले पहुंचें।',
      },
      {
        en: 'Check with the diagnostic desk if fasting is required before blood sugar or lipid tests.',
        mr: 'रक्त तपासणीपूर्वी उपाशी पोटी (Fasting) राहायचे आहे का ते तपासून घ्या.',
        hi: 'ब्लड शुगर या लिपिड जांच से पहले खाली पेट रहने की आवश्यकता जांच डेस्क से पता करें।',
      },
      {
        en: 'Write down key questions or symptom timelines to share with your doctor.',
        mr: 'लक्षणे केव्हा सुरू झाली आणि विचारण्याचे महत्त्वाचे प्रश्न नोंदवून ठेवा.',
        hi: 'अपने मुख्य प्रश्न और लक्षणों की समयरेखा डॉक्टर से साझा करने के लिए लिख लें।',
      },
    ],
  },
  {
    id: 'registration',
    title: {
      en: 'Patient Registration Information',
      mr: 'रुग्ण नोंदणी माहिती',
      hi: 'रोगी पंजीकरण जानकारी',
    },
    icon: UserCheck,
    points: [
      {
        en: 'First-time visitors complete a brief reception registration at the front desk.',
        mr: 'नवीन रुग्णांनी स्वागत कक्षात प्राथमिक नोंदणी पूर्ण करावी.',
        hi: 'पहली बार आने वाले रोगी फ्रंट डेस्क पर संक्षिप्त पंजीकरण पूरा करें।',
      },
      {
        en: 'Verify your mobile number and emergency contact details so updates reach you smoothly.',
        mr: 'संपर्क क्रमांक व आपत्कालीन नातेवाईकांचा क्रमांक अचूक असल्याची खात्री करा.',
        hi: 'सही मोबाइल नंबर और आपातकालीन संपर्क विवरण सत्यापित करें।',
      },
      {
        en: 'Returning patients can share their existing hospital file or reference details.',
        mr: 'पुन्हा येणाऱ्या रुग्णांनी त्यांचा मागील रुग्णालय क्रमांक सांगावा.',
        hi: 'दोबारा आने वाले रोगी अपनी पुरानी अस्पताल फाइल या संदर्भ संख्या साझा करें।',
      },
    ],
  },
  {
    id: 'visiting',
    title: {
      en: 'Hospital Visiting Guidelines',
      mr: 'नातेवाईक भेटीचे नियम',
      hi: 'अस्पताल मिलने के नियम',
    },
    icon: Users,
    points: [
      {
        en: `General visiting hours placeholder: ${hospitalConfig.hours.visiting}.`,
        mr: `भेट देण्याची नमुना वेळ: ${hospitalConfig.hours.visiting}.`,
        hi: `मुलाकात का सैंपल समय: ${hospitalConfig.hours.visiting}।`,
      },
      {
        en: 'Keep inpatient wards quiet and limit bedside visitors as guided by nursing staff.',
        mr: 'वॉर्डमध्ये शांतता राखा आणि नर्सिंग स्टाफच्या सूचनेनुसार मर्यादित नातेवाईकच थांबा.',
        hi: 'वार्ड में शांति बनाए रखें और नर्सिंग स्टाफ के निर्देशानुसार सीमित आगंतुकों को रखें।',
      },
      {
        en: 'Please avoid visiting inpatient rooms if you currently have fever, cough, or cold symptoms.',
        mr: 'ताप, खोकला किंवा सर्दी असल्यास कृपया रुग्ण कक्षात भेट देणे टाळा.',
        hi: 'यदि आपको बुखार, खांसी या जुकाम के लक्षण हों तो कृपया वार्ड में जाने से बचें।',
      },
    ],
  },
  {
    id: 'safety',
    title: {
      en: 'Patient Safety Information',
      mr: 'रुग्ण सुरक्षा सूचना',
      hi: 'रोगी सुरक्षा जानकारी',
    },
    icon: ShieldCheck,
    points: [
      {
        en: 'Hand-sanitizing stations are positioned across reception, corridors, and patient areas.',
        mr: 'स्वागत कक्ष आणि प्रत्येक मजल्यावर हँड सॅनिटायझरची सुविधा उपलब्ध आहे.',
        hi: 'रिसेप्शन, गलियारों और रोगी क्षेत्रों में हैंड-सैनिटाइजिंग स्टेशन उपलब्ध हैं।',
      },
      {
        en: 'Always inform clinical staff about drug allergies, pregnancy, or implanted devices.',
        mr: 'कोणत्याही औषधाची ॲलर्जी, गर्भधारणा किंवा पेसमेकरची माहिती डॉक्टरांना नक्की सांगा.',
        hi: 'दवा की एलर्जी, गर्भावस्था या इम्प्लांट डिवाइस की जानकारी हमेशा स्टाफ को दें।',
      },
      {
        en: 'In a severe or sudden medical emergency, contact 108 EMS or local emergency services immediately.',
        mr: 'तातडीच्या गंभीर परिस्थितीत त्वरित १०८ रुग्णवाहिका किंवा आपत्कालीन कक्षाशी संपर्क साधा.',
        hi: 'गंभीर आपात स्थिति में तुरंत 108 एम्बुलेंस या स्थानीय आपातकालीन सेवा से संपर्क करें।',
      },
    ],
  },
]

const patientFaqs = [
  {
    question: 'How can I book an appointment?',
    answer:
      'Use the Book Appointment page to select a department, doctor, date, and sample time slot, or call our hospital reception desk directly using the configured phone number.',
  },
  {
    question: 'Can I choose my preferred doctor?',
    answer:
      'Yes. You can browse doctors on the Our Doctors page and click Book Appointment on any profile to preselect that doctor, or filter doctors by department on the booking page.',
  },
  {
    question: 'What documents should I bring?',
    answer:
      'Bring a valid photo ID, previous consultation notes, recent diagnostic reports or scans, your current medication list, and insurance card details if applicable (confirm exact rules with hospital staff).',
  },
  {
    question: 'How can I view Hospital Rates, Registration Certificates & Privacy Policy?',
    answer:
      'Visit our Public Disclosures & Compliance page (/compliance) to browse Schedule-III treatment charge categories in English, Marathi, and Hindi, registration certificate status, applicable Maharashtra laws, and privacy guidelines.',
  },
  {
    question: 'How do I request my medical records, discharge summary, or second opinion?',
    answer:
      'Submit a written request with photo ID at the Medical Records Department (MRD). Patients have the right under Maharashtra Nursing Homes Amendment Rules (2021) to obtain copies of clinical records, discharge cards, and diagnostic reports.',
  },
  {
    question: 'Can I reschedule my appointment?',
    answer:
      'If you have submitted a local booking request or scheduled via reception, please call the hospital reception desk ahead of your visit time to adjust your slot.',
  },
  {
    question: 'What should I do in a medical emergency?',
    answer:
      'Do not wait for an online appointment form. Dial 108 (Maharashtra Emergency Medical Services) or contact local emergency services immediately, or call our hospital emergency desk placeholder.',
  },
] as const

export function PatientInformationPage() {
  useDocumentTitle(
    'Patient Information & Rights',
    `Patient Rights Charter (11 rights in English, Marathi & Hindi), medical records access, visit guidelines, and FAQs at ${hospitalConfig.name}.`,
  )

  const { language } = useGuidelineLanguage()
  const [heroLoaded, setHeroLoaded] = useState(false)
  const [heroFailed, setHeroFailed] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      {/* BAND 1 (TOP 1/3): Clear Patient Info Hero + Light Kesari Intro */}
      <section className="relative isolate overflow-hidden bg-black">
        {!heroFailed && (
          <img
            src={mediaAssets.oncology.src}
            alt="Bright, calm sunlit hospital patient care and consultation lounge overlooking courtyard greenery"
            width={1920}
            height={1080}
            fetchPriority="high"
            decoding="sync"
            onLoad={() => setHeroLoaded(true)}
            onError={() => setHeroFailed(true)}
            className={cn(
              'absolute inset-0 h-full w-full object-cover object-[50%_54%] transition-opacity duration-500',
              heroLoaded ? 'opacity-100' : 'opacity-0',
            )}
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/54 via-[#0f172a]/18 via-48% to-transparent"
        />

        <Container className="relative z-10 py-18 sm:py-24 lg:py-28">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Patient Information' }]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />

          <ScrollParallax offsetPx={30} scaleBoost={0.02}>
            <div className="mt-8 max-w-2xl animate-[fade-in_0.45s_cubic-bezier(0.16,1,0.3,1)_both]">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl lg:text-[3.5rem] leading-[1.08]">
                {uiCopy.heroTitle[language]}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#ffd2a0] drop-shadow-[0_1px_10px_rgba(11,18,32,0.6)] sm:text-xl">
                {uiCopy.heroSub[language]}
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_10px_rgba(11,18,32,0.55)] sm:text-base">
                {uiCopy.heroDesc[language]}
              </p>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      {/* Quick Action Strip */}
      <div className="border-b border-[#f5d5b3] bg-[#fff7ed] py-3.5 dark:border-border-subtle dark:bg-[#0b0b0b]">
        <Container className="flex flex-wrap items-center justify-end gap-2">
          <ButtonLink to="/admission-discharge" variant="outline" size="sm">
            <span>Admission, Workflow & Insurance</span>
          </ButtonLink>
          <ButtonLink to="/compliance" variant="outline" size="sm">
            <span>{uiCopy.viewTariffs[language]}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        </Container>
      </div>

      {/* 2. Dedicated Patient Rights Section (Top Light Kesari fading to Crisp White) */}
      <Section id="patient-rights" tone="kesari" className="scroll-mt-24">
        <Container>
          <SectionHeader
            title={uiCopy.rightsTitle[language]}
            description={uiCopy.rightsDesc[language]}
          />

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {elevenPatientRights.map((right, idx) => {
              const Icon = rightIcons[right.iconKey]
              return (
                <Reveal key={right.id} delayMs={(idx % 3) * 65} direction="up" className="flex">
                  <Card interactive className="group flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-tint text-brand-primary transition-[transform,background-color,color] duration-300 group-hover:scale-105 group-hover:bg-brand-primary group-hover:text-white dark:group-hover:text-[#0b1b33]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-serif text-base font-semibold text-brand-accent tabular-nums">
                        {String(right.number).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-ink-primary sm:text-lg">
                      {right.title[language]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {right.description[language]}
                    </p>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* BAND 2 (MIDDLE 1/3): CRISP WHITE — Medical Records & Visit Guide */}
      <Section id="medical-records" tone="default" className="scroll-mt-24">
        <Container>
          <SectionHeader
            title={uiCopy.recordsTitle[language]}
            description={uiCopy.recordsDesc[language]}
          />

          <div className="mt-9 grid gap-6 lg:grid-cols-3">
            {medicalRecordsGuideSections.map((section, idx) => (
              <Reveal key={section.id} delayMs={idx * 75} direction="up" className="flex">
                <Card interactive className="flex flex-1 flex-col bg-surface">
                <h3 className="text-lg font-semibold text-ink-primary">
                  {section.title[language]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {section.description[language]}
                </p>
                <ul className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-xs leading-relaxed text-ink-muted">
                  {section.steps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
                      />
                      <span>{step[language]}</span>
                    </li>
                  ))}
                </ul>
              </Card>
              </Reveal>
            ))}
          </div>

          <Card className="mt-6 border-brand-primary/20 bg-surface">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-ink-primary">{uiCopy.mrdTitle[language]}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {uiCopy.mrdPrivacyNote[language]}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs sm:text-sm">
                <a
                  href={toTelHref(hospitalConfig.phone)}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-border-strong bg-surface-muted px-4 font-medium text-ink-primary tabular-nums hover:border-brand-primary/40"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-brand-accent" aria-hidden="true" />
                  <span>{hospitalConfig.phone}</span>
                </a>
                <a
                  href={toMailHref(hospitalConfig.email)}
                  className="inline-flex min-h-[40px] items-center rounded-xl border border-border-strong bg-surface px-4 font-medium text-brand-primary hover:bg-surface-muted"
                >
                  {hospitalConfig.email}
                </a>
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      {/* 4. Visit Preparation & Guidelines */}
      <Section>
        <Container className="space-y-9">
          <Reveal direction="up">
            <div className="grid items-center gap-6 overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-surface-muted/40 lg:grid-cols-12">
              <div className="p-6 sm:p-8 lg:col-span-7">
                <SectionHeader
                  title={{ en: 'Patient Visit Guide & Guidelines', mr: 'रुग्ण भेट मार्गदर्शक व नियम', hi: 'रोगी विजिट गाइड व दिशानिर्देश' }[language]}
                  description={{ en: 'Simple steps to make hospital registration, consultations, and ward visits smooth.', mr: 'नोंदणी, तपासणी व रुग्णालय भेट सुलभ होण्यासाठी सोपे टप्पे.', hi: 'पंजीकरण, परामर्श और अस्पताल विजिट को सरल बनाने के लिए आसान कदम।' }[language]}
                />
              </div>
              <div className="h-52 overflow-hidden lg:col-span-5 lg:h-full">
                <SmartImage asset={mediaAssets.modernLounge} className="h-full" />
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {patientGuideCards.map((item, cardIdx) => {
              const Icon = item.icon
              return (
                <Reveal key={item.id} delayMs={(cardIdx % 3) * 70} direction="up" className="flex">
                  <Card interactive className="flex flex-1 flex-col">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="mt-4 text-lg font-semibold text-ink-primary">
                      {item.title[language]}
                    </h2>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-secondary">
                      {item.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-accent"
                          />
                          <span>{point[language]}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>

      {/* BAND 3 (BOTTOM 1/3): LIGHT INDIA GREEN — FAQ Accordion Section */}
      <Section id="faq" tone="green">
        <Container size="narrow">
          <SectionHeader
            title={{ en: 'Common Patient Questions', mr: 'रुग्णांचे नेहमीचे प्रश्न (FAQ)', hi: 'रोगियों के सामान्य प्रश्न (FAQ)' }[language]}
            description={{ en: 'Quick answers about booking appointments, patient rights, medical records, tariffs, and urgent care.', mr: 'अपॉइंटमेंट, रुग्ण हक्क, वैद्यकीय नोंदी आणि दरपत्रकाबाबत झटपट उत्तरे.', hi: 'अपॉइंटमेंट, रोगी अधिकार, मेडिकल रिकॉर्ड और शुल्क के बारे में त्वरित उत्तर।' }[language]}
            align="center"
          />

          <div className="mt-9 space-y-3">
            {patientFaqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <Reveal key={faq.question} delayMs={index * 55} direction="up">
                  <Card padding="none" className="overflow-hidden bg-surface">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-muted/50 cursor-pointer sm:px-6"
                    >
                      <span className="text-sm font-semibold text-ink-primary sm:text-base">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200',
                          isOpen && 'rotate-180 text-brand-primary',
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="animate-[fade-in_0.2s_ease-out] border-t border-border-subtle px-5 py-4 text-sm leading-relaxed text-ink-secondary sm:px-6">
                        {faq.answer}
                      </div>
                    )}
                  </Card>
                </Reveal>
              )
            })}
          </div>
        </Container>
      </Section>
    </>
  )
}
