import { useState } from 'react'
import {
  ArrowRight,
  Building2,
  ChevronDown,
  FileCheck2,
  Lock,
  PhoneCall,
  Scale,
  ShieldCheck,
} from 'lucide-react'
import { Reveal } from '@/components/common/Reveal'
import { SmartImage } from '@/components/common/SmartImage'
import { Badge } from '@/components/ui/Badge'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container, Section } from '@/components/ui/Section'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import {
  hospitalCertificatesList,
  maharashtraLegalInstruments,
  privacyPolicySections,
} from '@/config/maharashtraGuidelines.config'
import {
  billingSurgeryFaqs,
  billingTransparencyItems,
} from '@/config/treatmentBilling.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { LocalizedText } from '@/types/hospital.types'
import { cn, toMailHref, toTelHref } from '@/utilities/storage'

const pageText: Record<
  | 'pageTitle'
  | 'pageDesc'
  | 'legalHeading'
  | 'legalDesc'
  | 'certHeading'
  | 'certDesc'
  | 'btHeading'
  | 'btDesc'
  | 'faqHeading'
  | 'faqDesc'
  | 'privacyHeading'
  | 'privacyDesc'
  | 'rightsCalloutTitle'
  | 'rightsCalloutDesc'
  | 'rightsCalloutBtn',
  LocalizedText
> = {
  pageTitle: {
    en: 'Disclosures, Billing Rights & Compliance',
    mr: 'प्रकटीकरण, बिलिंग हक्क व वैधानिक नियम',
    hi: 'प्रकटीकरण, बिलिंग अधिकार और अनुपालन',
  },
  pageDesc: {
    en: 'Maharashtra statutory hospital disclosures, registration status, patient billing rights, and privacy policy.',
    mr: 'महाराष्ट्र रुग्णालय नियमांनुसार नोंदणी स्थिती, बिलिंग हक्क आणि रुग्ण गोपनीयता धोरण.',
    hi: 'महाराष्ट्र अस्पताल दिशानिर्देशों के तहत पंजीकरण स्थिति, बिलिंग अधिकार और निजता नीति।',
  },
  legalHeading: {
    en: 'Applicable Maharashtra Hospital Laws & Guidelines',
    mr: 'लागू असलेले महाराष्ट्र रुग्णालय कायदे व मार्गदर्शक तत्त्वे',
    hi: 'लागू महाराष्ट्र अस्पताल कानून और दिशानिर्देश',
  },
  legalDesc: {
    en: 'Distinguishes active statutory rules from passed legislation awaiting Gazette commencement notification. Website tools or disclosures alone do not constitute legal certification.',
    mr: 'लागू असलेले कायदे आणि राजपत्र अधिसूचनेच्या प्रतीक्षेतील विधेयक यातील स्पष्ट फरक.',
    hi: 'सक्रिय कानूनों और राजपत्र अधिसूचना की प्रतीक्षा कर रहे विधेयक के बीच स्पष्ट अंतर।',
  },
  certHeading: {
    en: 'Hospital Registration & Statutory Certificates',
    mr: 'रुग्णालय नोंदणी व वैधानिक प्रमाणपत्रे',
    hi: 'अस्पताल पंजीकरण एवं वैधानिक प्रमाणपत्र',
  },
  certDesc: {
    en: 'Unverified licences remain marked pending; never rely on placeholders until actual verified certificates are published.',
    mr: 'पडताळणी न झालेले परवाने प्रलंबित म्हणून दाखवले आहेत.',
    hi: 'असत्यापित लाइसेंस लंबित के रूप में चिह्नित हैं।',
  },
  btHeading: {
    en: 'Billing Transparency & Patient Billing Rights',
    mr: 'बिलिंग पारदर्शकता आणि रुग्णांचे आर्थिक हक्क',
    hi: 'बिलिंग पारदर्शिता और रोगी बिलिंग अधिकार',
  },
  btDesc: {
    en: 'Clear policies covering pre-treatment estimates, itemised bills, advances, refund rules, insurance adjustments, and billing corrections.',
    mr: 'उपचारापूर्वी अंदाज, तपशीलवार बिल, आगाऊ रक्कम, परतावा व विमा समायोजनाचे स्पष्ट हक्क.',
    hi: 'उपचार-पूर्व अनुमान, विस्तृत बिल, अग्रिम, रिफंड नीति, बीमा समायोजन और बिल सुधार से जुड़े अधिकार।',
  },
  faqHeading: {
    en: 'Treatment Cost, Surgery & Billing FAQs',
    mr: 'उपचार खर्च, शस्त्रक्रिया व बिलिंग प्रश्नोत्तरे',
    hi: 'उपचार लागत, सर्जरी और बिलिंग FAQ',
  },
  faqDesc: {
    en: 'Simple answers regarding surgery pricing, ICU billing, medicine inclusions, itemised bills, second opinions, and insurance.',
    mr: 'शस्त्रक्रिया खर्च, ICU बिलिंग, औषधे, डिस्चार्ज समरी आणि विमा सुविधेबाबत नेहमी विचारले जाणारे प्रश्न.',
    hi: 'सर्जरी शुल्क, आईसीयू गणना, दवाइयाँ, विस्तृत बिल, दूसरी राय और बीमा संबंधी सामान्य प्रश्न।',
  },
  privacyHeading: {
    en: 'Patient Privacy & Data Protection Policy',
    mr: 'रुग्ण गोपनीयता व वैयक्तिक डेटा संरक्षण धोरण',
    hi: 'रोगी निजता और डेटा सुरक्षा नीति',
  },
  privacyDesc: {
    en: 'Plain-language summary of how visitor details are handled under applicable Indian healthcare privacy norms.',
    mr: 'रुग्णांची माहिती कशी गोळा केली जाते व सुरक्षित ठेवली जाते याचे स्पष्टीकरण.',
    hi: 'रोगी जानकारी के संग्रहण, उपयोग और सुरक्षा संबंधी सरल विवरण।',
  },
  rightsCalloutTitle: {
    en: '11 Patient Rights, Medical Records & 14-Stage Hospital Workflow',
    mr: '११ रुग्ण हक्क, वैद्यकीय नोंदी व १४ टप्प्यांची भरती प्रक्रिया',
    hi: '11 रोगी अधिकार, मेडिकल रिकॉर्ड और 14-चरणीय भर्ती प्रक्रिया',
  },
  rightsCalloutDesc: {
    en: 'Read your 11 Patient Rights, Admission & Discharge steps, and Insurance Pre-Authorisation guidance.',
    mr: '११ रुग्ण हक्क, भरती व डिस्चार्ज नियम आणि विमा माहिती पहा.',
    hi: 'अपने 11 रोगी अधिकार, भर्ती-डिस्चार्ज नियम और बीमा मार्गदर्शन देखें।',
  },
  rightsCalloutBtn: { en: 'View 11 Patient Rights', mr: '११ रुग्ण हक्क पहा', hi: '11 रोगी अधिकार देखें' },
}

export function CompliancePage() {
  useDocumentTitle(
    'Disclosures, Billing Rights & Compliance',
    'Maharashtra statutory hospital disclosures, registration details, billing transparency, patient rights, and privacy policy.',
  )

  const { language } = useGuidelineLanguage()
  const { compliance } = hospitalConfig
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <>
      <section className="border-b border-[#f5d5b3] bg-gradient-to-b from-[#fff2e2] via-[#fff7ed] to-[#ffffff] py-12 sm:py-16 lg:py-20 dark:border-border-subtle dark:from-[#0b0b0b] dark:via-[#050505] dark:to-black">
        <Container>
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Disclosures & Billing' }]} />
          <div className="mt-6 max-w-3xl animate-[fade-in_0.48s_cubic-bezier(0.22,1,0.36,1)_both]">
            <h1 className="text-3xl font-semibold text-ink-primary sm:text-4xl lg:text-5xl leading-[1.1]">
              {pageText.pageTitle[language]}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {pageText.pageDesc[language]}
            </p>
          </div>
        </Container>
      </section>

      <Section spacing="default">
      <Container className="space-y-10">
        {/* Visual Hospital Overview Banner */}
        <Reveal direction="up">
          <Card padding="none" className="overflow-hidden">
            <div className="grid items-center lg:grid-cols-12">
              <div className="h-56 overflow-hidden lg:col-span-5 lg:h-full">
                <SmartImage
                  asset={mediaAssets.campusExterior}
                  fallbackLabel={hospitalConfig.name}
                  className="h-full"
                />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-7">
                <h2 className="text-xl font-semibold text-ink-primary sm:text-2xl">
                  {hospitalConfig.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {compliance.rateCardSummary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <ButtonLink to="/rates" variant="primary" size="sm">
                    Official Rate Card (MR / HI / EN)
                  </ButtonLink>
                  <ButtonLink to="/departments#departments-grid" variant="outline" size="sm">
                    Department Fee Schedules
                  </ButtonLink>
                  <ButtonLink to="/patient-information#patient-rights" variant="outline" size="sm">
                    11 Patient Rights
                  </ButtonLink>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>

        {/* Quick Overview Summary */}
        <div className="grid gap-6 md:grid-cols-3 print:hidden">
          <Reveal delayMs={0} direction="up" className="flex">
            <Card className="flex-1">
              <Building2 className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              <h2 className="mt-4 text-base font-semibold text-ink-primary">Registration Details</h2>
              <dl className="mt-3 space-y-2 text-sm text-ink-secondary">
                <div>
                  <dt className="text-xs text-ink-muted">Authority</dt>
                  <dd className="font-medium text-ink-primary">
                    {compliance.registrationAuthority}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-ink-muted">Registration No.</dt>
                  <dd className="font-medium text-ink-primary tabular-nums">
                    {compliance.registrationNumber}
                  </dd>
                </div>
              </dl>
            </Card>
          </Reveal>

          <Reveal delayMs={80} direction="up" className="flex">
            <Card className="flex-1">
              <ShieldCheck className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              <h2 className="mt-4 text-base font-semibold text-ink-primary">Scope & Capacity</h2>
              <p className="mt-3 text-sm font-medium text-ink-primary">
                {compliance.bedCapacityLabel}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                {compliance.actReference}
              </p>
            </Card>
          </Reveal>

          <Reveal delayMs={160} direction="up" className="flex">
            <Card className="flex-1">
              <FileCheck2 className="h-5 w-5 text-brand-accent" aria-hidden="true" />
              <h2 className="mt-4 text-base font-semibold text-ink-primary">
                Treatments, Surgeries & Journey
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Explore treatment guides, 5 surgery categories, OT safety, and admission/discharge
                steps.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <ButtonLink to="/treatments" variant="outline" size="sm">
                  Treatments
                </ButtonLink>
                <ButtonLink to="/surgeries" variant="outline" size="sm">
                  Surgeries
                </ButtonLink>
                <ButtonLink to="/admission-discharge" variant="outline" size="sm">
                  Admission
                </ButtonLink>
              </div>
            </Card>
          </Reveal>
        </div>

        {/* Part 10: Billing Transparency & Patient Billing Rights */}
        <Reveal direction="up">
          <Card id="billing-transparency" padding="lg" className="scroll-mt-24">
          <h2 className="text-xl font-semibold text-ink-primary">
            {pageText.btHeading[language]}
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">{pageText.btDesc[language]}</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {billingTransparencyItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-border-subtle bg-surface-muted/40 p-4"
              >
                <h3 className="text-sm font-semibold text-ink-primary">{item.title[language]}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {item.description[language]}
                </p>
              </div>
            ))}
          </div>
          </Card>
        </Reveal>

        {/* Part 11: 10 Treatment Cost, Surgery & Billing FAQs */}
        <Reveal direction="up">
          <Card id="billing-faqs" padding="lg" className="scroll-mt-24">
          <h2 className="text-xl font-semibold text-ink-primary">
            {pageText.faqHeading[language]}
          </h2>
          <p className="mt-1 text-sm text-ink-secondary">{pageText.faqDesc[language]}</p>

          <div className="mt-6 space-y-2.5">
            {billingSurgeryFaqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-xl border border-border-subtle bg-surface-muted/30"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-surface-muted cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-ink-primary">
                      {faq.question[language]}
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
                    <div className="border-t border-border-subtle bg-surface px-4 py-3.5 text-sm leading-relaxed text-ink-secondary">
                      {faq.answer[language]}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
          </Card>
        </Reveal>

        {/* Part 1 & 14: Applicable Maharashtra Legal & Regulatory Framework */}
        <Reveal direction="up">
          <Card id="legal-framework" padding="lg" className="scroll-mt-24">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
              <Scale className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-ink-primary">
                {pageText.legalHeading[language]}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                {pageText.legalDesc[language]}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {maharashtraLegalInstruments.map((law) => (
              <div
                key={law.id}
                className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-muted/40 p-5"
              >
                <div>
                  <Badge
                    variant={
                      law.status === 'active'
                        ? 'brand'
                        : law.status === 'passed-awaiting-notification'
                          ? 'gold'
                          : 'neutral'
                    }
                    className="text-[0.68rem]"
                  >
                    {law.statusLabel[language]}
                  </Badge>
                  <h3 className="mt-3 text-base font-semibold text-ink-primary">
                    {law.title[language]}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-brand-primary">
                    {law.authority[language]}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">{law.notificationDate[language]}</p>
                  <p className="mt-3 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {law.summary[language]}
                  </p>
                </div>

                <div className="mt-4 border-t border-border-subtle pt-3 text-[0.72rem] text-ink-muted">
                  <p className="font-medium text-ink-secondary">{law.applicability[language]}</p>
                  <p className="mt-1">Source: {law.sourceReference}</p>
                </div>
              </div>
            ))}
          </div>
          </Card>
        </Reveal>

        {/* Part 5 (Maharashtra Rules): Hospital Registration & Statutory Certificates */}
        <Reveal direction="up">
          <Card id="certificates" padding="lg" className="scroll-mt-24">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-ink-primary">
                {pageText.certHeading[language]}
              </h2>
              <p className="mt-1 max-w-3xl text-sm text-ink-secondary">
                {pageText.certDesc[language]}
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border-subtle text-xs tracking-wide text-ink-muted uppercase">
                  <th className="py-3 pr-4 font-semibold">Certificate Name</th>
                  <th className="py-3 pr-4 font-semibold">Certificate No.</th>
                  <th className="py-3 pr-4 font-semibold">Issuing Authority</th>
                  <th className="py-3 pr-4 font-semibold">Validity Date</th>
                  <th className="py-3 text-right font-semibold">Public Display Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {hospitalCertificatesList.map((cert) => (
                  <tr key={cert.id} className="align-top">
                    <td className="py-3.5 pr-4">
                      <p className="font-medium text-ink-primary">
                        {cert.certificateName[language]}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {cert.applicabilityNote[language]}
                      </p>
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-ink-secondary tabular-nums">
                      {cert.certificateNumber}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-ink-secondary">
                      {cert.issuingAuthority[language]}
                    </td>
                    <td className="py-3.5 pr-4 text-xs text-ink-muted">{cert.validityDate}</td>
                    <td className="py-3.5 text-right">
                      <Badge
                        variant={
                          cert.publicDisplayApproved
                            ? 'brand'
                            : cert.verificationStatus === 'Conditional — If Service Offered'
                              ? 'neutral'
                              : 'gold'
                        }
                        className="text-[0.68rem]"
                      >
                        {cert.publicDisplayApproved
                          ? 'Verified Document'
                          : cert.verificationStatus}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          </Card>
        </Reveal>

        {/* Cross-link to Patient Rights & Admission Workflow */}
        <Reveal direction="scale">
          <Card className="border-brand-primary/20 bg-brand-tint/45 print:hidden">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-ink-primary">
                {pageText.rightsCalloutTitle[language]}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-ink-secondary">
                {pageText.rightsCalloutDesc[language]}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <ButtonLink to="/patient-information#patient-rights" size="md">
                <span>{pageText.rightsCalloutBtn[language]}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink to="/admission-discharge" variant="outline" size="md">
                <span>Admission & Insurance</span>
              </ButtonLink>
            </div>
          </div>
          </Card>
        </Reveal>

        {/* Privacy & Grievance Officer (Lower Light Green Band) */}
        <Reveal direction="up" delayMs={60}>
          <Card
            id="privacy"
            padding="lg"
            className="scroll-mt-24 border-[#bfe5cd] bg-gradient-to-b from-[#f3fbf6] to-[#e9f7ee] dark:border-border-subtle dark:from-[#0c0c0c] dark:to-black"
          >
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-tint text-brand-accent">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 className="text-xl font-semibold text-ink-primary">
                {pageText.privacyHeading[language]}
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                {pageText.privacyDesc[language]}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {privacyPolicySections.map((section) => (
              <div
                key={section.id}
                className="rounded-2xl border border-border-subtle bg-white/85 p-5 dark:bg-surface-muted/40"
              >
                <h3 className="text-sm font-semibold text-ink-primary">
                  {section.title[language]}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {section.body[language]}
                </p>
              </div>
            ))}
          </div>
          </Card>
        </Reveal>

        <Reveal direction="scale">
          <Card
            id="grievance"
            padding="lg"
            className="scroll-mt-24 border-[#9fd9b6] bg-gradient-to-br from-[#e7f7ed] via-[#dcf3e5] to-[#d0eedb] dark:border-border-subtle dark:from-[#0d0d0d] dark:to-black"
          >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-ink-primary">
                {compliance.grievanceOfficer.designation}
              </h2>
              <p className="mt-1 text-sm text-ink-secondary">
                {compliance.grievanceOfficer.name}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 text-sm sm:items-end">
              <a
                href={toTelHref(compliance.grievanceOfficer.phone)}
                className="inline-flex items-center gap-2 font-medium text-ink-primary tabular-nums hover:text-brand-primary"
              >
                <PhoneCall className="h-4 w-4 text-brand-accent" aria-hidden="true" />
                <span>{compliance.grievanceOfficer.phone}</span>
              </a>
              <a
                href={toMailHref(compliance.grievanceOfficer.email)}
                className="text-brand-primary hover:underline"
              >
                {compliance.grievanceOfficer.email}
              </a>
              <ButtonLink to="/contact#grievance" variant="outline" size="sm" className="mt-1">
                <span>Complaint Process & Guidelines</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
          </Card>
        </Reveal>
      </Container>
      </Section>
    </>
  )
}
