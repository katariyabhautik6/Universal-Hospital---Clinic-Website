import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { SmartImage } from '@/components/common/SmartImage'
import { mediaAssets } from '@/config/media.config'
import type { GalleryPhotoItem } from '@/types/hospital.types'

export interface HospitalGalleryGridProps {
  items: GalleryPhotoItem[]
  onOpen: (index: number) => void
}

export function HospitalGalleryGrid({ items, onOpen }: HospitalGalleryGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onOpen(index)}
          aria-label={`View ${item.category} photo in fullscreen lightbox`}
          className="group relative overflow-hidden rounded-[var(--radius-card)] border border-border-subtle bg-surface text-left shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[var(--shadow-card)] cursor-pointer"
        >
          <SmartImage
            asset={mediaAssets[item.imageKey]}
            imageClassName="transition-transform duration-500 group-hover:scale-[1.04]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07192d]/78 via-[#07192d]/12 to-transparent opacity-90 transition-opacity group-hover:opacity-100"
          />

          <span
            aria-hidden="true"
            className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-[#07192d]/50 text-white opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            <Expand className="h-4 w-4" />
          </span>

          <div className="absolute inset-x-0 bottom-0 p-5">
            <p className="text-base font-semibold text-white">{item.category}</p>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-200/90">
              {item.caption}
            </p>
          </div>
        </button>
      ))}
    </div>
  )
}

export interface PhotoLightboxProps {
  items: GalleryPhotoItem[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}

/**
 * Accessible fullscreen image lightbox supporting mouse clicks, backdrop dismiss,
 * and keyboard shortcuts (ArrowLeft, ArrowRight, Escape).
 */
export function PhotoLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined
  const total = items.length

  useEffect(() => {
    if (!isOpen || activeIndex === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % total)
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + total) % total)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, isOpen, onClose, onNavigate, total])

  if (!isOpen || activeIndex === null) return null

  const current = items[activeIndex]
  const asset = mediaAssets[current.imageKey]

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${current.category} photo preview`}
    >
      <div
        className="absolute inset-0 bg-slate-950/88 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-[1.25rem] border border-white/15 bg-[#0b1628] shadow-2xl">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-white">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold sm:text-base">{current.category}</p>
            <p className="text-xs text-slate-300 tabular-nums">
              Photo {activeIndex + 1} of {total}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo lightbox"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Main Image Stage */}
        <div className="relative flex max-h-[68vh] items-center justify-center bg-[#060d18]">
          <img
            src={asset.src}
            alt={asset.alt}
            className="max-h-[68vh] w-full object-contain"
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + total) % total)}
            aria-label="Previous photo"
            className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#07192d]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#07192d] sm:left-4 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % total)}
            aria-label="Next photo"
            className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#07192d]/70 text-white backdrop-blur-sm transition-colors hover:bg-[#07192d] sm:right-4 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Caption Bar */}
        <div className="border-t border-white/10 px-5 py-3.5 text-sm text-slate-200">
          {current.caption}
        </div>
      </div>
    </div>
  )
}
