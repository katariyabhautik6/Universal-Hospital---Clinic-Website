import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  FlaskConical,
  Languages,
  MessageCircle,
  Printer,
  Scale,
  Search,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '@/components/common/Reveal'
import { ScrollParallax } from '@/components/common/ScrollMotion'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { Button, ButtonLink } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Container } from '@/components/ui/Section'
import { Section } from '@/components/ui/Section'
import { hospitalDepartments } from '@/config/departments.config'
import {
  departmentTariffsMap,
  type DepartmentFeeHead,
} from '@/config/departmentTariffs.config'
import { hospitalConfig } from '@/config/hospital.config'
import { mediaAssets } from '@/config/media.config'
import { deptTranslations } from '@/config/translations.config'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import type { GuidelineLanguage, LocalizedText } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'
import { toWhatsAppHref } from '@/utilities/storage'

type RateCategory = 'all' | 'opd' | 'lab' | 'imaging' | 'ward' | 'procedures'

interface UnifiedRateRow {
  id: string
  category: Exclude<RateCategory, 'all'>
  departmentSlug?: string
  departmentLabel: LocalizedText
  serviceName: LocalizedText
  unitLabel: LocalizedText
  whatsIncluded: LocalizedText
  indicativePriceInr: number
}

const roomAndCoreLabRates: UnifiedRateRow[] = [
  {
    id: 'core-cbc',
    category: 'lab',
    departmentSlug: 'radiology-diagnostics',
    departmentLabel: { en: 'Pathology Lab', mr: 'पॅथॉलॉजी लॅब', hi: 'पैथोलॉजी लैब' },
    serviceName: {
      en: 'Complete Blood Count (CBC)',
      mr: 'रक्त तपासणी (CBC)',
      hi: 'कम्प्लीट ब्लड काउंट (CBC)',
    },
    unitLabel: { en: 'Per Test', mr: 'प्रति चाचणी', hi: 'प्रति जांच' },
    whatsIncluded: {
      en: 'Sample draw & digital lab report',
      mr: 'रक्त नमुना व डिजिटल अहवाल',
      hi: 'ब्लड सैंपल और डिजिटल रिपोर्ट',
    },
    indicativePriceInr: 450,
  },
  {
    id: 'core-ward',
    category: 'ward',
    departmentSlug: 'general-medicine',
    departmentLabel: { en: 'Inpatient Ward', mr: 'इनपेशंट वॉर्ड', hi: 'इनपेशेंट वार्ड' },
    serviceName: {
      en: 'General Ward Bed (Per Day)',
      mr: 'सामान्य वॉर्ड बेड (प्रति दिन)',
      hi: 'जनरल वार्ड बेड (प्रतिदिन)',
    },
    unitLabel: { en: 'Per 24 Hours', mr: 'प्रति २४ तास', hi: 'प्रति 24 घंटे' },
    whatsIncluded: {
      en: 'Bed, linen & routine nursing care',
      mr: 'बेड, स्वच्छ चादरी व नर्सिंग सेवा',
      hi: 'बेड, लिनन और सामान्य नर्सिंग देखभाल',
    },
    indicativePriceInr: 2500,
  },
  {
    id: 'core-semi',
    category: 'ward',
    departmentSlug: 'general-medicine',
    departmentLabel: { en: 'Inpatient Room', mr: 'रुग्ण कक्ष', hi: 'रोगी कक्ष' },
    serviceName: {
      en: 'Semi-Private Room (Per Day)',
      mr: 'सेमी-प्रायव्हेट खोली (प्रति दिन)',
      hi: 'सेमी-प्राइवेट कक्ष (प्रतिदिन)',
    },
    unitLabel: { en: 'Per 24 Hours', mr: 'प्रति २४ तास', hi: 'प्रति 24 घंटे' },
    whatsIncluded: {
      en: 'Twin-sharing room & nursing support',
      mr: 'ट्विन-शेअरिंग खोली व नर्सिंग सेवा',
      hi: 'शेयरिंग कक्ष व नर्सिंग सहायता',
    },
    indicativePriceInr: 3500,
  },
  {
    id: 'core-priv',
    category: 'ward',
    departmentSlug: 'general-medicine',
    departmentLabel: { en: 'Private Room', mr: 'प्रायव्हेट खोली', hi: 'प्राइवेट कक्ष' },
    serviceName: {
      en: 'Single Private Room (Per Day)',
      mr: 'स्वतंत्र प्रायव्हेट खोली (प्रति दिन)',
      hi: 'सिंगल प्राइवेट रूम (प्रतिदिन)',
    },
    unitLabel: { en: 'Per 24 Hours', mr: 'प्रति २४ तास', hi: 'प्रति 24 घंटे' },
    whatsIncluded: {
      en: 'Private room, attached bath & attendant chair',
      mr: 'स्वतंत्र खोली व एका नातेवाईकाची सोय',
      hi: 'निजी कमरा और एक परिजन की व्यवस्था',
    },
    indicativePriceInr: 4800,
  },
]

function inferCategory(slug: string, fee: DepartmentFeeHead): Exclude<RateCategory, 'all'> {
  const id = fee.id.toLowerCase()
  const title = fee.serviceName.en.toLowerCase()
  if (id.includes('icu') || title.includes('bed') || title.includes('ward') || title.includes('hdu')) {
    return 'ward'
  }
  if (
    slug === 'radiology-diagnostics' ||
    title.includes('ecg') ||
    title.includes('echo') ||
    title.includes('x-ray') ||
    title.includes('mri') ||
    title.includes('ultrasound') ||
    title.includes('spirometry')
  ) {
    return 'imaging'
  }
  if (
    title.includes('panel') ||
    title.includes('lab') ||
    title.includes('kft') ||
    title.includes('lft') ||
    title.includes('blood')
  ) {
    return 'lab'
  }
  if (
    title.includes('endoscopy') ||
    title.includes('cast') ||
    title.includes('scaling') ||
    title.includes('filling') ||
    title.includes('dialysis') ||
    title.includes('suturing') ||
    title.includes('session') ||
    title.includes('extraction')
  ) {
    return 'procedures'
  }
  return 'opd'
}

const categoryTabs: { id: RateCategory; label: LocalizedText }[] = [
  { id: 'all', label: { en: 'All Rates', mr: 'सर्व दर', hi: 'सभी दरें' } },
  { id: 'opd', label: { en: 'OPD Consultations', mr: 'OPD तपासणी', hi: 'ओपीडी परामर्श' } },
  { id: 'lab', label: { en: 'Lab & Pathology', mr: 'प्रयोगशाळा चाचण्या', hi: 'लैब एवं पैथोलॉजी' } },
  { id: 'imaging', label: { en: 'X-Ray, ECG & MRI', mr: 'एक्स-रे, ECG व स्कॅन', hi: 'एक्स-रे, ECG व स्कैन' } },
  { id: 'ward', label: { en: 'Wards, Rooms & ICU', mr: 'वॉर्ड, खोली व ICU', hi: 'वार्ड, रूम व ICU' } },
  { id: 'procedures', label: { en: 'Procedures & Rehab', mr: 'प्रक्रिया व थेरपी', hi: 'प्रक्रिया व थेरेपी' } },
]

const languageButtons: { id: GuidelineLanguage; label: string; badge: string }[] = [
  { id: 'mr', label: 'मराठी', badge: '01/03' },
  { id: 'hi', label: 'हिंदी', badge: '02/03' },
  { id: 'en', label: 'English', badge: '03/03' },
]

const copy: Record<
  | 'heroTitle'
  | 'heroSub'
  | 'heroDesc'
  | 'rateCardTitle'
  | 'rateCardNote'
  | 'searchPlaceholder'
  | 'printBtn'
  | 'whatsappBtn'
  | 'lawHeading'
  | 'lawSub'
  | 'noHiddenTitle'
  | 'noHiddenDesc',
  LocalizedText
> = {
  heroTitle: {
    en: 'Official Hospital Rate Card',
    mr: 'अधिकृत रुग्णालय दरपत्रक (Official Rate Card)',
    hi: 'आधिकारिक अस्पताल दर सूची (Official Rate Card)',
  },
  heroSub: {
    en: 'Itemized Trilingual Tariff Schedule · मराठी · हिंदी · English',
    mr: 'तपशीलवार त्रिभाषिक दरपत्रक · मराठी · हिंदी · English',
    hi: 'विस्तृत त्रिभाषी दर सूची · मराठी · हिंदी · English',
  },
  heroDesc: {
    en: 'Clear, mobile-friendly digital tariff display with zero blurry PDFs—structured in alignment with Maharashtra clinical transparency standards.',
    mr: 'अस्पष्ट PDF ऐवजी स्पष्ट, मोबाइलवर सहज दिसणारे मराठी, हिंदी आणि इंग्रजी भाषेतील अधिकृत दरपत्रक.',
    hi: 'धुंधले PDF के बजाय स्पष्ट, मोबाइल-फ्रेंडली डिजिटल दर सूची—मराठी, हिंदी और अंग्रेजी में उपलब्ध।',
  },
  rateCardTitle: {
    en: 'Itemized Service & Consultation Rates',
    mr: 'तपशीलवार तपासणी व सेवा दरपत्रक',
    hi: 'मदवार जांच एवं परामर्श दर सूची',
  },
  rateCardNote: {
    en: 'Editable sample indicative rates shown below. Replace figures with hospital-approved fees before public launch.',
    mr: 'खाली नमुना अंदाजित दर दाखवले आहेत. प्रत्यक्ष वापरापूर्वी रुग्णालयाने मंजूर केलेले दर अद्यतनित करा.',
    hi: 'नीचे संपादन योग्य सैंपल अनुमानित दरें दी गई हैं। लाइव करने से पहले अस्पताल-अनुमोदित दरें अपडेट करें।',
  },
  searchPlaceholder: {
    en: 'Search service, ECG, CBC, X-Ray, OPD, Ward...',
    mr: 'सेवा, ECG, रक्त चाचणी, एक्स-रे किंवा वॉर्ड शोधा...',
    hi: 'सेवा, ECG, CBC, एक्स-रे, ओपीडी या वार्ड खोजें...',
  },
  printBtn: {
    en: 'Print Rate Card',
    mr: 'दरपत्रक प्रिंट करा',
    hi: 'दर सूची प्रिंट करें',
  },
  whatsappBtn: {
    en: 'Book via WhatsApp',
    mr: 'WhatsApp वर अपॉइंटमेंट घ्या',
    hi: 'WhatsApp पर बुकिंग करें',
  },
  lawHeading: {
    en: 'Maharashtra Regulatory Transparency Framework (1949 Act → 2026 Bill)',
    mr: 'महाराष्ट्र नियामक पारदर्शकता कायदा (१९४९ अधिनियम → २०२६ विधेयक)',
    hi: 'महाराष्ट्र विनियामक पारदर्शिता ढांचा (1949 अधिनियम → 2026 विधेयक)',
  },
  lawSub: {
    en: 'Passed by Maharashtra Legislature (Dec 2026) to modernize the 1949 Nursing Homes Act once State Gazette commencement rules are notified.',
    mr: '१९४९ च्या कायद्याचे आधुनिकीकरण करण्यासाठी डिसेंबर २०२६ मध्ये विधिमंडळात मंजूर विधेयक (राजपत्र अंमलबजावणी अधिसूचना प्रलंबित).',
    hi: '1949 के अधिनियम को आधुनिक बनाने हेतु दिसंबर 2026 में पारित विधेयक (राजपत्र अधिसूचना प्रतीक्षित)।',
  },
  noHiddenTitle: {
    en: 'No Hidden Bills · Bill Penalty Provisions (Pending Notification)',
    mr: 'कोणतेही छुपे शुल्क नाही · विधेयकातील दंड तरतुदी',
    hi: 'कोई छिपा शुल्क नहीं · विधेयक दंड प्रावधान (अधिसूचना प्रतीक्षित)',
  },
  noHiddenDesc: {
    en: 'Under the passed Clinical Establishments Bill, 2026 framework (enforceable once Gazette-notified), charging above displayed tariffs invites fines up to ₹5,000 for clinics, ₹20,000–₹50,000 for hospitals, and up to ₹1,00,000 for unregistered facilities.',
    mr: '२०२६ च्या विधेयकातील तरतुदींनुसार (राजपत्र अधिसूचनेनंतर लागू): प्रदर्शित दरांपेक्षा जास्त शुल्क आकारल्यास क्लिनिकसाठी ₹५,०००, रुग्णालयांसाठी ₹२०,०००–₹५०,००० आणि नोंदणी नसल्यास ₹१,००,००० पर्यंत दंडाची तरतूद आहे.',
    hi: '2026 के विधेयक ढांचे के अनुसार (राजपत्र अधिसूचना के बाद लागू): प्रदर्शित दरों से अधिक शुल्क लेने पर क्लिनिक पर ₹5,000, अस्पतालों पर ₹20,000–₹50,000 और अपंजीकृत संस्थानों पर ₹1,00,000 तक जुर्माने का प्रावधान है।',
  },
}

const billEstablishments = [
  {
    title: { en: 'Hospitals', mr: 'रुग्णालये', hi: 'अस्पताल' },
    sub: { en: 'Nursing homes & IPD', mr: 'नर्सिंग होम्स व IPD', hi: 'नर्सिंग होम व IPD' },
    icon: Building2,
  },
  {
    title: { en: 'Clinics', mr: 'क्लिनिक्स', hi: 'क्लीनिक' },
    sub: { en: 'Single-doctor & OPD', mr: 'एकल डॉक्टर व OPD', hi: 'सिंगल-डॉक्टर व OPD' },
    icon: Stethoscope,
  },
  {
    title: { en: 'Labs', mr: 'प्रयोगशाळा (Labs)', hi: 'लैब (Labs)' },
    sub: { en: 'Pathology & Imaging', mr: 'पॅथॉलॉजी व इमेजिंग', hi: 'पैथोलॉजी व इमेजिंग' },
    icon: FlaskConical,
  },
  {
    title: { en: 'Maternity & Day-Care', mr: 'प्रसूती व डे-केअर', hi: 'मातृत्व व डे-केयर' },
    sub: { en: 'Day-care & maternity units', mr: 'मॅटर्निटी व डे-केअर केंद्रे', hi: 'डे-केयर व प्रसूति केंद्र' },
    icon: ShieldCheck,
  },
]

export function OfficialRateCardPage() {
  useDocumentTitle(
    'Official Rate Card (मराठी · हिंदी · EN)',
    `Transparent hospital rate card in Marathi, Hindi, and English for consultations, diagnostics, lab tests, and inpatient wards at ${hospitalConfig.name}.`,
  )

  const { language, setLanguage } = useGuidelineLanguage()
  const [selectedCategory, setSelectedCategory] = useState<RateCategory>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const allRateRows = useMemo<UnifiedRateRow[]>(() => {
    const deptRows: UnifiedRateRow[] = []

    for (const dept of hospitalDepartments) {
      const fees = departmentTariffsMap[dept.slug] ?? []
      const deptTr = deptTranslations[dept.slug]
      for (const fee of fees) {
        if (fee.approvedPriceInr === null || fee.approvedPriceInr === 0) continue
        deptRows.push({
          id: fee.id,
          category: inferCategory(dept.slug, fee),
          departmentSlug: dept.slug,
          departmentLabel: deptTr?.name ?? { en: dept.name, mr: dept.name, hi: dept.name },
          serviceName: fee.serviceName,
          unitLabel: fee.unitLabel,
          whatsIncluded: fee.whatsIncluded,
          indicativePriceInr: fee.approvedPriceInr,
        })
      }
    }

    return [...roomAndCoreLabRates, ...deptRows]
  }, [])

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return allRateRows.filter((row) => {
      if (selectedCategory !== 'all' && row.category !== selectedCategory) return false
      if (!q) return true
      return (
        row.serviceName.en.toLowerCase().includes(q) ||
        row.serviceName.mr.toLowerCase().includes(q) ||
        row.serviceName.hi.toLowerCase().includes(q) ||
        row.departmentLabel.en.toLowerCase().includes(q) ||
        row.departmentLabel.mr.toLowerCase().includes(q) ||
        row.departmentLabel.hi.toLowerCase().includes(q)
      )
    })
  }, [allRateRows, selectedCategory, searchQuery])

  const whatsappBookingHref = toWhatsAppHref(
    hospitalConfig.whatsappPhone || hospitalConfig.phone,
    `Hello ${hospitalConfig.name}, I reviewed your Official Rate Card and would like to inquire / book an outpatient consultation.`,
  )

  return (
    <>
      {/* Band 1: Clear Hero */}
      <section className="relative isolate overflow-hidden bg-black">
        <img
          src={mediaAssets.medicalTeamWalk.src}
          alt={mediaAssets.medicalTeamWalk.alt}
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="sync"
          className="absolute inset-0 h-full w-full object-cover object-[50%_45%] opacity-85"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/70 via-[#0f172a]/38 to-transparent"
        />

        <Container className="relative z-10 py-18 sm:py-24">
          <Breadcrumb
            items={[{ label: 'Home', to: '/' }, { label: 'Official Rate Card' }]}
            className="text-white/85 [&_a:hover]:text-white [&_span[aria-current]]:text-white [&_svg]:text-white/70"
          />

          <ScrollParallax offsetPx={28} scaleBoost={0.02}>
            <div className="mt-7 max-w-3xl">
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)] sm:text-5xl leading-[1.08]">
                {copy.heroTitle[language]}
              </h1>
              <p className="mt-3.5 text-lg font-medium text-[#ffd2a0] sm:text-xl">
                {copy.heroSub[language]}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/95 sm:text-base">
                {copy.heroDesc[language]}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
                <a
                  href={whatsappBookingHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#187a45] px-5 text-sm font-semibold text-white shadow-sm transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-[#136337]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.whatsappBtn[language]}</span>
                </a>
                <ButtonLink
                  to="/doctors"
                  variant="outline"
                  size="lg"
                  className="border-white/55 bg-white/15 text-white backdrop-blur-md hover:border-[#ffd2a0] hover:bg-white/25 hover:text-white"
                >
                  <span>Our Doctors</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </ScrollParallax>
        </Container>
      </section>

      {/* Band 2: Official Trilingual Rate Card */}
      <Section tone="kesari" spacing="compact">
        <Container className="space-y-8">
          <Reveal direction="up">
            <Card padding="lg" className="overflow-hidden">
              {/* Header + Dedicated Marathi / Hindi / English Rate Toggle */}
              <div className="flex flex-col gap-5 border-b border-border-subtle pb-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-ink-primary sm:text-3xl">
                    {copy.rateCardTitle[language]}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {copy.rateCardNote[language]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 print:hidden">
                  <div
                    role="group"
                    aria-label="Rate card language selector"
                    className="inline-flex items-center gap-1 rounded-full border border-border-strong bg-surface-muted p-1"
                  >
                    <Languages className="ml-2 h-4 w-4 text-brand-primary" aria-hidden="true" />
                    {languageButtons.map((btn) => {
                      const active = language === btn.id
                      return (
                        <button
                          key={btn.id}
                          type="button"
                          onClick={() => setLanguage(btn.id)}
                          aria-pressed={active}
                          className={cn(
                            'rounded-full px-3.5 py-1.5 text-xs font-semibold transition-[background-color,color,box-shadow] cursor-pointer sm:text-sm',
                            active
                              ? 'bg-brand-primary text-white shadow-xs dark:text-black'
                              : 'text-ink-secondary hover:text-ink-primary',
                          )}
                        >
                          {btn.label}
                        </button>
                      )
                    })}
                  </div>

                  <Button type="button" variant="outline" size="sm" onClick={() => window.print()}>
                    <Printer className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.printBtn[language]}</span>
                  </Button>
                </div>
              </div>

              {/* Search + Category Filters */}
              <div className="mt-5 space-y-3 print:hidden">
                <div className="relative max-w-md">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    name="rateCardSearch"
                    autoComplete="off"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={copy.searchPlaceholder[language]}
                    aria-label={copy.searchPlaceholder[language]}
                    className="min-h-[42px] w-full rounded-xl border border-border-strong bg-surface pr-4 pl-10 text-sm text-ink-primary placeholder:text-ink-muted focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/25 focus-visible:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter rate categories">
                  {categoryTabs.map((tab) => {
                    const active = selectedCategory === tab.id
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setSelectedCategory(tab.id)}
                        aria-pressed={active}
                        className={cn(
                          'rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                          active
                            ? 'border-brand-primary bg-brand-primary text-white dark:text-black'
                            : 'border-border-subtle bg-surface-muted text-ink-secondary hover:border-brand-primary/40',
                        )}
                      >
                        {tab.label[language]}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Clean Responsive Rate Table */}
              <div className="mt-6 overflow-x-auto">
                {filteredRows.length === 0 ? (
                  <p className="rounded-xl border border-dashed border-border-strong bg-surface-muted/40 p-6 text-center text-sm text-ink-muted">
                    No matching tariff items found.
                  </p>
                ) : (
                  <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-border-subtle text-xs tracking-wide text-ink-muted uppercase">
                        <th className="py-3 pr-4 font-semibold">Service</th>
                        <th className="py-3 pr-4 font-semibold">Department</th>
                        <th className="py-3 pr-4 font-semibold">Basis / Inclusions</th>
                        <th className="py-3 text-right font-semibold">Indicative Fee</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-subtle">
                      {filteredRows.map((row) => (
                        <tr key={row.id} className="align-top transition-colors hover:bg-surface-muted/35">
                          <td className="py-3.5 pr-4 font-medium text-ink-primary">
                            {row.serviceName[language]}
                          </td>
                          <td className="py-3.5 pr-4 text-xs">
                            {row.departmentSlug ? (
                              <Link
                                to={`/departments/${row.departmentSlug}`}
                                className="font-medium text-brand-primary hover:underline"
                              >
                                {row.departmentLabel[language]}
                              </Link>
                            ) : (
                              <span className="text-ink-secondary">{row.departmentLabel[language]}</span>
                            )}
                          </td>
                          <td className="py-3.5 pr-4 text-xs text-ink-secondary">
                            <span className="font-medium text-ink-primary">{row.unitLabel[language]}</span>
                            {' · '}
                            {row.whatsIncluded[language]}
                          </td>
                          <td className="py-3.5 text-right text-sm font-bold text-[#157a42] dark:text-[#6ee5a3] tabular-nums">
                            ₹{row.indicativePriceInr.toLocaleString('en-IN')}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </Card>
          </Reveal>
        </Container>
      </Section>

      {/* Band 3: Pure White — 1949 -> 2026 Regulatory Scope & No Hidden Bills */}
      <Section tone="default">
        <Container className="space-y-8">
          <Reveal direction="up">
            <Card padding="lg">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-primary">
                  <Scale className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold text-ink-primary sm:text-2xl">
                    {copy.lawHeading[language]}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {copy.lawSub[language]}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {billEstablishments.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.title.en}
                      className="rounded-2xl border border-border-subtle bg-surface-muted/45 p-4"
                    >
                      <Icon className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                      <h3 className="mt-2.5 text-sm font-semibold text-ink-primary">
                        {item.title[language]}
                      </h3>
                      <p className="mt-0.5 text-xs text-ink-secondary">{item.sub[language]}</p>
                    </div>
                  )
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-border-subtle bg-surface-muted/30 px-4 py-3 text-xs text-ink-secondary">
                <span className="inline-flex items-center gap-1.5 font-semibold text-ink-primary">
                  <CheckCircle2 className="h-4 w-4 text-[#187a45]" aria-hidden="true" />
                  <span>Allopathy · Ayurveda · Homeopathy · Unani</span>
                </span>
                <span>·</span>
                <span>Itemized Rates Required (Website + Reception)</span>
              </div>
            </Card>
          </Reveal>

          <Reveal direction="scale">
            <Card className="border-[#f2b579] bg-gradient-to-br from-[#fff5ea] to-[#ffffff] dark:border-border-strong dark:from-[#0f0f0f] dark:to-black">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <h2 className="text-lg font-semibold text-ink-primary sm:text-xl">
                    {copy.noHiddenTitle[language]}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                    {copy.noHiddenDesc[language]}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-3 print:hidden">
                  <a
                    href={whatsappBookingHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#187a45] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#136337]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.whatsappBtn[language]}</span>
                  </a>
                  <ButtonLink to="/compliance" variant="outline" size="md">
                    <span>Full Disclosures & Certificates</span>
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
