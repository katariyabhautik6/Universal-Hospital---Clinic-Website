import {
  AlertTriangle,
  ArrowRight,
  BedDouble,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  PhoneCall,
  ShieldCheck,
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
import { mediaAssets } from '@/config/media.config'
import { hospitalisationWorkflowStages } from '@/config/treatmentBilling.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { LocalizedText } from '@/types/hospital.types'
import { toTelHref } from '@/utilities/storage'

const pageText: Record<
  | 'heroTitle'
  | 'heroSub'
  | 'heroDesc'
  | 'wfTitle'
  | 'wfDesc'
  | 'admTitle'
  | 'disTitle'
  | 'insTitle'
  | 'insDesc'
  | 'legalProtectTitle'
  | 'legalProtectDesc',
  LocalizedText
> = {
  heroTitle: {
    en: 'Hospitalisation Workflow, Admission, Discharge & Insurance',
    mr: 'भरती, शस्त्रक्रिया प्रक्रिया, डिस्चार्ज आणि विमा माहिती',
    hi: 'भर्ती, ऑपरेशन प्रक्रिया, डिस्चार्ज और बीमा जानकारी',
  },
  heroSub: {
    en: 'Step-by-Step Patient Journey & Maharashtra Patient Protections',
    mr: 'टप्प्याटप्प्याने रुग्णालय प्रक्रिया व महाराष्ट्र रुग्ण संरक्षण हक्क',
    hi: 'चरण-दर-चरण अस्पताल प्रक्रिया और महाराष्ट्र रोगी सुरक्षा अधिकार',
  },
  heroDesc: {
    en: 'Clear patient-friendly guidance from initial consultation and informed consent to billing, insurance pre-authorisation, and discharge summary handoff.',
    mr: 'प्राथमिक तपासणी व संमतीपत्रापासून अंतिम बिलिंग, विमा पूर्व-मंजुरी आणि डिस्चार्ज समरीपर्यंतची संपूर्ण माहिती.',
    hi: 'प्रारंभिक परामर्श और सूचित सहमति से लेकर बिलिंग, बीमा प्री-ऑथ और डिस्चार्ज सारांश तक की पूरी जानकारी।',
  },
  wfTitle: {
    en: '14-Stage Operation & Hospitalisation Patient Journey',
    mr: '१४ टप्प्यांची शस्त्रक्रिया व रुग्णालय भरती प्रक्रिया',
    hi: '14-चरणीय ऑपरेशन एवं अस्पताल भर्ती प्रक्रिया',
  },
  wfDesc: {
    en: 'Visual timeline explaining every phase of care. Exact steps and duration always depend on your doctor’s clinical judgement.',
    mr: 'उपचाराच्या प्रत्येक टप्प्याची सोपी माहिती. प्रत्यक्ष वैद्यकीय निर्णय डॉक्टरांच्या तपासणीवर अवलंबून असतात.',
    hi: 'इलाज के हर चरण की सरल जानकारी। वास्तविक चिकित्सीय निर्णय डॉक्टर के आकलन पर निर्भर करते हैं।',
  },
  admTitle: {
    en: 'Hospital Admission Information',
    mr: 'रुग्णालयात भरती (Admission) नियम व माहिती',
    hi: 'अस्पताल में भर्ती (Admission) की जानकारी',
  },
  disTitle: {
    en: 'Discharge Process, Summary & Legal Protections',
    mr: 'डिस्चार्ज प्रक्रिया, समरी आणि कायदेशीर संरक्षण',
    hi: 'डिस्चार्ज प्रक्रिया, सारांश और कानूनी सुरक्षा',
  },
  insTitle: {
    en: 'Health Insurance, TPA & Cashless Process',
    mr: 'आरोग्य विमा, TPA आणि कॅशलेस उपचार माहिती',
    hi: 'स्वास्थ्य बीमा, TPA और कैशलेस प्रक्रिया',
  },
  insDesc: {
    en: 'Only hospital-confirmed insurance partnerships should be listed below. Cashless coverage is never guaranteed prior to insurer pre-authorisation.',
    mr: 'येथे केवळ रुग्णालयाशी करार असलेल्याच विमा कंपन्यांची नावे जोडावीत. कॅशलेस मंजुरी विमा कंपनीच्या निर्णयावर अवलंबून असते.',
    hi: 'केवल अस्पताल द्वारा पुष्टि की गई बीमा साझेदारियाँ ही यहाँ सूचीबद्ध की जाएं। कैशलेस स्वीकृति की पूर्व गारंटी नहीं दी जा सकती।',
  },
  legalProtectTitle: {
    en: 'Maharashtra Patient Rights Protection (Billing & Discharge)',
    mr: 'महाराष्ट्र रुग्ण हक्क संरक्षण (बिलिंग व डिस्चार्ज)',
    hi: 'महाराष्ट्र रोगी अधिकार सुरक्षा (बिलिंग एवं डिस्चार्ज)',
  },
  legalProtectDesc: {
    en: 'Under Maharashtra Nursing Homes Registration (Amendment) Rules, 2021 and patient rights guidelines, a hospital cannot unlawfully detain a living patient, withhold a patient’s body, or deny emergency stabilization solely due to pending bills.',
    mr: 'महाराष्ट्र नर्सिंग होम्स नियम २०२१ नुसार थकीत बिलाच्या कारणावरून रुग्णाला किंवा मृतदेहाला बेकायदेशीरपणे अडवून ठेवता येत नाही तसेच आपत्कालीन उपचार नाकारता येत नाहीत.',
    hi: 'महाराष्ट्र नर्सिंग होम्स नियम 2021 के अंतर्गत बकाया बिल के कारण किसी मरीज या पार्थिव शरीर को अवैध रूप से रोका नहीं जा सकता और न ही आपातकालीन देखभाल से मना किया जा सकता है।',
  },
}

const admissionDetails: { title: LocalizedText; text: LocalizedText }[] = [
  { title: { en: '1. Admission Process', mr: '१. भरती प्रक्रिया', hi: '1. भर्ती प्रक्रिया' }, text: { en: 'Treating consultant issues admission advice → Reception creates IPD file → Cost estimate & consent reviewed → Bed allotted.', mr: 'डॉक्टरांच्या सल्ल्यानुसार स्वागत कक्षात IPD फाइल नोंदणी, खर्चाचा अंदाज व संमतीनंतर बेड दिला जातो.', hi: 'डॉक्टर की सलाह पर रिसेप्शन में आईपीडी फाइल, लागत अनुमान व सहमति के बाद बेड आवंटन होता है।' } },
  { title: { en: '2. Required Documents', mr: '२. आवश्यक कागदपत्रे', hi: '2. आवश्यक दस्तावेज' }, text: { en: 'Valid Government Photo ID (patient + attendant), doctor referral/prescription, prior lab/imaging reports, and active insurance/TPA card.', mr: 'रुग्ण व नातेवाईकांचे वैध ओळखपत्र, डॉक्टरांची चिठ्ठी, मागील तपासणी अहवाल व विमा कार्ड.', hi: 'रोगी और परिजन का वैध फोटो पहचान पत्र, डॉक्टर की पर्ची, पुरानी रिपोर्ट और बीमा कार्ड।' } },
  { title: { en: '3. Room Categories & Advance Policy', mr: '३. खोली श्रेणी व आगाऊ रक्कम', hi: '3. कक्ष श्रेणी और अग्रिम राशि' }, text: { en: 'Choose between General Ward, Semi-Private, Private Room, or ICU (if needed). Estimated advance deposit norms depend on hospital policy—confirm at billing.', mr: 'सामान्य वॉर्ड, सेमी-प्रायव्हेट, स्वतंत्र खोली किंवा ICU यापैकी निवड करा; आगाऊ रकमेचे नियम बिलिंग कक्षाशी निश्चित करा.', hi: 'जनरल वार्ड, सेमी-प्राइवेट, सिंगल रूम या ICU चुनें; अग्रिम राशि के नियम बिलिंग डेस्क से पुष्टि करें।' } },
  { title: { en: '4. Patient & Attendant Instructions', mr: '४. रुग्ण व नातेवाईकांसाठी सूचना', hi: '4. रोगी और परिजन निर्देश' }, text: { en: 'Keep valuables at home, share known allergies immediately, follow visiting hours, and keep one designated attendant reachable.', mr: 'मौल्यवान वस्तू घरी ठेवा, ॲलर्जीची माहिती नर्सिंग स्टाफला द्या व भेटीच्या वेळा पाळा.', hi: 'कीमती सामान घर पर रखें, एलर्जी तुरंत बताएं, मिलने के समय का पालन करें और संपर्क में रहें।' } },
]

const dischargeDetails: { title: LocalizedText; text: LocalizedText }[] = [
  { title: { en: '1. Final Itemised Bill & Pending Payments', mr: '१. अंतिम तपशीलवार बिल', hi: '1. अंतिम विस्तृत बिल एवं शेष भुगतान' }, text: { en: 'Final bill summarizes room, visits, diagnostics, OT/medicines, less advances. Any unpaid balance dispute follows transparent administrative settlement, never unlawful detention.', mr: 'अंतिम बिलात सर्व सेवा, आगाऊ रक्कम व विमा समायोजन दाखवले जाते; कोणत्याही शंकेचे निराकरण बिलिंग अधिकाऱ्यांकडून केले जाते.', hi: 'अंतिम बिल में सभी सेवाएं, अग्रिम और बीमा कटौती दिखाई जाती है; भुगतान विवाद में कभी अवैध रोक नहीं लगाई जाती।' } },
  { title: { en: '2. Discharge Summary & Reports', mr: '२. डिस्चार्ज समरी व अहवाल', hi: '2. डिस्चार्ज सारांश एवं रिपोर्ट' }, text: { en: 'Receive your signed Discharge Card with diagnosis, treatment summary, key lab results, and original diagnostic scans/reports.', mr: 'निदान, उपचार, महत्त्वाचे अहवाल व स्वाक्षरीकृत डिस्चार्ज कार्ड सुट्टीच्या वेळी दिले जाते.', hi: 'छुट्टी पर निदान, उपचार विवरण, जांच रिपोर्ट और हस्ताक्षरित डिस्चार्ज कार्ड दिया जाता है।' } },
  { title: { en: '3. Prescriptions & Follow-up', mr: '३. औषधांची चिठ्ठी व फॉलो-अप', hi: '3. दवाइयों की पर्ची व फॉलो-अप' }, text: { en: 'Nursing/medical staff explain dosage schedules, warning symptoms to watch for, and your scheduled follow-up appointment date.', mr: 'घरच्या औषधांचे वेळापत्रक, धोक्याची लक्षणे व पुढील भेटीची तारीख स्पष्ट समजावून सांगितली जाते.', hi: 'दवाइयों की खुराक, खतरे के लक्षण और अगली फॉलो-अप तिथि विस्तार से समझाई जाती है।' } },
  { title: { en: '4. Medical Records Request (MRD)', mr: '४. वैद्यकीय नोंदी मागणी (MRD)', hi: '4. मेडिकल रिकॉर्ड अनुरोध (MRD)' }, text: { en: 'Copies of indoor case papers or extra record sets can be requested in writing at the Medical Records Department with patient ID.', mr: 'इनपेशंट फाइलच्या प्रतींसाठी वैद्यकीय नोंदी विभागात (MRD) ओळखपत्रासह लेखी अर्ज करता येतो.', hi: 'भर्ती फाइल की अतिरिक्त प्रतियों के लिए पहचान पत्र के साथ MRD विभाग में लिखित आवेदन दें।' } },
]

export function AdmissionDischargePage() {
  useDocumentTitle(
    'Admission, Workflow, Discharge & Insurance',
    `14-stage patient journey, admission & discharge guidelines, and health insurance info at ${hospitalConfig.name}.`,
  )

  const { language } = useGuidelineLanguage()

  return (
    <>
      {/* Band 1: Clear Hero + Light Kesari Intro */}
      <section className="relative isolate overflow-hidden bg-black">
        <img
          src={mediaAssets.patientRoom.src}
          alt={mediaAssets.patientRoom.alt}
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-[50%_54%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/58 via-[#0f172a]/24 via-52% to-transparent"
        />

        <Container className="relative z-10 py-18 sm:py-24 lg:py-28">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Admission, Discharge & Insurance' }]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />
          <ScrollParallax offsetPx={30} scaleBoost={0.02}>
            <div className="mt-7 max-w-3xl">
              <h1 className="text-3xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(11,18,32,0.65)] sm:text-5xl leading-[1.08]">
                {pageText.heroTitle[language]}
              </h1>
              <p className="mt-3.5 text-lg font-medium text-[#ffd2a0] sm:text-xl">
                {pageText.heroSub[language]}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/95 sm:text-base">
                {pageText.heroDesc[language]}
              </p>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      {/* Part 6: 14-Stage Visual Operation & Hospitalisation Workflow (Light Kesari) */}
      <Section id="workflow" tone="kesari" className="scroll-mt-24">
        <Container className="space-y-8">
          <SectionHeader
            title={pageText.wfTitle[language]}
            description={pageText.wfDesc[language]}
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hospitalisationWorkflowStages.map((stage, idx) => (
              <Reveal key={stage.step} delayMs={(idx % 4) * 65} direction="up" className="flex">
                <Card className="flex w-full flex-col bg-white/95 dark:bg-surface">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-tint font-serif text-sm font-bold text-brand-primary tabular-nums">
                    {String(stage.step).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 text-sm font-semibold text-ink-primary sm:text-base">
                    {stage.title[language]}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                    {stage.description[language]}
                  </p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Band 2: Pure White — Part 8: Admission & Discharge + Legal Protection */}
      <Section id="admission" tone="default" className="scroll-mt-24">
        <Container className="space-y-12">
          <div className="space-y-8">
            <Reveal direction="up">
              <div className="grid items-center gap-6 overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-surface-muted/40 lg:grid-cols-12">
                <div className="p-6 sm:p-8 lg:col-span-7">
                  <SectionHeader
                    title={pageText.admTitle[language]}
                    description="Essential check-in documents, room categories, and attendant instructions."
                  />
                </div>
                <div className="h-52 overflow-hidden lg:col-span-5 lg:h-full">
                  <SmartImage asset={mediaAssets.patientWard} className="h-full" />
                </div>
              </div>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2">
              {admissionDetails.map((item, idx) => (
                <Reveal key={item.title.en} delayMs={(idx % 2) * 80} direction="up" className="flex">
                  <Card className="flex-1">
                    <h3 className="flex items-center gap-2 text-base font-semibold text-ink-primary">
                      <BedDouble className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                      <span>{item.title[language]}</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.text[language]}
                    </p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>

          <div id="discharge" className="scroll-mt-24">
            <SectionHeader
              eyebrow="Going Home Safely"
              title={pageText.disTitle[language]}
              description="Clear final billing, discharge summaries, prescriptions, and records follow-up."
            />

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {dischargeDetails.map((item, idx) => (
                <Reveal key={item.title.en} delayMs={(idx % 2) * 80} direction="up" className="flex">
                  <Card className="flex-1">
                    <h3 className="flex items-center gap-2 text-base font-semibold text-ink-primary">
                      <FileCheck2 className="h-4 w-4 text-brand-primary" aria-hidden="true" />
                      <span>{item.title[language]}</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                      {item.text[language]}
                    </p>
                  </Card>
                </Reveal>
              ))}
            </div>

            <Reveal direction="scale" delayMs={60}>
              <div
                role="note"
                className="mt-6 flex items-start gap-3 rounded-2xl border border-[#86d3a7] bg-[#f0faf4] p-5 text-sm text-[#113f26] dark:border-border-subtle dark:bg-[#0d0d0d] dark:text-[#e5e5e5]"
              >
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#187a45]" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{pageText.legalProtectTitle[language]}</p>
                  <p className="mt-1 text-xs leading-relaxed sm:text-sm">
                    {pageText.legalProtectDesc[language]}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Band 3: Light India Green — Part 9: Insurance & Cashless Information */}
      <Section id="insurance" tone="green" className="scroll-mt-24">
        <Container className="space-y-8">
          <SectionHeader
            title={pageText.insTitle[language]}
            description={pageText.insDesc[language]}
          />

          <Reveal direction="up" delayMs={60}>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="border-[#bfe5cd] bg-white/95 dark:border-border-subtle dark:bg-surface">
              <ClipboardCheck className="h-5 w-5 text-brand-primary" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-ink-primary">
                Accepted Insurers & TPA Desk
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                No insurance panel is claimed until verified. Replace this slot with the hospital’s
                confirmed list of empanelled insurers, TPAs, and government schemes (e.g., MJPJAY /
                PM-JAY if approved).
              </p>
            </Card>

              <Card className="border-[#bfe5cd] bg-white/95 dark:border-border-subtle dark:bg-surface">
              <FileText className="h-5 w-5 text-brand-primary" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-ink-primary">
                Cashless Pre-Authorisation & Documents
              </h3>
              <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#187a45]" aria-hidden="true" />
                  <span>Active health insurance e-card / policy copy & Photo ID.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#187a45]" aria-hidden="true" />
                  <span>Treating doctor’s admission note & diagnostic reports for TPA submission.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#187a45]" aria-hidden="true" />
                  <span>Planned admissions should submit pre-auth 48–72 hrs prior where possible.</span>
                </li>
              </ul>
            </Card>

            <Card className="border-[#bfe5cd] bg-white/95 dark:border-border-subtle dark:bg-surface">
              <AlertTriangle className="h-5 w-5 text-amber-600" aria-hidden="true" />
              <h3 className="mt-3 text-base font-semibold text-ink-primary">
                Reimbursement, Exclusions & Approval Notice
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                Policy deductibles, co-payments, room-rent sub-limits, and non-medical consumables
                must be settled directly as per insurer rules. Claim approval or cashless eligibility
                is decided strictly by your insurer/TPA—not guaranteed by the hospital.
              </p>
            </Card>
            </div>
          </Reveal>

          <Reveal direction="up" delayMs={80}>
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#9fd9b6] bg-white/90 p-5 dark:border-border-subtle dark:bg-surface">
            <div className="text-sm">
              <p className="font-semibold text-[#113f26] dark:text-ink-primary">
                Questions about Insurance Desk or Pre-Admission Billing?
              </p>
              <p className="text-xs text-ink-secondary">
                Call Reception / TPA Desk: {hospitalConfig.phone}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={toTelHref(hospitalConfig.phone)}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#157a42]/40 bg-white px-4 text-sm font-medium text-[#113f26] hover:bg-[#effaf3]"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span>Call Desk</span>
              </a>
              <ButtonLink to="/departments#departments-grid" variant="outline" size="sm">
                <span>Department Fee Schedules</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/doctors" size="sm">
                <span>Our Doctors</span>
              </ButtonLink>
            </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  )
}
