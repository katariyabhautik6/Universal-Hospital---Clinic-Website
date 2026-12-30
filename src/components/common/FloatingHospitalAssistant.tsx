import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import {
  ArrowRight,
  ChevronLeft,
  Maximize2,
  Minimize2,
  PhoneCall,
  RotateCcw,
  Send,
  X,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { BrandMark } from '@/assets/icons/BrandMark'
import { hospitalDepartments } from '@/config/departments.config'
import { hospitalDoctors } from '@/config/doctors.config'
import { hospitalConfig } from '@/config/hospital.config'
import { deptTranslations, footerUiCopy } from '@/config/translations.config'
import { useGuidelineLanguage } from '@/hooks/useGuidelineLanguage'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import type { GuidelineLanguage, LocalizedText } from '@/types/hospital.types'
import { cn } from '@/utilities/storage'
import { toTelHref, toWhatsAppHref } from '@/utilities/storage'

interface ChatQuickReply {
  id: string
  label: string
  action?: 'lang' | 'route' | 'topic' | 'tel'
  value: string
}

interface ChatMessage {
  id: string
  sender: 'bot' | 'user'
  text: string
  quickReplies?: ChatQuickReply[]
  cta?: {
    label: string
    to?: string
    href?: string
  }
}

const assistantCopy = {
  headerName: { en: 'Care Assistant', mr: 'केअर सहाय्यक', hi: 'केयर सहायक' },
  status: { en: 'Online · Multilingual Help', mr: 'ऑनलाइन · बहुभाषिक मदत', hi: 'ऑनलाइन · बहुभाषी सहायता' },
  placeholder: { en: 'Send a message…', mr: 'संदेश लिहा…', hi: 'संदेश लिखें…' },
  welcome: {
    en: `Hello! I'm the ${hospitalConfig.shortName} Assistant.\nKindly select your preferred language:`,
    mr: `नमस्कार! मी ${hospitalConfig.shortName} सहाय्यक आहे.\nकृपया तुमची भाषा निवडा:`,
    hi: `नमस्ते! मैं ${hospitalConfig.shortName} सहायक हूँ।\nकृपया अपनी पसंदीदा भाषा चुनें:`,
  },
  afterLang: {
    en: 'Thank you! We will gladly assist you.\nPlease type your name or question, or pick an option below:',
    mr: 'धन्यवाद! नक्कीच तुम्हाला संपूर्ण माहिती दिली जाईल.\nकृपया तुमचे नाव/प्रश्न लिहा किंवा खालील पर्याय निवडा:',
    hi: 'नमस्ते! निश्चित रूप से आपको पूरी जानकारी दी जाएगी।\nकृपया अपना नाम या प्रश्न लिखें, या नीचे दिए विकल्प चुनें:',
  },
  phoneTooltip: {
    en: 'Open Hospital Chat & Helpline',
    mr: 'रुग्णालय चॅट आणि हेल्पलाइन उघडा',
    hi: 'अस्पताल चैट और हेल्पलाइन खोलें',
  },
} as const

function buildInitialMessages(lang: GuidelineLanguage): ChatMessage[] {
  return [
    {
      id: 'welcome-msg',
      sender: 'bot',
      text: assistantCopy.welcome[lang],
      quickReplies: [
        { id: 'lang-en', label: 'English', action: 'lang', value: 'en' },
        { id: 'lang-mr', label: 'मराठी', action: 'lang', value: 'mr' },
        { id: 'lang-hi', label: 'हिंदी', action: 'lang', value: 'hi' },
      ],
    },
  ]
}

function buildTopicMenuReplies(lang: GuidelineLanguage): ChatQuickReply[] {
  return [
    {
      id: 'topic-appointment',
      label: { en: 'Book Appointment', mr: 'अपॉइंटमेंट बुक करा', hi: 'अपॉइंटमेंट बुक करें' }[lang],
      action: 'topic',
      value: 'appointment',
    },
    {
      id: 'topic-whatsapp',
      label: { en: 'Book on WhatsApp', mr: 'WhatsApp वर बुक करा', hi: 'WhatsApp पर बुक करें' }[lang],
      action: 'topic',
      value: 'whatsapp',
    },
    {
      id: 'topic-rates',
      label: { en: 'Official Rate Card', mr: 'अधिकृत दर पत्रक', hi: 'आधिकारिक दर सूची' }[lang],
      action: 'topic',
      value: 'rates',
    },
    {
      id: 'topic-departments',
      label: { en: '18 Departments', mr: '१८ विभाग पहा', hi: '18 विभाग देखें' }[lang],
      action: 'topic',
      value: 'departments',
    },
    {
      id: 'topic-doctors',
      label: { en: 'Find a Doctor', mr: 'डॉक्टर शोधा', hi: 'डॉक्टर खोजें' }[lang],
      action: 'topic',
      value: 'doctors',
    },
    {
      id: 'topic-timings',
      label: { en: 'OPD Timings & Address', mr: 'वेळ व पत्ता', hi: 'समय और पता' }[lang],
      action: 'topic',
      value: 'timings',
    },
    {
      id: 'topic-emergency',
      label: { en: '24/7 Emergency', mr: '२४ तास आपत्कालीन', hi: '24/7 आपातकालीन' }[lang],
      action: 'topic',
      value: 'emergency',
    },
  ]
}

function getTopicResponse(topic: string, lang: GuidelineLanguage): Omit<ChatMessage, 'id' | 'sender'> {
  const menu = buildTopicMenuReplies(lang)

  switch (topic) {
    case 'appointment':
      return {
        text: {
          en: 'You can submit an online OPD booking request by choosing any of our 18 departments, a doctor, and a preferred time slot.',
          mr: 'तुम्ही आमच्या १८ विभागांपैकी कोणताही विभाग, डॉक्टर आणि वेळ निवडून ऑनलाइन अपॉइंटमेंट विनंती नोंदवू शकता.',
          hi: 'आप हमारे 18 विभागों में से कोई भी विभाग, डॉक्टर और उपलब्ध समय चुनकर ऑनलाइन अपॉइंटमेंट अनुरोध दर्ज कर सकते हैं।',
        }[lang],
        cta: {
          label: { en: 'Open Appointment Booking', mr: 'अपॉइंटमेंट पृष्ठ उघडा', hi: 'अपॉइंटमेंट पेज खोलें' }[lang],
          to: '/appointments',
        },
        quickReplies: menu,
      }
    case 'whatsapp':
      return {
        text: {
          en: 'Connect directly with our Patient Desk on WhatsApp for quick OPD booking requests or Official Rate Card enquiries.',
          mr: 'त्वरित ओपीडी अपॉइंटमेंट किंवा अधिकृत दर पत्रक माहितीसाठी आमच्या WhatsApp मदत डेस्कशी थेट संपर्क साधा.',
          hi: 'त्वरित ओपीडी अपॉइंटमेंट या आधिकारिक दर सूची की जानकारी के लिए हमारे WhatsApp हेल्प डेस्क से सीधे जुड़ें।',
        }[lang],
        cta: {
          label: { en: 'Chat on WhatsApp', mr: 'WhatsApp वर चॅट करा', hi: 'WhatsApp पर चैट करें' }[lang],
          href: toWhatsAppHref(
            hospitalConfig.whatsappPhone || hospitalConfig.phone,
            `Hello ${hospitalConfig.name}, I would like to book an OPD appointment / check treatment rates.`,
          ),
        },
        quickReplies: menu,
      }
    case 'rates':
      return {
        text: {
          en: 'View transparent hospital-approved rates (OPD Consult ₹500, CBC ₹450, Digital X-Ray ₹600, General Ward ₹2,500/day) in मराठी, हिंदी & English — zero hidden charges.',
          mr: 'ओपीडी सल्लामसलत, सीबीसी, डिजिटल एक्स-रे व वॉर्डचे पारदर्शक अधिकृत दर मराठी, हिंदी व इंग्रजीमध्ये पहा — कोणतेही छुपे शुल्क नाही.',
          hi: 'ओपीडी परामर्श, सीबीसी, डिजिटल एक्स-रे और जनरल वार्ड की पारदर्शी आधिकारिक दरें मराठी, हिंदी और अंग्रेजी में देखें — बिना किसी छिपे शुल्क के।',
        }[lang],
        cta: {
          label: { en: 'Open Official Rate Card', mr: 'अधिकृत दर पत्रक पहा', hi: 'आधिकारिक दर सूची देखें' }[lang],
          to: '/rates',
        },
        quickReplies: menu,
      }
    case 'departments':
      return {
        text: {
          en: 'We offer 18 multispeciality departments including Cardiology, Orthopedics, Neurology, Oncology, Nephrology, Pulmonology, Eye Care, ICU, and Diagnostics.',
          mr: 'आमच्याकडे हृदयरोग, अस्थिरोग, मेंदू व चेतासंस्था, कर्करोग, मूत्रपिंड, श्वसनविकार, नेत्रचिकित्सा व आयसीयू असे १८ विभाग उपलब्ध आहेत.',
          hi: 'हमारे पास हृदय रोग, हड्डी रोग, न्यूरोलॉजी, कैंसर, किडनी, श्वसन, नेत्र रोग, आईसीयू और डायग्नोस्टिक्स सहित 18 मल्टीस्पेशलिटी विभाग हैं।',
        }[lang],
        cta: {
          label: { en: 'Explore All 18 Departments', mr: 'सर्व १८ विभाग पहा', hi: 'सभी 18 विभाग देखें' }[lang],
          to: '/departments',
        },
        quickReplies: menu,
      }
    case 'doctors':
      return {
        text: {
          en: 'Browse our experienced specialists, view qualifications and OPD timings, or search directly by specialty.',
          mr: 'आमच्या अनुभवी तज्ज्ञ डॉक्टरांची माहिती, शैक्षणिक पात्रता आणि ओपीडी वेळापत्रक पहा.',
          hi: 'हमारे अनुभवी विशेषज्ञ डॉक्टरों की प्रोफ़ाइल, योग्यता और ओपीडी समय देखें।',
        }[lang],
        cta: {
          label: { en: 'View Our Doctors', mr: 'सर्व डॉक्टर पहा', hi: 'सभी डॉक्टर देखें' }[lang],
          to: '/doctors',
        },
        quickReplies: menu,
      }
    case 'timings':
      return {
        text: {
          en: `Outpatient Hours: ${footerUiCopy.hours.en}\nReception: ${hospitalConfig.phone}\nLocation: ${hospitalConfig.address.street}, ${hospitalConfig.address.city}, ${hospitalConfig.address.state}`,
          mr: `ओपीडी वेळ: ${footerUiCopy.hours.mr}\nस्वागत कक्ष: ${hospitalConfig.phone}\nपत्ता: ${hospitalConfig.address.street}, ${hospitalConfig.address.city}`,
          hi: `ओपीडी समय: ${footerUiCopy.hours.hi}\nरिसेप्शन: ${hospitalConfig.phone}\nपता: ${hospitalConfig.address.street}, ${hospitalConfig.address.city}`,
        }[lang],
        cta: {
          label: { en: 'View Map & Contact Page', mr: 'नकाशा आणि संपर्क पहा', hi: 'मैप और संपर्क पेज देखें' }[lang],
          to: '/contact#location',
        },
        quickReplies: menu,
      }
    case 'emergency':
      return {
        text: {
          en: `For urgent emergencies, please call ${hospitalConfig.emergencyPhone} immediately or dial 108 (Maharashtra EMS Ambulance).`,
          mr: `तातडीच्या आपत्कालीन परिस्थितीत कृपया ${hospitalConfig.emergencyPhone} वर कॉल करा किंवा १०८ रुग्णवाहिका क्रमांक डायल करा.`,
          hi: `आपातकालीन स्थिति में तुरंत ${hospitalConfig.emergencyPhone} पर कॉल करें या 108 एम्बुलेंस सेवा डायल करें।`,
        }[lang],
        cta: {
          label: { en: `Call ${hospitalConfig.emergencyPhone}`, mr: `कॉल करा ${hospitalConfig.emergencyPhone}`, hi: `कॉल करें ${hospitalConfig.emergencyPhone}` }[lang],
          href: toTelHref(hospitalConfig.emergencyPhone),
        },
        quickReplies: menu,
      }
    default:
      return {
        text: assistantCopy.afterLang[lang],
        quickReplies: menu,
      }
  }
}

function buildSmartReplyForText(rawInput: string, lang: GuidelineLanguage): Omit<ChatMessage, 'id' | 'sender'> {
  const q = rawInput.trim().toLowerCase()

  if (q.includes('hindi') || q.includes('हिंदी') || q.includes('marathi') || q.includes('मराठी')) {
    return {
      text: assistantCopy.welcome[lang],
      quickReplies: [
        { id: 'lang-en', label: 'English', action: 'lang', value: 'en' },
        { id: 'lang-mr', label: 'मराठी', action: 'lang', value: 'mr' },
        { id: 'lang-hi', label: 'हिंदी', action: 'lang', value: 'hi' },
      ],
    }
  }

  // Match department keyword
  const matchedDept = hospitalDepartments.find(
    (d) => q.includes(d.name.toLowerCase()) || q.includes(d.slug.replace('-', ' ')),
  )
  if (matchedDept) {
    const tr = deptTranslations[matchedDept.slug]
    const deptName = tr?.name[lang] ?? matchedDept.name
    const desc = tr?.shortDescription[lang] ?? matchedDept.shortDescription
    return {
      text: `${deptName}: ${desc}`,
      cta: {
        label: {
          en: `Open ${matchedDept.name} Page`,
          mr: `${deptName} पहा`,
          hi: `${deptName} देखें`,
        }[lang],
        to: `/departments/${matchedDept.slug}`,
      },
      quickReplies: buildTopicMenuReplies(lang),
    }
  }

  // Match doctor keyword
  const matchedDoctor = hospitalDoctors.find(
    (doc) =>
      q.includes(doc.name.toLowerCase().replace('dr. ', '')) ||
      q.includes(doc.specialty.toLowerCase()),
  )
  if (matchedDoctor) {
    return {
      text: `${matchedDoctor.name} — ${matchedDoctor.specialty} (${matchedDoctor.credentials}, ${matchedDoctor.experienceLabel}).`,
      cta: {
        label: {
          en: `Book with ${matchedDoctor.name}`,
          mr: `${matchedDoctor.name} अपॉइंटमेंट`,
          hi: `${matchedDoctor.name} अपॉइंटमेंट`,
        }[lang],
        to: `/appointments?doctor=${matchedDoctor.id}`,
      },
      quickReplies: buildTopicMenuReplies(lang),
    }
  }

  if (q.includes('whatsapp') || q.includes('व्हाट्सऐप')) {
    return getTopicResponse('whatsapp', lang)
  }
  if (
    q.includes('rate') ||
    q.includes('price') ||
    q.includes('tariff') ||
    q.includes('charge') ||
    q.includes('fee') ||
    q.includes('cbc') ||
    q.includes('ward') ||
    q.includes('दर') ||
    q.includes('शुल्क')
  ) {
    return getTopicResponse('rates', lang)
  }
  if (q.includes('book') || q.includes('appoint') || q.includes('slot') || q.includes('अपॉइंटमेंट')) {
    return getTopicResponse('appointment', lang)
  }
  if (q.includes('emerg') || q.includes('108') || q.includes('ambulance') || q.includes('आपात')) {
    return getTopicResponse('emergency', lang)
  }
  if (q.includes('time') || q.includes('hour') || q.includes('address') || q.includes('locat') || q.includes('पता') || q.includes('वेळ')) {
    return getTopicResponse('timings', lang)
  }
  if (q.includes('depart') || q.includes('special') || q.includes('cardio') || q.includes('ortho') || q.includes('विभाग')) {
    return getTopicResponse('departments', lang)
  }
  if (q.includes('doc') || q.includes('dr') || q.includes('डॉक्टर')) {
    return getTopicResponse('doctors', lang)
  }

  // Treat short message as visitor name / greeting
  const cleanName = rawInput.trim().slice(0, 32)
  const greetingAck: LocalizedText = {
    en: `Nice to meet you, ${cleanName}! How can I help you at ${hospitalConfig.shortName} today? Choose any option below:`,
    mr: `भेटून आनंद झाला, ${cleanName}! आज आम्ही तुम्हाला कशी मदत करू शकतो? खालील पर्याय निवडा:`,
    hi: `नमस्ते ${cleanName}! आज मैं ${hospitalConfig.shortName} में आपकी किस प्रकार सहायता कर सकता हूँ? नीचे विकल्प चुनें:`,
  }

  return {
    text: greetingAck[lang],
    quickReplies: buildTopicMenuReplies(lang),
  }
}

export interface FloatingHospitalAssistantProps {
  languageWidgetSlot?: React.ReactNode
}

/**
 * Floating bottom-right Hospital Phone icon & working Zydus-inspired multilingual chatbot,
 * paired cleanly beside the compact language pill.
 */
export function FloatingHospitalAssistant({ languageWidgetSlot }: FloatingHospitalAssistantProps) {
  const { language, setLanguage } = useGuidelineLanguage()
  const prefersReducedMotion = usePrefersReducedMotion()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [inputText, setInputText] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>(() => buildInitialMessages(language))
  const scrollEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = useCallback(() => {
    window.setTimeout(() => {
      scrollEndRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      })
    }, 60)
  }, [prefersReducedMotion])

  useEffect(() => {
    if (open) {
      scrollToBottom()
      inputRef.current?.focus()
    }
  }, [open, messages.length, isTyping, scrollToBottom])

  useEffect(() => {
    if (!open) return
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open])

  const pushBotReply = (reply: Omit<ChatMessage, 'id' | 'sender'>) => {
    setIsTyping(true)
    scrollToBottom()
    window.setTimeout(() => {
      setIsTyping(false)
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          sender: 'bot',
          ...reply,
        },
      ])
    }, 360)
  }

  const handleQuickReply = (reply: ChatQuickReply) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: reply.label,
    }
    setMessages((prev) => [...prev, userMsg])

    if (reply.action === 'lang') {
      const nextLang = reply.value as GuidelineLanguage
      setLanguage(nextLang)
      pushBotReply({
        text: assistantCopy.afterLang[nextLang],
        quickReplies: buildTopicMenuReplies(nextLang),
      })
      return
    }

    if (reply.action === 'topic') {
      pushBotReply(getTopicResponse(reply.value, language))
      return
    }

    if (reply.action === 'route') {
      setOpen(false)
      navigate(reply.value)
    }
  }

  const handleSend = (event: FormEvent) => {
    event.preventDefault()
    const text = inputText.trim()
    if (!text) return

    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: 'user', text },
    ])
    setInputText('')
    pushBotReply(buildSmartReplyForText(text, language))
  }

  const handleReset = () => {
    setMessages(buildInitialMessages(language))
    setIsTyping(false)
  }

  const headerTitle = useMemo(() => assistantCopy.headerName[language], [language])

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6 print:hidden">
      {/* Open Working Chatbot Panel (matches uploaded Zydus chatbot design cleanly) */}
      {open && (
        <section
          role="dialog"
          aria-label={headerTitle}
          className={cn(
            'flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-[0_28px_70px_-14px_rgba(17,41,77,0.28)] animate-[pop-in_0.28s_cubic-bezier(0.22,1,0.36,1)_both] dark:bg-surface',
            expanded
              ? 'h-[min(620px,calc(100dvh-7rem))] w-[min(430px,calc(100vw-2rem))]'
              : 'h-[min(520px,calc(100dvh-7rem))] w-[min(365px,calc(100vw-2rem))]',
          )}
        >
          {/* Hospital Navy Chat Header Bar */}
          <div className="flex items-center justify-between gap-2 bg-gradient-to-r from-[#184a8c] via-[#1b549f] to-[#153e75] px-3.5 py-3 text-white shadow-sm">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset conversation"
                title="Reset chat"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-xs">
                <BrandMark className="h-full w-full" />
                <span
                  aria-hidden="true"
                  className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500"
                />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold leading-tight">{headerTitle}</p>
                <p className="truncate text-xs text-white/90">
                  {assistantCopy.status[language]}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                aria-label="Restart chat"
                title="Restart chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-label={expanded ? 'Compact chat window' : 'Expand chat window'}
                className="hidden h-8 w-8 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 sm:inline-flex cursor-pointer"
              >
                {expanded ? (
                  <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close hospital chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/90 transition-colors hover:bg-white/15 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Chat Conversation Stream */}
          <div className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain bg-[#fafcfd] p-4 dark:bg-canvas/70">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user'
              return (
                <div
                  key={msg.id}
                  className={cn(
                    'flex flex-col gap-2 animate-[fade-in_0.25s_ease-out_both]',
                    isUser ? 'items-end' : 'items-start',
                  )}
                >
                  <div className={cn('flex max-w-[88%] items-end gap-2', isUser && 'flex-row-reverse')}>
                    {!isUser && (
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-white shadow-2xs dark:bg-surface">
                        <span className="h-1.5 w-3.5 rounded-full bg-brand-primary" aria-hidden="true" />
                      </span>
                    )}
                    <div
                      className={cn(
                        'rounded-2xl px-3.5 py-2.5 text-[0.84rem] leading-relaxed whitespace-pre-line shadow-2xs',
                        isUser
                          ? 'rounded-br-xs bg-[#184a8c] text-white'
                          : 'rounded-bl-xs border border-[#e7eef3] bg-[#eff4f8] text-ink-primary dark:border-border-subtle dark:bg-surface',
                      )}
                    >
                      {msg.text}
                    </div>
                  </div>

                  {msg.cta && (
                    <div className="ml-8">
                      {msg.cta.to ? (
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false)
                            navigate(msg.cta!.to!)
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-brand-primary px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-brand-primary-hover cursor-pointer dark:text-[#0b1b33]"
                        >
                          <span>{msg.cta.label}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      ) : msg.cta.href ? (
                        <a
                          href={msg.cta.href}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#157a42] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-[#115e34]"
                        >
                          <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{msg.cta.label}</span>
                        </a>
                      ) : null}
                    </div>
                  )}

                  {msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="ml-8 flex flex-wrap gap-1.5">
                      {msg.quickReplies.map((qr) => (
                        <button
                          key={qr.id}
                          type="button"
                          onClick={() => handleQuickReply(qr)}
                          className="rounded-xl border border-[#cfdce6] bg-white px-3 py-1.5 text-xs font-medium text-ink-primary shadow-2xs transition-[transform,border-color,background-color,color] duration-150 hover:-translate-y-0.5 hover:border-brand-primary hover:bg-brand-tint/60 hover:text-brand-primary dark:border-border-subtle dark:bg-surface dark:hover:text-[#7eb4f5] cursor-pointer"
                        >
                          {qr.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}

            {isTyping && (
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-white">
                  <span className="h-1.5 w-3.5 rounded-full bg-brand-primary" aria-hidden="true" />
                </span>
                <div className="inline-flex items-center gap-1 rounded-2xl border border-[#e7eef3] bg-[#eff4f8] px-3.5 py-2.5 dark:border-border-subtle dark:bg-surface">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary animate-[typing-dot_1s_infinite_0ms]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary animate-[typing-dot_1s_infinite_150ms]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary animate-[typing-dot_1s_infinite_300ms]" />
                </div>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSend}
            className="flex items-center gap-2 border-t border-[#e5edf4] bg-white px-3 py-2.5 dark:border-border-subtle dark:bg-surface"
          >
            <input
              ref={inputRef}
              type="text"
              name="assistantMessage"
              autoComplete="off"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={assistantCopy.placeholder[language]}
              aria-label={assistantCopy.placeholder[language]}
              className="min-h-[38px] flex-1 rounded-xl border border-[#d9e4ec] bg-[#fafcfd] px-3 text-sm text-ink-primary placeholder:text-ink-muted focus-visible:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/25 focus-visible:outline-none dark:border-border-subtle dark:bg-canvas"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!inputText.trim()}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-primary text-white transition-colors hover:bg-brand-primary-hover disabled:opacity-40 cursor-pointer dark:text-[#0b1b33]"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      {/* Bottom-Right Floating Dock: Language Button + Compact Phone Logo Chatbot Launcher */}
      <div className="flex items-center gap-2.5">
        {languageWidgetSlot}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={assistantCopy.phoneTooltip[language]}
          title={assistantCopy.phoneTooltip[language]}
          className="group relative inline-flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-[#157a42] text-white shadow-[0_14px_30px_-6px_rgba(21,122,66,0.48)] transition-[transform,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-[#115e34] hover:shadow-[0_18px_36px_-6px_rgba(21,122,66,0.62)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#157a42] cursor-pointer"
        >
          {open ? (
            <X className="relative h-5 w-5 transition-transform duration-200 group-hover:rotate-90" aria-hidden="true" />
          ) : (
            <PhoneCall className="relative h-5 w-5 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  )
}
