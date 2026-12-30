import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Merge conditional Tailwind class names cleanly without conflicting utilities. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/** Strip formatting characters to build a clean `tel:` URI. */
export function toTelHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

/** Build a clean WhatsApp `wa.me` deep link with an optional prefilled message. */
export function toWhatsAppHref(phone: string, message?: string): string {
  const digits = phone.replace(/[^\d]/g, '')
  const base = `https://wa.me/${digits}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

/** Build a clean `mailto:` URI. */
export function toMailHref(email: string, subject?: string): string {
  if (!subject) return `mailto:${email}`
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`
}

/** Format an ISO timestamp into a concise, readable local date/time string. */
export function formatTimestamp(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

/** Generate a short human-readable draft/reference identifier. */
export function createReferenceCode(prefix = 'MMC'): string {
  const part = Math.random().toString(36).slice(2, 6).toUpperCase()
  const stamp = Date.now().toString().slice(-4)
  return `${prefix}-${stamp}${part}`
}

/** Derive up to 2 initials from a full name for subtle avatar fallbacks. */
export function getInitials(name: string): string {
  return name
    .replace(/^(Dr\.|Prof\.)\s+/i, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((segment) => segment[0]?.toUpperCase() ?? '')
    .join('')
}

/**
 * Namespaced LocalStorage keys.
 * Update STORAGE_PREFIX when deploying separate instances on the same origin.
 */
export const STORAGE_PREFIX = 'hospital.'

export const STORAGE_KEYS = {
  themePreference: `${STORAGE_PREFIX}theme.preference`,
  guidelineLanguage: `${STORAGE_PREFIX}guidelines.language`,
  dismissedAnnouncements: `${STORAGE_PREFIX}ui.dismissed_announcements`,
  heroMotionPaused: `${STORAGE_PREFIX}ui.hero_motion_paused`,
  appointmentDraft: `${STORAGE_PREFIX}appointments.draft`,
  savedInquiries: `${STORAGE_PREFIX}appointments.saved_inquiries`,
  contactMessages: `${STORAGE_PREFIX}contact.saved_messages`,
} as const

export type StorageKey = (typeof STORAGE_KEYS)[keyof typeof STORAGE_KEYS]

const STORAGE_EVENT = 'hospital:local-storage-change'

function isBrowser(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function readStorage<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function writeStorage<T>(key: string, value: T): boolean {
  if (!isBrowser()) return false
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key } }))
    return true
  } catch {
    return false
  }
}

export function removeStorage(key: string): void {
  if (!isBrowser()) return
  try {
    window.localStorage.removeItem(key)
    window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key } }))
  } catch {
    // Ignore storage removal errors (e.g. private browsing restrictions).
  }
}

export function subscribeStorage(key: string, onChange: () => void): () => void {
  if (!isBrowser()) return () => {}

  const handleStorageEvent = (event: StorageEvent) => {
    if (event.key === null || event.key === key) {
      onChange()
    }
  }

  const handleLocalEvent = (event: Event) => {
    const customEvent = event as CustomEvent<{ key: string }>
    if (customEvent.detail?.key === key) {
      onChange()
    }
  }

  window.addEventListener('storage', handleStorageEvent)
  window.addEventListener(STORAGE_EVENT, handleLocalEvent)

  return () => {
    window.removeEventListener('storage', handleStorageEvent)
    window.removeEventListener(STORAGE_EVENT, handleLocalEvent)
  }
}
